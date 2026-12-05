import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDownRight, CalendarClock } from 'lucide-react';
import { NoteHeader, NoteSurface } from '@realiz3r/worka-react';
import { money, shanghaiDay, summarize, type Snapshot } from './domain';

export const ledgerName = '订阅服务总览与月度折算';
export const reviewName = '待评估取消与替代清单';
export const titleStyle = 'text-lg font-semibold tracking-tight';
export const muted = 'text-sm text-muted-foreground';
export const rows = 'divide-y divide-border border-y border-border';
export const selectStyle = 'h-10 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function useToday() {
  const [today, setToday] = useState(() => shanghaiDay());
  useEffect(() => {
    const timer = setInterval(() => setToday(shanghaiDay()), 30000);
    return () => clearInterval(timer);
  }, []);
  return today;
}

export function Surface({ name, children }: { name: string; children: ReactNode }) {
  return <NoteSurface header={<NoteHeader name={name} />}>
    <main className="mx-auto w-full max-w-3xl space-y-7 pb-5">{children}</main>
  </NoteSurface>;
}

export function Hero({ label, amount, aside, kind }: { label: string; amount: number; aside: ReactNode; kind: 'ledger' | 'review' }) {
  const Icon = kind === 'ledger' ? CalendarClock : ArrowDownRight;
  return <div className="rounded-xl border border-border bg-accent/45 px-4 py-3">
    <div className="flex items-center justify-between gap-2 text-sm font-medium">
      <span>{label}</span><Icon size={17} className="shrink-0 text-primary" aria-hidden />
    </div>
    <div className="mt-0.5 break-all text-3xl font-semibold tracking-tight tabular-nums">{money(amount)}</div>
    <div className="mt-1 break-words text-sm text-muted-foreground">{aside}</div>
  </div>;
}

export function CompactSummary({ data, kind }: { data: Snapshot; kind: 'ledger' | 'review' }) {
  const { active, due, pending, saved, total } = summarize(data);
  if (kind === 'review') return <Hero label="已退订 · 年化节省" amount={saved} kind={kind}
    aside={pending.length ? `${pending.length} 项待评估 · 最近截止 ${pending[0].review!.deadline.slice(5)}` : '暂无待评估项目'} />;
  return <Hero label="当前订阅 · 每月折算" amount={total} kind={kind}
    aside={due.length ? <><span className="font-medium text-foreground">14 天内 {due.length} 笔扣款</span> · {due[0].next.slice(5)}</> : `${active.length} 项订阅 · 14 天内无扣款`} />;
}

export function ErrorLine({ error }: { error?: Error | null }) {
  return error ? <p className="text-sm text-destructive" role="alert">{error.message}</p> : null;
}
