import {NoteHeader,NoteSurface,QueryState,useNote} from '@realiz3r/worka-react';
export default function Compact(){
  const {useQuery}=useNote<typeof import('./actions')>();
  const query=useQuery('overview');
  return <NoteSurface header={<NoteHeader name="种子用户原声与痛点分拣"/>}><QueryState query={query}>{data=>{
    const top=data.topics[0];
    return <section className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">提及最多</p>
      <h2 className="truncate text-xl font-semibold tracking-tight">{top?.topic??'还没有原声'}</h2>
      <p className="flex items-baseline gap-2"><strong className="text-3xl font-semibold tabular-nums">{top?.rows.length??0}</strong><span className="text-sm text-muted-foreground">次提及</span></p>
      <p className="text-xs text-muted-foreground">{data.total} 条原声 · {data.channels} 个渠道</p>
    </section>;
  }}</QueryState></NoteSurface>;
}
