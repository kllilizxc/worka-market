import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useMutation } from '@realiz3r/worka-react';
import type { Change } from './actions';
import { daysUntil, money, monthly, summarize, type Row, type Snapshot } from './domain';
import { ErrorLine, Hero, muted, reviewName, rows, selectStyle, Surface, titleStyle } from './shared';
import { useLedger } from './remote';

function AssessmentForm({ active, selected, today, busy, onClose, submit }: {
  active: Row[]; selected?: Row; today: string; busy: boolean; onClose: () => void; submit: (change: Change) => void;
}) {
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    submit({ kind: 'assess', value: { id: String(fields.get('id')), review: {
      lastUsed: String(fields.get('lastUsed')) || null, deadline: String(fields.get('deadline')), alternative: String(fields.get('alternative')).trim(),
    } } });
  }
  return <form className="space-y-3 rounded-lg border border-border p-4" onSubmit={save}>
    <label className="grid gap-1 text-sm">关联订阅<select className={selectStyle} name="id" aria-readonly={Boolean(selected)}>{(selected ? [selected] : active).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1 text-sm">上次使用（可留空）<Input name="lastUsed" type="date" max={today} defaultValue={selected?.review?.lastUsed ?? ''} /></label>
      <label className="grid gap-1 text-sm">退订截止日<Input name="deadline" type="date" required defaultValue={selected?.review?.deadline} /></label>
    </div>
    <label className="grid gap-1 text-sm">替代方案<Textarea name="alternative" required maxLength={600} defaultValue={selected?.review?.alternative} /></label>
    <div className="flex flex-wrap gap-2"><Button type="submit" className="min-h-10" disabled={busy}>保存评估</Button><Button type="button" variant="ghost" className="min-h-10" disabled={busy} onClick={onClose}>关闭</Button></div>
  </form>;
}

function applied(snapshot: Snapshot | undefined, change: Change) {
  const item = snapshot?.rows.find(row => row.id === change.value.id);
  if (!item) return false;
  if (change.kind === 'mark') return Boolean(item.cancelled) === change.value.done;
  const review = item.review;
  const wanted = change.value.review;
  return review?.lastUsed === wanted.lastUsed && review.deadline === wanted.deadline && review.alternative === wanted.alternative;
}

export default function Expanded() {
  const { data, error, linked, refresh, change, host } = useLedger();
  const mutation = useMutation(change);
  const [selected, setSelected] = useState<string>();
  const [awaiting, setAwaiting] = useState<Change>();
  const [lag, setLag] = useState(false);
  const confirmed = awaiting ? applied(data, awaiting) : false;
  useEffect(() => {
    if (!awaiting) return;
    if (confirmed) {
      if (awaiting.kind === 'assess') setSelected(undefined);
      setAwaiting(undefined);
      setLag(false);
      return;
    }
    void refresh();
    const timer = setInterval(() => void refresh(), 900);
    const timeout = setTimeout(() => { clearInterval(timer); setLag(true); }, 12000);
    return () => { clearInterval(timer); clearTimeout(timeout); };
  }, [awaiting, confirmed, refresh]);

  async function submit(value: Change) {
    if (await mutation.mutate(value)) setAwaiting(value);
  }

  const busy = Boolean(awaiting) || ['pending', 'unknown'].includes(mutation.status);
  return <Surface name={reviewName}>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className={muted}>确认服务商退订后，在这里记录。</p>
      {linked && <div className="flex flex-wrap gap-1"><Button variant="ghost" className="min-h-10" onClick={() => void refresh()}>刷新状态</Button><Button variant="outline" className="min-h-10" onClick={() => host.openNote(linked)}>打开订阅总览</Button></div>}
    </div>
    <ErrorLine error={error ?? mutation.error} />
    {mutation.status === 'unknown' && <Button variant="outline" onClick={async () => {
      if (await mutation.retry()) {
        const outcome = mutation.outcomes.at(-1);
        if (outcome?.input) setAwaiting(outcome.input);
        else void refresh();
      }
    }}>核对提交结果</Button>}
    {awaiting && <p role="status" className={muted}>{lag ? '账本还未确认这次更新。请刷新状态或在总览查看。' : '已提交，正在从账本确认…'}</p>}
    {!linked && !data?.rows.length && <p className={muted}>请在便笺设置中关联订阅总览。</p>}
    {linked && !data && !error && <p className={muted}>正在读取订阅账本…</p>}
    {data && (linked || data.rows.length > 0) && (() => {
      const { active, pending, history, saved } = summarize(data);
      const candidates = active.filter(item => !item.review);
      const edited = active.find(item => item.id === selected);
      return <>
        <Hero label="已退订 · 年化节省" amount={saved} kind="review" aside={`${history.length} 项已退订 · 采用退订时的账单与预算汇率`} />
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className={titleStyle}>待评估（{pending.length}）</h2>
            {candidates.length > 0 && selected === undefined && <Button className="min-h-10" disabled={busy || Boolean(error)} onClick={() => setSelected('')}>添加评估</Button>}
          </div>
          {selected !== undefined && (edited || candidates.length > 0) && <AssessmentForm key={selected} selected={edited} active={candidates} today={data.today} busy={busy || Boolean(error)} onClose={() => setSelected(undefined)} submit={value => void submit(value)} />}
          {pending.length ? <ul className={rows}>{pending.map(item => {
            const assessment = item.review!;
            const remaining = daysUntil(assessment.deadline, data.today);
            return <li key={item.id} className="space-y-2 py-3">
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                <h3 className="break-all font-semibold">{item.name}</h3><span className={muted}>预计年省 {money(monthly(item, data.rates) * 12)}</span>
              </div>
              <p className={muted}>上次使用 {assessment.lastUsed ?? '未记录'} · 退订截止 {assessment.deadline}</p>
              {remaining <= 7 && <p className="inline-block rounded-md bg-warning/15 px-2 py-0.5 text-sm font-medium text-foreground">{remaining < 0 ? '已过截止日' : remaining === 0 ? '今天截止' : `${remaining} 天后截止`}</p>}
              <p className="whitespace-pre-wrap break-words text-sm">{assessment.alternative}</p>
              <div className="flex flex-wrap gap-2"><Button variant="outline" className="min-h-10" disabled={busy || Boolean(error)}
                aria-label={`标记已退订 ${item.name}`} onClick={() => void submit({ kind: 'mark', value: { id: item.id, done: true } })}>标记已退订</Button>
                <Button variant="ghost" className="min-h-10" disabled={busy || Boolean(error)} aria-label={`编辑评估 ${item.name}`} onClick={() => setSelected(item.id)}>编辑评估</Button>
              </div>
            </li>;
          })}</ul> : <p className={muted}>暂无待评估订阅。可从总览选择一项，记录使用情况与替代方案。</p>}
        </section>
        {history.length > 0 && <details className="rounded-lg border border-border px-4">
          <summary className="cursor-pointer py-3 text-sm font-medium">退订记录（{history.length}）</summary>
          <ul className="divide-y divide-border">{history.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <div><p className="break-all font-medium">{item.name}</p><p className={muted}>{item.cancelled!.day} · 年省 {money(item.cancelled!.annual)} · 汇率 {item.cancelled!.rate}</p></div>
            <Button variant="ghost" className="min-h-10" disabled={busy || Boolean(error)} aria-label={`撤销退订标记 ${item.name}`}
              onClick={() => void submit({ kind: 'mark', value: { id: item.id, done: false } })}>撤销标记</Button>
          </li>)}</ul>
        </details>}
      </>;
    })()}
  </Surface>;
}
