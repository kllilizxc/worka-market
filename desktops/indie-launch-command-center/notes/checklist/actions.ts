import preview from './preview.json';
import {z} from '@realiz3r/worka-runtime';
import {note, item, row} from './model';
export {note} from './model';
export const overview = note.query({
  description:'读取五组检查事项、完成数与就绪度百分比。',
  output:z.object({items:z.array(row), total:z.number(), done:z.number(), percent:z.number()})
},async ctx=>{
  const items=await ctx.db.list('items');
  const done=items.filter(item=>item.done).length;
  return {items,total:items.length,done,percent:items.length?Math.round(done*100/items.length):0};
});
export const add = note.mutation({
  description:'新增发售前检查项。可提供稳定 ID 以幂等载入演示记录。',
  input:item.omit({done:true}).extend({id:z.string().max(80).optional(),done:z.boolean().optional()}), output:z.string()
},async(ctx,{id,done=false,...value})=>{
  if(id && await ctx.db.get('items',id)) return id;
  if((await ctx.db.list('items')).length>=50) throw Error('检查单最多保留 50 项。');
  if(!id) return ctx.db.insert('items',{...value,done});
  await ctx.db.put('items',id,{...value,done});
  return id;
});
export const setDone=note.mutation({
  description:'将单条检查项设为已完成或未完成。',input:z.object({id:z.string(),done:z.boolean()}),output:z.boolean()
},async(ctx,{id,done})=>{
  await ctx.db.patch('items',id,{done});
  return done;
});

export const loadDemo=note.mutation({
  description:'空便笺载入随包附带的五条中文演示记录。已有记录时保持原样。',output:z.boolean()
},async ctx=>{
  if(await ctx.db.count('items')) return false;
  for(const entry of preview.documents) await ctx.db.put('items',entry.id,item.parse(entry.value));
  return true;
});
export const triggers=note.triggers([{id:'seed-demo',on:{type:'install'},run:loadDemo}]);
