import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NoteHeader, NoteSurface, QueryState, useMutation, useNote } from '@realiz3r/worka-react';
import type { z } from '@realiz3r/worka-runtime';
import type { activeBlock, row } from './model';
import { category, clockAt, dayAt, duration, dayStart } from './time';
import { KindSelect, Open } from './shared';

type Active = z.infer<typeof activeBlock>;
type Block = z.infer<typeof row>;
const presets = [25,50,90] as const;
const reasons = ['会议','消息','卡壳'] as const;
function useClock() {
  const [now,setNow]=useState(Date.now);
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id);},[]);
  return now;
}
function remaining(active:Active|null, now:number, preset:number) {
  const seconds=active?Math.max(0,Math.ceil((active.due-now)/1000)):preset*60;
  return [Math.floor(seconds/60),seconds%60].map(value=>String(value).padStart(2,'0')).join(':');
}
function Trend({blocks,day}:{blocks:Block[];day:string}) {
  const base=dayStart(day);
  const buckets=Array.from({length:8},(_,i)=>({hour:i*3,seconds:0}));
  for (const block of blocks) {
    for(const bucket of buckets) {
      const start=base+bucket.hour*3600000;
      bucket.seconds+=Math.max(0,Math.floor((Math.min(block.end,start+10800000)-Math.max(block.start,start))/1000));
    }
  }
  const peak=Math.max(60,...buckets.map(bucket=>bucket.seconds));
  return <figure className="space-y-3" aria-label="按时段统计的今日专注时长">
    <figcaption className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-semibold">今日时长趋势</h2><span className="text-sm text-muted-foreground">每 3 小时 · 仅完成的计时</span></figcaption>
    <div className="grid grid-cols-8 gap-2 sm:gap-3">
      {buckets.map(({hour,seconds})=><div key={hour} className="grid min-w-0 gap-1.5" title={String(hour).padStart(2,'0')+':00 · '+duration(seconds)}>
        <div className="relative h-24 overflow-hidden rounded-md bg-muted"><div className="absolute inset-x-0 bottom-0 rounded-md bg-primary" style={{height:seconds?Math.max(3,seconds/peak*100)+'%':'0%'}} /></div>
        <span className="text-center text-xs tabular-nums text-muted-foreground" aria-label={hour+' 时起，'+duration(seconds)}>{String(hour).padStart(2,'0')}</span>
      </div>)}
    </div>
  </figure>;
}
function DesktopDownload({fileId}:{fileId:string}) {
  const {files}=useNote();
  const [busy,setBusy]=useState(false), [error,setError]=useState('');
  async function download() {
    setBusy(true);
    setError('');
    try {
      const ref={id:fileId};
      const [info,bytes]=await Promise.all([files.info(ref),files.read(ref)]);
      if (!info) throw Error('桌面包附件不可用');
      const url=URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:'application/zip'}));
      const anchor=document.createElement('a');
      anchor.href=url;
      anchor.download=info.name;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    } catch (failure) {
      setError(failure instanceof Error?failure.message:'暂时无法下载桌面包，请重试。');
    } finally {
      setBusy(false);
    }
  }
  return <div className="grid gap-2">
    <div><Button variant="outline" className="min-h-10" disabled={busy} onClick={()=>void download()}>{busy?'正在读取桌面包…':'下载桌面包 ZIP'}</Button></div>
    {error&&<p className="text-sm text-destructive" role="alert">{error}</p>}
  </div>;
}
export function Timer({compact=false}:{compact?:boolean}) {
  const { useQuery, mutations, metadata, host, config }=useNote<typeof import('./actions')>();
  const now=useClock(), day=dayAt(now);
  const query=useQuery('today',{day},{pollIntervalMs:compact?5000:2000});
  const start=useMutation(mutations.start,{query}), finish=useMutation(mutations.finish,{query}), mark=useMutation(mutations.mark,{query});
  const [preset,setPreset]=useState<25|50|90>(25), [goal,setGoal]=useState(''), [kind,setKind]=useState<'core'|'admin'>('core'), [link,setLink]=useState('');
  const busy=[start,finish,mark].some(op=>op.status==='pending'||op.status==='unknown');
  const error=start.error??finish.error??mark.error;
  return <NoteSurface header={<NoteHeader name={metadata.name} />}>
    <QueryState query={query}>{({active,blocks})=>{
      const total=blocks.reduce((sum,block)=>sum+block.seconds,0);
      const stamp=remaining(active,now,preset);
      if(compact) return <div className="grid min-w-0 gap-1">
        <div className="truncate text-sm text-muted-foreground">{active?.goal||'当前无计时'}</div>
        <div className="flex items-center justify-between gap-2"><strong className="text-4xl font-semibold tabular-nums tracking-tight">{stamp}</strong><Open onClick={()=>host.openNote(metadata.id)}>{active?'查看计时':'设定目标'}</Open></div>
        <p className="text-xs text-muted-foreground">今日 {duration(total)} · {blocks.length} 段</p>
      </div>;
      return <div className="mx-auto grid w-full max-w-2xl gap-6 pb-4">
        <section className="grid gap-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
          <div className="grid gap-1">
            <span className="text-sm font-medium text-muted-foreground">{active?'正在专注 · '+category[active.kind]:'准备专注'}</span>
            <div className="text-6xl font-semibold tabular-nums tracking-tight sm:text-7xl">{stamp}</div>
            {active&&<h2 className="break-words text-lg font-semibold">{active.goal}</h2>}
          </div>
          {active?<div className="grid gap-3">
            <div className="flex flex-wrap gap-2">{reasons.map(reason=><Button key={reason} className="min-h-10" variant="outline" disabled={busy||now>=active.due} onClick={()=>void mark.mutate({id:active.id,reason})}>{reason}{active.interruptions.filter(item=>item.reason===reason).length>0?' '+active.interruptions.filter(item=>item.reason===reason).length:''}</Button>)}</div>
            <div><Button className="min-h-10" disabled={busy} onClick={()=>void finish.mutate({id:active.id})}>{now>=active.due?'确认收尾':'结束并归档'}</Button></div>
          </div>:<form className="grid gap-3" onSubmit={async event=>{event.preventDefault();if(await start.mutate({goal,kind,link,preset})){setGoal('');setLink('');}}}>
            <div className="flex flex-wrap gap-2" role="group" aria-label="时长档位">{presets.map(value=><Button key={value} type="button" className="min-h-10" variant={preset===value?'secondary':'outline'} aria-pressed={preset===value} onClick={()=>setPreset(value)}>{value} 分钟</Button>)}</div>
            <div className="grid gap-1.5"><Label htmlFor="focus-goal">专注目标</Label><Input id="focus-goal" className="min-h-10" required maxLength={180} value={goal} onChange={event=>setGoal(event.target.value)} placeholder="例如：写完实验方法初稿" /></div>
            <div className="grid gap-3 sm:grid-cols-2"><KindSelect value={kind} onChange={setKind}/><Input type="url" aria-label="产出链接（选填）" placeholder="产出链接（选填）" className="min-h-10" maxLength={1000} value={link} onChange={event=>setLink(event.target.value)} /></div>
            <div><Button className="min-h-10" type="submit" disabled={busy||!goal.trim()}>开始专注</Button></div>
          </form>}
          {error&&<p role="alert" className="text-sm text-destructive">{error.message}</p>}
        </section>
        {config.desktopPackage&&<DesktopDownload fileId={config.desktopPackage.id}/>}
        <Trend blocks={blocks} day={day}/>
        <section className="space-y-2"><h2 className="font-semibold">今日已完成 <span className="ml-1 text-sm font-normal text-muted-foreground">{duration(total)}</span></h2>
          {blocks.length===0&&<p className="text-sm text-muted-foreground">完成第一段计时后，记录会出现在这里。</p>}
          {blocks.slice().reverse().map(block=><div key={block.id} className="grid gap-1 border-t border-border py-2"><div className="break-words text-sm font-medium">{block.goal}</div><p className="text-xs text-muted-foreground">{clockAt(block.end)} · {duration(block.seconds)} · {block.interruptions.length} 次打断{block.demo?' · 演示':''}</p>{block.interruptions.length>0&&<details className="text-xs text-muted-foreground"><summary className="flex min-h-10 cursor-pointer items-center">查看打断原因</summary><ul className="grid gap-1">{block.interruptions.map((item,index)=><li key={index}>{clockAt(item.at)} · {item.reason}</li>)}</ul></details>}</div>)}
        </section>
      </div>;
    }}</QueryState>
  </NoteSurface>;
}