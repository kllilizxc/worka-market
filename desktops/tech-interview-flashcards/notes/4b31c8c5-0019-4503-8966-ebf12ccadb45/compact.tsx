import { ArrowUpRight, Layers3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QueryState, useNote } from '@realiz3r/worka-react';
import { useClock } from './clock';

export default function Compact() {
  const { host, metadata, useQuery } = useNote<typeof import('./actions')>();
  const query = useQuery('deck');
  const now = useClock();
  return <div className="h-full space-y-3 bg-card p-4 text-foreground">
    <div className="flex items-center gap-2 text-sm font-semibold"><Layers3 size={16} className="text-primary" />今日待复习闪卡</div>
    <QueryState query={query}>{cards => {
      const due = cards.filter(card => card.due <= now);
      return <>
        <div className="flex items-baseline gap-2"><strong className="text-4xl font-semibold leading-none tabular-nums">{due.length}</strong><span className="text-sm text-muted-foreground">张可复习</span></div>
        <div className="min-h-10 text-sm"><span className="text-muted-foreground">{due[0]?.module ?? '复习队列'}</span><p className="mt-1 truncate font-medium">{due[0]?.title ?? (cards.length ? '本轮已完成' : '题库目前为空')}</p></div>
        <Button className="h-10" onClick={event => { event.stopPropagation(); void host.openNote(metadata.id); }}>{due.length ? '开始复习' : '查看题库'}<ArrowUpRight size={15} /></Button>
      </>;
    }}</QueryState>
  </div>;
}
