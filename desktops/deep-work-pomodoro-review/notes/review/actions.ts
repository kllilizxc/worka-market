import { z } from '@realiz3r/worka-runtime';
import { note, row, goal, kind, link } from './model';
import { weekDays, dayStart, dayAt, duration } from './time';
export { note } from './model';

export const archiveBlock = note.mutation({
  description:'按计时块唯一 ID 幂等归档。', visibility:'public',
  input:row, output:z.object({added:z.boolean()}),
}, async (ctx,{id,...block}) => {
  if (await ctx.db.get('blocks',id)) return {added:false};
  await ctx.db.put('blocks',id,block);
  return {added:true};
});

export const add = note.mutation({
  description:'为指定日期手动补记目标、分钟、类别和产出链接。', visibility:'public',
  input:z.object({goal,kind,link,day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),minutes:z.number().int().min(1).max(720)}),
  output:z.string(),
}, async (ctx,{day,minutes,...value}) => {
  const date=dayStart(day);
  if (!Number.isFinite(date) || dayAt(date)!==day || day>dayAt(Date.now())) throw Error('请选择今天或过去的有效日期');
  const end=Math.min(date+20*3600000,Date.now());
  return ctx.db.insert('blocks',{...value,day,start:end-minutes*60000,end,seconds:minutes*60,interruptions:[]});
});

const daily = z.object({day:z.string(),core:z.number(),admin:z.number(),items:z.array(row)});
export const week = note.query({
  description:'读取指定周七天的归档、时间分配和可复制的完整周摘要。', visibility:'public',
  input:z.object({offset:z.number().int().min(0).max(520).default(0),day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),includeDemo:z.boolean().default(true)}),
  output:z.object({days:z.array(daily),core:z.number(),admin:z.number(),count:z.number(),summary:z.string()}),
}, async(ctx,{offset,day,includeDemo})=>{
  if (!Number.isFinite(dayStart(day)) || dayAt(dayStart(day))!==day) throw Error('日期无效');
  const days=weekDays(dayStart(day),offset).map(value=>({day:value,core:0,admin:0,items:[] as z.infer<typeof row>[]}));
  for (const group of days) {
    let cursor: string | undefined;
    do {
      const page=await ctx.db.page('blocks',{where:{day:group.day},...(cursor?{cursor}:{})});
      for (const item of page.items) {
        if (!includeDemo && item.demo) continue;
        group.items.push(item);
        group[item.kind]+=item.seconds;
      }
      cursor=page.next;
    } while (cursor);
  }
  const core=days.reduce((total,group)=>total+group.core,0),admin=days.reduce((total,group)=>total+group.admin,0);
  const count=days.reduce((total,group)=>total+group.items.length,0);
  const details=days.filter(group=>group.items.length).map(group=>{
    const items=group.items.sort((a,b)=>a.start-b.start);
    return group.day.slice(5)+' · '+duration(group.core+group.admin)+'\n'+items.map(item=>
      '• '+item.goal+'（'+duration(item.seconds)+(item.demo?'，演示':'')+'）'+(item.link?' '+item.link:'')).join('\n');
  });
  const summary=['深度产出周盘点｜'+days[0].day+' 至 '+days[6].day,
    count+' 段 · '+duration(core+admin)+'\n核心推进 '+duration(core)+' · 琐事消耗 '+duration(admin),
    ...details].join('\n\n');
  return {days,core,admin,count,summary};
});