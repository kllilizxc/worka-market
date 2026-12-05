import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { QueryState, useMutation, useNote } from '@realiz3r/worka-react';
import { categories, currencies, periods, daysUntil, money, monthly, original, type Billing, type Rates, type Row, type Snapshot } from './domain';
import { ErrorLine, Hero, ledgerName, muted, rows, selectStyle, Surface, titleStyle, useToday } from './shared';
import { summarize } from './domain';

function BillingForm({ item, today, onSave, onClose, busy }: {
  item?: Row; today: string; onSave: (value: Billing & { id: string }) => Promise<void>; onClose: () => void; busy: boolean;
}) {
  const [auto, setAuto] = useState(item?.auto ?? true);
  const [recordId] = useState(() => item?.id ?? crypto.randomUUID());
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    void onSave({
      id: recordId, name: String(fields.get('name')), amount: Number(fields.get('amount')),
      category: fields.get('category') as Billing['category'], currency: fields.get('currency') as Billing['currency'],
      period: fields.get('period') as Billing['period'], next: String(fields.get('next')), auto,
    });
  }
  return <form onSubmit={submit} className="space-y-3 rounded-lg border border-border p-4">
    <h3 className="font-semibold">{item ? '编辑订阅' : '新增订阅'}</h3>
    <label className="grid gap-1 text-sm">服务名称<Input name="name" required maxLength={80} defaultValue={item?.name} /></label>
    <div className="grid grid-cols-2 gap-3">
      <label className="grid gap-1 text-sm">分类<select className={selectStyle} name="category" defaultValue={item?.category}>{categories.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="grid gap-1 text-sm">付款周期<select className={selectStyle} name="period" defaultValue={item?.period}>{periods.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="grid gap-1 text-sm">单次金额<Input name="amount" type="number" required min={0} max={10000000} step="0.01" defaultValue={item?.amount} /></label>
      <label className="grid gap-1 text-sm">币种<select className={selectStyle} name="currency" defaultValue={item?.currency}>{currencies.map(x => <option key={x}>{x}</option>)}</select></label>
    </div>
    <label className="grid gap-1 text-sm">下次扣款日<Input className="min-w-0" name="next" type="date" required defaultValue={item?.next ?? today} /></label>
    <label className="flex min-h-10 items-center gap-2 text-sm"><Checkbox checked={auto} onCheckedChange={value => setAuto(value === true)} />自动续费</label>
    <div className="flex flex-wrap gap-2"><Button type="submit" className="min-h-10" disabled={busy}>保存订阅</Button><Button type="button" variant="ghost" className="min-h-10" onClick={onClose} disabled={busy}>关闭</Button></div>
  </form>;
}

function ExchangeForm({ fx, busy, onSave }: { fx: Rates; busy: boolean; onSave: (value: Rates) => void }) {
  const names = ['USD', 'EUR', 'HKD', 'JPY'] as const;
  return <details className="rounded-lg border border-border px-4">
    <summary className="cursor-pointer py-3 text-sm font-medium">预算汇率与折算方法</summary>
    <form className="space-y-3 pb-4" onSubmit={event => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      onSave({ USD: Number(fields.get('USD')), EUR: Number(fields.get('EUR')), HKD: Number(fields.get('HKD')), JPY: Number(fields.get('JPY')) });
    }}>
      <p className={muted}>每 1 外币折合人民币。月均为单次金额 × 汇率 ÷ 周期月数（1、3 或 12）。人民币按 1 计算，退订节省按退订时汇率锁定。</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{names.map(name => <label key={name} className="grid gap-1 text-sm">{name}<Input className="min-w-0" name={name} type="number" min="0.000001" max="1000" step="0.000001" required defaultValue={fx[name]} /></label>)}</div>
      <Button variant="outline" className="min-h-10" disabled={busy}>更新汇率</Button>
    </form>
  </details>;
}

function BillingView({ data, onSave, onExchange, saving, exchanging }: {
  data: Snapshot; onSave: (value: Billing & { id: string }) => Promise<string | undefined>;
  onExchange: (value: Rates) => void; saving: boolean; exchanging: boolean;
}) {
  const [editor, setEditor] = useState<string>();
  const { total, due, overdue, active, breakdown, history } = summarize(data);
  const selected = data.rows.find(item => item.id === editor);
  return <>
    <Hero label="当前订阅 · 每月折算" amount={total} kind="ledger" aside={`${active.length} 项订阅 · 人民币预算`} />
    <section className="space-y-2">
      <h2 className={titleStyle}>未来 14 天扣款</h2>
      {due.length ? <ul className="space-y-1 rounded-lg border border-warning/45 bg-warning/10 px-3 py-2">
        {due.map(item => <li key={item.id} className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 py-1 text-sm">
          <span className="font-medium break-all">{item.name}</span><span className="tabular-nums">{item.next.slice(5)} · {daysUntil(item.next, data.today) === 0 ? '今天' : `${daysUntil(item.next, data.today)} 天后`} · {original(item)}</span>
        </li>)}
      </ul> : <p className={muted}>未来 14 天无已登记的自动扣款。</p>}
      {overdue.length > 0 && <p className={muted}>{overdue.length} 笔自动扣款日期已过，请核对账单并更新日期。</p>}
    </section>
    <section className="space-y-3">
      <h2 className={titleStyle}>月均支出分布</h2>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden>{breakdown.map(({ category, value }, index) => <span key={category} style={{ width: `${total ? value / total * 100 : 0}%`, background: `var(--chart-${index + 1})` }} />)}</div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2">{breakdown.map(({ category, value }, index) => <li key={category} className="flex flex-wrap items-baseline gap-x-1.5 text-sm">
        <span className="size-2 shrink-0 rounded-full" style={{ background: `var(--chart-${index + 1})` }} />
        <span>{category}</span><span className="font-medium tabular-nums">{total ? (value / total * 100).toFixed(1) : '0.0'}%</span>
        <span className="text-xs text-muted-foreground">{money(value)}</span>
      </li>)}</ul>
    </section>
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className={titleStyle}>订阅账本</h2>{editor === undefined && <Button className="min-h-10" onClick={() => setEditor('')}>新增订阅</Button>}</div>
      {editor !== undefined && <BillingForm key={editor} item={selected} today={data.today} busy={saving} onClose={() => setEditor(undefined)}
        onSave={async value => { if (await onSave(value)) setEditor(undefined); }} />}
      {active.length ? <ul className={rows}>{active.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5">
        <div className="min-w-0 flex-1 basis-40"><h3 className="break-all font-medium">{item.name}</h3><p className={muted}>{item.category} · {original(item)} / {item.period} · {item.auto ? '自动续费' : '手动续费'}</p><p className={muted}>下次扣款 {item.next} · 月均 {money(monthly(item, data.rates))}</p></div>
        <Button variant="ghost" className="min-h-10" onClick={() => setEditor(item.id)} disabled={saving} aria-label={`编辑 ${item.name}`}>编辑</Button>
      </li>)}</ul> : <p className={muted}>添加一项订阅后，这里会显示下次扣款和折算结果。</p>}
      {history.length > 0 && <details><summary className="cursor-pointer py-2 text-sm font-medium">查看已退订（{history.length}）</summary><ul className={rows}>{history.map(item => <li className="py-2" key={item.id}><p className="break-all font-medium">{item.name}</p><p className={muted}>{item.cancelled!.day} 已退订 · 年化节省 {money(item.cancelled!.annual)}</p></li>)}</ul></details>}
    </section>
    <ExchangeForm key={JSON.stringify(data.rates)} fx={data.rates} busy={exchanging} onSave={onExchange} />
  </>;
}

export default function Expanded() {
  const today = useToday();
  const { useQuery, mutations } = useNote<typeof import('./actions')>();
  const query = useQuery('read', { today });
  const save = useMutation(mutations.save, { query });
  const exchange = useMutation(mutations.exchange, { query });
  return <Surface name={ledgerName}>
    <ErrorLine error={save.error ?? exchange.error} />
    {save.status === 'unknown' && <Button variant="outline" onClick={() => void save.retry()}>核对订阅保存结果</Button>}
    {exchange.status === 'unknown' && <Button variant="outline" onClick={() => void exchange.retry()}>核对汇率更新结果</Button>}
    <QueryState query={query}>{data => <BillingView data={data} onSave={save.mutate} onExchange={value => void exchange.mutate(value)}
      saving={['pending', 'unknown'].includes(save.status)} exchanging={['pending', 'unknown'].includes(exchange.status)} />}</QueryState>
  </Surface>;
}
