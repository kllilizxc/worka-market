import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMutation, useNote } from '@realiz3r/worka-react';

export function Mastery({ compact = false }: { compact?: boolean }) {
  const { actions, bindings, host } = useNote<typeof import('./actions')>();
  const deck = bindings.values.deck;
  const read = useMutation(actions.readMastery);
  const refresh = useRef(read.mutate);
  refresh.current = read.mutate;
  const [navigationError, setNavigationError] = useState<string>();
  useEffect(() => { if (deck) void refresh.current({}); }, [deck]);
  const data = read.data?.noteId === deck ? read.data : undefined;
  const busy = read.status === 'pending' || read.status === 'unknown';
  if (!deck) return <p className="text-sm text-muted-foreground">等待关联闪卡便笺。</p>;
  return <>
    {read.error && <p role="alert" className="text-sm text-destructive">{read.error.message}</p>}
    {data && <ol className={compact ? 'space-y-2' : 'grid gap-3 sm:grid-cols-2'}>
      {[...data.rows].sort((a,b) => (a.assessed ? a.mastered/a.assessed : 2) - (b.assessed ? b.mastered/b.assessed : 2)).map(row => {
        const percent = row.assessed ? Math.round(row.mastered / row.assessed * 100) : null;
        const fill = percent === null ? 'bg-transparent' : percent < 50 ? 'bg-destructive' : percent < 80 ? 'bg-warning' : 'bg-primary';
        return <li key={row.module} className={compact ? 'grid grid-cols-[4.25rem_minmax(0,1fr)_3rem] items-center gap-2 text-sm'
          : 'space-y-3 rounded-xl border border-border bg-card p-4 text-card-foreground'}>
          {compact ? <span>{row.module}</span> : <div className="flex justify-between gap-2"><h2 className="font-semibold">{row.module}</h2>
            <span className="font-semibold tabular-nums">{percent === null ? '待测' : percent + '%'}</span></div>}
          <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-muted"><div className={'h-full rounded-full ' + fill} style={{ width: `${percent ?? 0}%` }} /></div>
          {compact ? <span className="text-right text-xs tabular-nums text-muted-foreground">{percent === null ? '待测' : percent + '%'}</span>
            : <p className="text-sm text-muted-foreground">已评 {row.assessed}/{row.total} · 错题 {row.wrong.length}</p>}
        </li>;
      })}
    </ol>}
    {!data && !read.error && <p role="status" className="text-sm text-muted-foreground">正在读取最近评分…</p>}
    {compact ? <p className="text-xs text-muted-foreground">{data ? `${data.rows.reduce((sum, row) => sum + row.wrong.length, 0)} 张错题待重练` : ''}</p> : <>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" className="min-h-11" disabled={read.status === 'pending'} onClick={() => void (busy ? read.retry() : read.mutate({}))}><RefreshCw size={15} />刷新榜单</Button>
        <p className="text-sm text-muted-foreground">掌握率按已评分题目计算，Good / Easy 计为掌握。</p>
      </div>
      {data && <section className="space-y-2 border-t border-border pt-4">
        <h2 className="text-lg font-semibold">错题重练</h2>
        {navigationError && <p role="alert" className="text-sm text-destructive">{navigationError}</p>}
        {data.rows.every(row => !row.wrong.length) && <p className="text-sm text-muted-foreground">目前没有待重练错题。</p>}
        {data.rows.flatMap(row => row.wrong.map(card => <Button key={card.id} variant="outline" className="h-auto min-h-11 w-full justify-between whitespace-normal text-left"
          onClick={async () => { setNavigationError(undefined); try { await host.openNote(data.noteId, card.id); } catch { setNavigationError('暂时无法打开这张闪卡，请刷新榜单后重试。'); } }}>
          <span>{row.module} · {card.title}</span><ArrowUpRight size={16} />
        </Button>))}
      </section>}
    </>}
  </>;
}
