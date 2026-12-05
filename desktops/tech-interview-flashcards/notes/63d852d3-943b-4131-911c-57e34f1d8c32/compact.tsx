import { ArrowUpRight, ChartNoAxesColumn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNote } from '@realiz3r/worka-react';
import { Mastery } from './mastery';

export default function Compact() {
  const { host, metadata } = useNote();
  return <section className="h-full space-y-3 bg-card p-4 text-foreground">
    <div className="flex items-center justify-between gap-2">
      <h2 className="flex items-center gap-2 text-sm font-semibold"><ChartNoAxesColumn size={16} className="text-primary" />薄弱知识点热力榜</h2>
      <Button variant="ghost" size="icon" title="查看榜单和错题" aria-label="查看榜单和错题" className="size-10"
        onClick={event => { event.stopPropagation(); void host.openNote(metadata.id); }}><ArrowUpRight size={18} /></Button>
    </div>
    <Mastery compact />
  </section>;
}
