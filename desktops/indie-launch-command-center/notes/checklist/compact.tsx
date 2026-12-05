import {NoteHeader,NoteSurface,QueryState,useNote} from '@realiz3r/worka-react';
import {Progress} from '@/components/ui/progress';
export default function Compact(){
  const {useQuery}=useNote<typeof import('./actions')>();
  const query=useQuery('overview');
  return <NoteSurface header={<NoteHeader name="发售前夜检查单"/>}><QueryState query={query}>{data=>
    <section className="space-y-3">
      <div className="flex items-end justify-between gap-2"><div><p className="text-xs font-medium text-muted-foreground">上线就绪度</p><p className="text-4xl font-semibold tracking-tight tabular-nums">{data.total?data.percent+'%':'—'}</p></div><p className="pb-1 text-xs text-muted-foreground">{data.done} / {data.total} 已完成</p></div>
      <Progress value={data.percent} aria-label="上线就绪度"/>
      <p className="truncate text-xs text-muted-foreground">{data.total===0?'展开添加发售事项':data.done===data.total?'全部检查已完成':'待检查 · '+[...new Set(data.items.filter(item=>!item.done).map(item=>item.group))].join('、')}</p>
    </section>}</QueryState></NoteSurface>;
}
