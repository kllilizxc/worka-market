import {useState} from 'react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Textarea} from '@/components/ui/textarea';
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from '@/components/ui/select';
import {Checkbox} from '@/components/ui/checkbox';
import {NoteHeader,NoteSurface,QueryState,useMutation,useNote} from '@realiz3r/worka-react';
import {Progress} from '@/components/ui/progress';
import {options} from './options';

export default function Expanded(){
  const {useQuery,mutations,metadata}=useNote<typeof import('./actions')>();
  const query=useQuery('overview');
  const change=useMutation(mutations.setDone,{query,key:({id})=>id});
  const add=useMutation(mutations.add,{query});
  const demo=useMutation(mutations.loadDemo,{query});
  const [category,setCategory]=useState<(typeof options)[number]>('法务隐私');
  const [title,setTitle]=useState('');
  const [detail,setDetail]=useState('');
  return <NoteSurface header={<NoteHeader name={metadata.name}/>}><QueryState query={query}>{data=>
    <main className="mx-auto min-w-0 w-full max-w-3xl space-y-6 pb-6">
      <section className="rounded-xl border border-border bg-muted/30 p-4">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm text-muted-foreground">上线就绪度</p><p className="text-5xl font-semibold tracking-tight tabular-nums">{data.total?data.percent+'%':'—'}</p></div><p className="text-sm text-muted-foreground">{data.done} / {data.total} 项已完成</p></div>
        <Progress value={data.percent} aria-label="上线就绪度"/>
      </section>
      {data.total===0&&<Button type="button" variant="outline" className="min-h-11" disabled={demo.status==='pending'} onClick={()=>void demo.mutate({})}>载入中文演示</Button>}
      {options.map(category=>{
        const entries=data.items.filter(item=>item.group===category);
        return <section key={category} className="space-y-1">
          <h2 className="flex items-center justify-between gap-2 text-sm font-semibold">{category}<span className="font-normal text-muted-foreground">{entries.filter(item=>item.done).length} / {entries.length}</span></h2>
          {entries.length===0&&<p className="py-2 text-sm text-muted-foreground">暂无检查项</p>}
          {entries.map(item=><label key={item.id} className="relative flex min-h-11 cursor-pointer items-start gap-3 border-b border-border py-3 focus-within:ring-2 focus-within:ring-ring">
            <Checkbox className="absolute inset-0 h-full w-full opacity-0" aria-label={item.title} checked={item.done} disabled={change.statusFor(item.id)==='pending'} onCheckedChange={value=>void change.mutate({id:item.id,done:value===true})}/>
            <span aria-hidden="true" className={"mt-0.5 grid size-4 shrink-0 place-content-center rounded border text-xs "+(item.done?"border-primary bg-primary text-primary-foreground":"border-foreground/50")}>{item.done?"✓":""}</span>
            <span className="min-w-0 space-y-1"><span className={'block break-words text-sm '+(item.done?'text-muted-foreground':'font-medium')}>{item.title}</span>{item.detail&&<span className="block break-words text-sm text-muted-foreground">{item.detail}</span>}</span>
          </label>)}
        </section>;
      })}
      <details className="rounded-xl border border-border p-4">
        <summary className="flex min-h-10 cursor-pointer items-center text-sm font-semibold">＋ 添加检查项</summary>
        <form className="grid gap-3 pt-3" onSubmit={async event=>{event.preventDefault();if(await add.mutate({group:category,title,detail})){setTitle('');setDetail('');}}}>
          <Label htmlFor="launch-section">分组</Label><Select value={category} onValueChange={value=>setCategory(value as (typeof options)[number])}><SelectTrigger id="launch-section" className="min-h-11"><SelectValue/></SelectTrigger><SelectContent>{options.map(value=><SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select>
          <Label htmlFor="launch-title">检查项目</Label><Input id="launch-title" className="min-h-11" value={title} maxLength={100} required onChange={event=>setTitle(event.target.value)}/>
          <Label htmlFor="launch-detail">验证方法（选填）</Label><Textarea id="launch-detail" value={detail} maxLength={500} onChange={event=>setDetail(event.target.value)}/>
          <Button className="min-h-11 justify-self-start" disabled={!title.trim()||add.status==='pending'}>保存检查项</Button>
        </form>
      </details>
      {(change.error||add.error||demo.error)&&<p role="alert" className="text-sm text-destructive">{(change.error??add.error??demo.error)?.message}</p>}
    </main>}</QueryState></NoteSurface>;
}
