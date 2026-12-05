import preview from './preview.json';
import {z,noteHref} from '@realiz3r/worka-runtime';
import {note,feedback,row,delivery,topicKey} from './model';
export {note} from './model';

const topicSchema=z.object({key:z.string(),topic:z.string(),high:z.boolean(),rows:z.array(row),delivery:delivery.optional()});
const targetItem=z.object({id:z.string(),source:z.object({kind:z.string(),itemId:z.string()}).optional()});
const sourceKind='launch-room-feedback';
const sourceId=(noteId:string,key:string)=>noteId+'/'+key;

export const overview=note.query({
  description:'按主题统计原声条数，返回情绪、渠道和已核实的待办回执。',
  output:z.object({total:z.number(),channels:z.number(),topics:z.array(topicSchema),todo:z.string().optional()})
},async ctx=>{
  const entries=await ctx.db.list('feedback');
  const deliveries=new Map((await ctx.db.list('deliveries')).map(({id,...value})=>[id,value]));
  const topics=new Map<string,z.infer<typeof topicSchema>>();
  for(const entry of entries){
    const key=topicKey(entry.topic);
    const topic=topics.get(key)??{key,topic:entry.topic,high:false,rows:[],delivery:deliveries.get(key)};
    topic.rows.push(entry);
    topic.high ||= entry.high;
    topics.set(key,topic);
  }
  const configured=await ctx.bindings.get('todo');
  const todo=z.string().uuid().safeParse(configured).data;
  return {
    total:entries.length,channels:new Set(entries.map(entry=>entry.channel)).size,
    topics:[...topics.values()].sort((a,b)=>b.rows.length-a.rows.length||Number(b.high)-Number(a.high)||a.topic.localeCompare(b.topic)),
    ...(todo?{todo}:{})
  };
});

export const bindTodo=note.mutation({
  description:'设置接收高优痛点的同桌面待办便笺。',input:z.object({noteId:z.string().uuid()}),output:z.boolean()
},async(ctx,{noteId})=>{await ctx.bindings.set('todo',noteId);return true;});

export const add=note.mutation({
  description:'保存渠道、用户原话、主题、倾向和优先级。提供稳定 ID 时重复写入不新增。',
  input:feedback.extend({id:z.string().max(80).optional()}),output:z.string()
},async(ctx,{id,...value})=>{
  if(id && await ctx.db.get('feedback',id)) return id;
  if((await ctx.db.list('feedback')).length>=100) throw Error('原声便笺最多保留 100 条。');
  if(!id) return ctx.db.insert('feedback',value);
  await ctx.db.put('feedback',id,value);
  return id;
});

export const track=note.mutation({
  visibility:'private',description:'保存待办回执并安排有限次数的读回核对。',
  input:z.object({key:z.string(),value:delivery,attempt:z.number().int().optional()}),output:z.boolean()
},async(ctx,{key,value,attempt})=>{
  const previous=await ctx.db.get('deliveries',key);
  if(previous?.status==='sent') return true;
  await ctx.db.put('deliveries',key,value);
  if(attempt!==undefined) await ctx.scheduler.runAfter(1200,confirmTodo,{key,attempt});
  return true;
});

export const confirmTodo=note.action({
  visibility:'private',description:'从待办读回来源身份并确认落地。',idempotent:true,
  input:z.object({key:z.string(),attempt:z.number().int()}),output:z.boolean()
},async(ctx,{key,attempt})=>{
  const noteId=await ctx.bindings.require('todo');
  let item: z.infer<typeof targetItem>|undefined;
  try {
    const result=await ctx.notes.query({noteId,name:'list',input:{}});
    const items=z.object({items:z.array(targetItem)}).parse(result).items;
    item=items.find(item=>item.source?.kind===sourceKind&&item.source.itemId===sourceId(ctx.note.id,key));
  } catch {
    // A failed read leaves delivery unconfirmed and can be checked again.
  }
  if(item) return ctx.runMutation(track,{key,value:{status:'sent',todoId:item.id}});
  if(attempt<5) return ctx.runMutation(track,{key,value:{status:'pending'},attempt:attempt+1});
  return ctx.runMutation(track,{key,value:{status:'unconfirmed'}});
});

export const sendTodo=note.action({
  description:'将高优主题保存为同桌面待办。已发送或确认中的主题复用同一事项。',
  input:z.object({key:z.string().min(1).max(160)}),output:delivery
},async(ctx,{key})=>{
  const data=await ctx.runQuery(overview);
  const topic=data.topics.find(topic=>topic.key===key);
  if(!topic?.high) throw Error('只有高优主题可以交办。');
  if(topic.delivery?.status==='sent'||topic.delivery?.status==='pending') return topic.delivery;
  if(topic.delivery?.status==='unconfirmed'){
    await ctx.runMutation(track,{key,value:{status:'pending'},attempt:0});
    return {status:'pending'};
  }
  let noteId=data.todo;
  if(!noteId){
    const [self]=await ctx.notes.lookup({id:ctx.note.id});
    const matches=self?.desktopId?await ctx.notes.lookup({desktopId:self.desktopId,text:'待办',limit:25}):[];
    const candidates=matches.filter(candidate=>candidate.desktopId===self?.desktopId&&candidate.name==='待办'&&!candidate.archived&&candidate.actions?.includes('upsertExternalItem'));
    if(candidates.length!==1) throw Error('未找到唯一的同桌待办，请在便笺对话中关联待办。');
    noteId=candidates[0].id;
    await ctx.runMutation(bindTodo,{noteId});
  }
  const id=sourceId(ctx.note.id,key);
  const lines=topic.rows.slice(0,5).map(row=>`「${row.quote}」｜${row.channel} · ${row.sentiment}`);
  await ctx.notes.call({noteId,name:'upsertExternalItem',requestId:'triage/'+id,input:{
    title:`【高优】${topic.topic}`,workKind:'change',
    description:[`核对并处理「${topic.topic}」，共 ${topic.rows.length} 条原声。`,'',...lines].join('\n'),
    source:{kind:sourceKind,itemId:id,label:'种子用户原声与痛点分拣',url:noteHref(ctx.note.id)}
  }});
  await ctx.runMutation(track,{key,value:{status:'pending'},attempt:0});
  return {status:'pending'};
});

export const loadDemo=note.mutation({
  description:'空便笺载入随包附带的五条中文演示记录。已有记录时保持原样。',output:z.boolean()
},async ctx=>{
  if(await ctx.db.count('feedback')) return false;
  for(const entry of preview.documents) await ctx.db.put('feedback',entry.id,feedback.parse(entry.value));
  return true;
});
export const triggers=note.triggers([{id:'seed-demo',on:{type:'install'},run:loadDemo}]);
