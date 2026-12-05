import { z } from '@realiz3r/worka-runtime';
import { note, setup, activeBlock, row, block, reason } from './model';
import { dayAt } from './time';
export { note } from './model';

const idInput = z.object({id:z.string()});
export const completed = note.event({
  name:'focus.completed', description:'实际计时结束，携带归档所需的完整专注块。',
  visibility:'public', payload:row, objectRef:'/id', objectLabel:'/goal',
});

export const today = note.query({
  description:'读取运行中的计时及指定日期的专注块。', visibility:'public',
  input:z.object({day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/)}),
  output:z.object({active:activeBlock.nullable(), blocks:z.array(row)}),
}, async (ctx, input) => {
  const day = input.day;
  let cursor: string | undefined;
  const blocks: z.infer<typeof row>[] = [];
  do {
    const page = await ctx.db.page('blocks', {where:{day},...(cursor?{cursor}:{})});
    blocks.push(...page.items);
    cursor = page.next;
  } while (cursor);
  return {active:(await ctx.state.get()).active, blocks:blocks.sort((a,b)=>a.end-b.end)};
});

export const finish = note.mutation({
  description:'结束当前专注并发出一次完成事件。到时会由宿主自动执行，也可提前收尾。', visibility:'public',
  input:idInput, output:z.object({status:z.enum(['completed','already-completed','missing'])}),
}, async (ctx, {id}) => {
  if (await ctx.db.get('blocks', id)) return {status:'already-completed'} as const;
  const { active } = await ctx.state.get();
  if (active?.id !== id) return {status:'missing'} as const;
  const {goal,kind,link,start,due,interruptions} = active;
  const end = Math.min(Date.now(),due);
  const value = {goal,kind,link,day:dayAt(end),start,end,seconds:Math.max(0,Math.floor((end-start)/1000)),interruptions};
  await ctx.db.put('blocks',id,value);
  await ctx.state.patch({active:null});
  await ctx.db.delete('identities',id);
  await completed.publish(ctx,{id,...value},{key:id});
  return {status:'completed'} as const;
});

export const start = note.mutation({
  description:'为目标启动 25、50 或 90 分钟的计时。', visibility:'public',
  input:setup, output:z.string(),
}, async (ctx,input) => {
  if ((await ctx.state.get()).active) throw Error('已有一段专注正在计时');
  const start = Date.now(), due = start + input.preset * 60000;
  const id = await ctx.db.insert('identities', {start});
  await ctx.state.patch({active:{...input,id,start,due,interruptions:[]}});
  await ctx.scheduler.runAt(due,finish,{id});
  return id;
});

export const mark = note.mutation({
  description:'计时中记下一次会议、消息或卡壳，不打断倒计时。', visibility:'public',
  input:idInput.extend({reason}), output:z.number(),
}, async (ctx, {id,reason}) => {
  const {active} = await ctx.state.get();
  if (active?.id !== id || Date.now() >= active.due) throw Error('这段计时已结束');
  const interruptions = [...active.interruptions,{reason,at:Date.now()}];
  await ctx.state.patch({active:{...active,interruptions}});
  return interruptions.length;
});

export const loadExamples = note.mutation({
  description:'安装演示专注块，重复安装保留同一份。', visibility:'public',
  input:z.object({blocks:z.array(row.extend({demo:z.literal(true)})).max(5)}),
  output:z.number(),
}, async (ctx,{blocks}) => {
  let count=0;
  for (const {id,...value} of blocks) {
    if (!id.startsWith('demo-') || await ctx.db.get('blocks',id)) continue;
    await ctx.db.put('blocks',id,block.parse(value));
    count++;
  }
  return count;
});
