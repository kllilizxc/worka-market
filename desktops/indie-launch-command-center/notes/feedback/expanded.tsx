import {useState} from 'react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Textarea} from '@/components/ui/textarea';
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from '@/components/ui/select';
import {Checkbox} from '@/components/ui/checkbox';
import {NoteHeader,NoteSurface,QueryState,useMutation,useNote} from '@realiz3r/worka-react';
import {noteHref} from '@realiz3r/worka-runtime';
import {options} from './options';
const channels=['微信群','GitHub Issues','访谈','邮件','社区论坛','其他'];
const initial={channel:'微信群',quote:'',topic:'',sentiment:'中性' as (typeof options)[number],high:false};
export default function Expanded(){
  const {useQuery,actions,mutations,metadata,navigation}=useNote<typeof import('./actions')>();
  const query=useQuery('overview');
  const add=useMutation(mutations.add,{query});
  const demo=useMutation(mutations.loadDemo,{query});
  const send=useMutation(actions.sendTodo,{query,key:({key})=>key});
  const [form,setForm]=useState(initial);
  const [navigationError,setNavigationError]=useState('');
  async function openTodo(noteId:string,itemId?:string){
    setNavigationError('');
    try {await navigation.open({href:noteHref(noteId,itemId?'/tasks/'+encodeURIComponent(itemId):'/')});}
    catch {setNavigationError('无法打开待办，请从桌面打开「待办」。');}
  }
  return <NoteSurface header={<NoteHeader name={metadata.name}/>}><QueryState query={query}>{data=>
    <main className="mx-auto min-w-0 w-full max-w-3xl space-y-5 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-3">
        <div><h2 className="text-xl font-semibold tracking-tight">按主题分拣</h2><p className="mt-1 text-sm text-muted-foreground">{data.total} 条原声 · {data.channels} 个渠道</p></div>
        {data.todo&&<Button variant="outline" className="min-h-10" onClick={()=>void openTodo(data.todo!)}>打开待办</Button>}
      </div>
      {data.topics.length===0&&<Button type="button" variant="outline" className="min-h-11" disabled={demo.status==='pending'} onClick={()=>void demo.mutate({})}>载入中文演示</Button>}
      <div className="grid gap-3">{data.topics.map(topic=><article key={topic.key} className="min-w-0 rounded-xl border border-border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0"><h3 className="break-words text-base font-semibold">{topic.topic}</h3><p className="mt-0.5 text-sm text-muted-foreground">{topic.rows.length} 次提及{topic.high?' · 高优':''}</p></div>
          {topic.delivery?.status==='sent'&&data.todo&&topic.delivery.todoId
            ? <Button variant="outline" className="min-h-11" onClick={()=>void openTodo(data.todo!,topic.delivery?.todoId)}>查看待办</Button>
            : topic.high&&<Button variant="outline" className="min-h-11" disabled={topic.delivery?.status==='pending'||send.statusFor(topic.key)==='pending'} onClick={()=>void send.mutate({key:topic.key})}>{topic.delivery?.status==='pending'?'等待待办确认…':topic.delivery?.status==='unconfirmed'?'重新核对待办':'交办至待办'}</Button>}
        </div>
        
        <details className="mt-2">
          <summary className="min-h-10 cursor-pointer py-2 text-sm text-muted-foreground">查看 {topic.rows.length} 条原声</summary>
          <div className="grid gap-3">{topic.rows.map(row=><blockquote key={row.id} className="min-w-0 border-l-2 border-border pl-3">
            <p className="break-words text-sm leading-relaxed">「{row.quote}」</p>
            <footer className="mt-1 text-xs text-muted-foreground">{row.channel} · {row.sentiment}{row.high?' · 高优':''}</footer>
          </blockquote>)}</div>
        </details>
      </article>)}</div>
      <details className="rounded-xl border border-border p-4">
        <summary className="flex min-h-10 cursor-pointer items-center text-sm font-semibold">＋ 记录用户原声</summary>
        <form className="grid gap-3 pt-3" onSubmit={async event=>{event.preventDefault();if(await add.mutate(form))setForm({...initial,channel:form.channel});}}>
          <Label htmlFor="voice-channel">渠道</Label><Select value={form.channel} onValueChange={channel=>setForm({...form,channel})}><SelectTrigger id="voice-channel" className="min-h-11"><SelectValue/></SelectTrigger><SelectContent>{channels.map(value=><SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select>
          <Label htmlFor="voice-quote">用户原话</Label><Textarea id="voice-quote" required maxLength={500} value={form.quote} onChange={event=>setForm({...form,quote:event.target.value})}/>
          <Label htmlFor="voice-topic">痛点或反馈主题</Label><Input id="voice-topic" className="min-h-11" list="voice-topics" required maxLength={40} value={form.topic} onChange={event=>setForm({...form,topic:event.target.value})}/><datalist id="voice-topics">{data.topics.map(topic=><option key={topic.key} value={topic.topic}/>)}</datalist>
          <Label htmlFor="voice-sentiment">情绪倾向</Label><Select value={form.sentiment} onValueChange={value=>setForm({...form,sentiment:value as (typeof options)[number]})}><SelectTrigger id="voice-sentiment" className="min-h-11"><SelectValue/></SelectTrigger><SelectContent>{options.map(value=><SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select>
          <Label className="flex min-h-10 items-center gap-2"><Checkbox checked={form.high} onCheckedChange={value=>setForm({...form,high:value===true})}/>优先处理</Label>
          <Button className="min-h-11 justify-self-start" disabled={!form.quote.trim()||!form.topic.trim()||add.status==='pending'}>保存原声</Button>
        </form>
      </details>
      {navigationError&&<p role="alert" className="text-sm text-destructive">{navigationError}</p>}
      {(send.error||add.error||demo.error)&&<p role="alert" className="text-sm text-destructive">{(send.error??add.error??demo.error)?.message}</p>}
    </main>}</QueryState></NoteSurface>;
}
