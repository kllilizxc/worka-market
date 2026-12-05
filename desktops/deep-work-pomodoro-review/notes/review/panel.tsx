import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { NoteHeader, NoteSurface, QueryState, useMutation, useNote } from '@realiz3r/worka-react';
import { category, dayAt, duration } from './time';
import { KindSelect, Open } from './shared';

function Share({summary}:{summary:string}) {
  const {host}=useNote();
  const [shown,setShown]=useState(false), [copied,setCopied]=useState(false), [copyFailed,setCopyFailed]=useState(false);
  async function copy() {
    setCopyFailed(false);
    try {await host.copyText(summary);setCopied(true);}
    catch {setCopied(false);setCopyFailed(true);}
  }
  return <section className="grid gap-2">
    <div><Button variant="outline" className="min-h-10" aria-expanded={shown} onClick={()=>{setShown(!shown);setCopied(false);setCopyFailed(false);}}>{shown?'收起摘要':'生成周盘点摘要'}</Button></div>
    {shown&&<div className="grid gap-2"><Textarea className="min-h-44" aria-label="周盘点摘要" readOnly value={summary} onFocus={event=>event.target.select()}/><div><Button variant="outline" className="min-h-10" onClick={()=>void copy()}>{copied?'已复制':'复制摘要'}</Button></div>{copyFailed&&<p role="alert" className="text-sm text-destructive">复制失败，请选中摘要后手动复制。</p>}</div>}
  </section>;
}

export function Review({compact=false}:{compact?:boolean}) {
  const {useQuery,mutations,host,metadata}=useNote<typeof import('./actions')>();
  const today=dayAt(Date.now());
  const [offset,setOffset]=useState(0), [includeDemo,setIncludeDemo]=useState(true), [filter,setFilter]=useState<'all'|'core'|'admin'>('all');
  const [editing,setEditing]=useState(false), [goal,setGoal]=useState(''), [day,setDay]=useState(today), [minutes,setMinutes]=useState('25'), [kind,setKind]=useState<'core'|'admin'>('core'), [link,setLink]=useState('');
  const query=useQuery('week',{offset,includeDemo,day:today},{pollIntervalMs:compact?8000:3000});
  const add=useMutation(mutations.add,{query});
  return <NoteSurface header={<NoteHeader name={metadata.name} />}>
    <QueryState query={query}>{({days,core,admin,count,summary})=>{
      const total=core+admin;
      const percent=total?Math.round(core/total*100):0;
      const bar=<div className="flex h-2 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={total?'核心推进 '+percent+'%，琐事消耗 '+(100-percent)+'%':'本周暂无专注时长'}>
        <span className="bg-primary" style={{width:percent+'%'}} />
        {total>0&&<span className="bg-chart-2" style={{width:(100-percent)+'%'}} />}
      </div>;
      if(compact)return <div className="grid min-w-0 gap-1.5">
        <p className="text-xs text-muted-foreground">本周已记录 · {count} 段</p>
        <div className="flex items-center justify-between gap-2"><strong className="text-2xl font-semibold tracking-tight tabular-nums">{duration(total)}</strong><Open onClick={()=>host.openNote(metadata.id)}>查看复盘</Open></div>
        {bar}<p className="text-xs text-muted-foreground">{total?'核心推进 '+percent+'% · 琐事 '+(100-percent)+'%':'完成专注后自动汇入'}</p>
      </div>;
      return <div className="mx-auto grid w-full max-w-2xl gap-6 pb-4">
        <header className="grid gap-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><p className="text-sm font-medium text-muted-foreground">{offset===0?'本周':offset===1?'上周':offset+' 周前'}</p><p className="text-sm tabular-nums">{days[0].day} 至 {days[6].day}</p></div>
            <div className="flex gap-1"><Button variant="outline" className="min-h-10" aria-label="前一周" disabled={offset===520} onClick={()=>setOffset(offset+1)}><ArrowLeft size={16}/></Button><Button variant="outline" className="min-h-10" aria-label="后一周" disabled={offset===0} onClick={()=>setOffset(offset-1)}><ArrowRight size={16}/></Button></div>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3"><strong className="text-4xl font-semibold tabular-nums tracking-tight">{duration(total)}</strong><span className="text-sm text-muted-foreground">{count} 段专注</span></div>
          {bar}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm"><span>核心推进 {total?percent+'%':'—'} · {duration(core)}</span><span className="text-muted-foreground">琐事消耗 {total?(100-percent)+'%':'—'} · {duration(admin)}</span></div>
        </header>
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">按天回看</h2>
            <Button className="min-h-10" aria-expanded={editing} onClick={()=>{setEditing(!editing);setDay(offset?days[6].day:today);}}>{editing?'收起表单':'补记专注'}</Button>
          </div>
          {editing&&<form className="grid gap-3 rounded-xl border border-border p-4" onSubmit={async event=>{
            event.preventDefault();
            if(await add.mutate({goal,day,minutes:Number(minutes),kind,link})){setEditing(false);setGoal('');setLink('');}
          }}>
            <div className="grid gap-1.5"><Label htmlFor="review-goal">专注目标</Label><Input id="review-goal" className="min-h-10" value={goal} required maxLength={180} onChange={event=>setGoal(event.target.value)}/></div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Input className="min-h-10 min-w-0" type="date" aria-label="日期" required max={today} value={day} onChange={event=>setDay(event.target.value)}/>
              <Input className="min-h-10" type="number" min={1} max={720} required aria-label="专注分钟" value={minutes} onChange={event=>setMinutes(event.target.value)}/>
              <KindSelect value={kind} onChange={setKind}/>
            </div>
            <Input className="min-h-10" type="url" aria-label="产出链接（选填）" placeholder="产出链接（选填）" value={link} maxLength={1000} onChange={event=>setLink(event.target.value)}/>
            <div><Button variant="secondary" className="min-h-10" type="submit" disabled={!goal.trim()||['pending','unknown'].includes(add.status)}>保存记录</Button></div>
            {add.error&&<p role="alert" className="text-sm text-destructive">{add.error.message}</p>}
          </form>}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1" role="group" aria-label="按类别筛选">{(['all','core','admin'] as const).map(value=><Button key={value} variant={filter===value?'secondary':'ghost'} className="min-h-10 px-2.5" aria-pressed={filter===value} onClick={()=>setFilter(value)}>{value==='all'?'全部':category[value]}</Button>)}</div>
            <Button variant="outline" className="min-h-10" aria-pressed={includeDemo} onClick={()=>setIncludeDemo(!includeDemo)}>{includeDemo?"隐藏演示":"显示演示"}</Button>
          </div>
          {days.every(group=>!group.items.some(item=>filter==='all'||item.kind===filter))&&<p className="py-3 text-sm text-muted-foreground">这个范围内没有专注记录。</p>}
          {days.map(group=>{
            const items=group.items.filter(item=>filter==='all'||item.kind===filter);
            if(!items.length)return null;
            return <section key={group.day} className="grid gap-2 border-t border-border pt-3">
              <h3 className="flex items-baseline gap-3 text-sm font-semibold"><time dateTime={group.day}>{group.day.slice(5)}</time><span className="font-normal text-muted-foreground">{duration(items.reduce((total,item)=>total+item.seconds,0))}</span></h3>
              {items.map(item=><article key={item.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 py-1">
                <div className="min-w-0 flex-1 basis-40"><p className="break-words text-sm font-medium">{item.goal}</p><p className="text-xs text-muted-foreground">{category[item.kind]} · {duration(item.seconds)}{item.interruptions.length?' · '+item.interruptions.length+' 次打断':''}{item.demo?' · 演示':''}</p></div>
                {item.link&&<a href={item.link} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium underline underline-offset-4" aria-label={'打开产出：'+item.goal}>产出链接 <ExternalLink size={13}/></a>}
              </article>)}
            </section>;
          })}
        </div>
        <Share key={summary} summary={summary}/>
      </div>;
    }}</QueryState>
  </NoteSurface>;
}