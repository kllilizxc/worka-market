import { z } from '@realiz3r/worka-runtime';

export const categories = ['AI 工具', '云基建', '影音', '效率'] as const;
export const currencies = ['CNY', 'USD', 'EUR', 'HKD', 'JPY'] as const;
export const periods = ['月付', '季付', '年付'] as const;
export const months = { 月付: 1, 季付: 3, 年付: 12 };
export const day = z.iso.date();
export const id = z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/);
export const billing = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.enum(categories),
  currency: z.enum(currencies),
  amount: z.number().nonnegative().max(10000000),
  period: z.enum(periods),
  next: day,
  auto: z.boolean(),
});
export const review = z.object({
  lastUsed: day.nullable(),
  deadline: day,
  alternative: z.string().trim().min(1).max(600),
});
export const cancelled = z.object({
  day, rate: z.number().positive(), annual: z.number().nonnegative(),
});
export const record = billing.extend({ review: review.optional(), cancelled: cancelled.optional() });
export const row = record.extend({ id });
export const rates = z.object({
  USD: z.number().positive().max(1000),
  EUR: z.number().positive().max(1000),
  HKD: z.number().positive().max(1000),
  JPY: z.number().positive().max(1000),
});
export const defaults = { USD: 7.20, EUR: 7.85, HKD: 0.92, JPY: 0.048 };
export const snapshot = z.object({ rows: z.array(row), rates, today: day });
export const assessInput = z.object({ id, review });
export const markInput = z.object({ id, done: z.boolean() });
export type Billing = z.infer<typeof billing>;
export type Row = z.infer<typeof row>;
export type Review = z.infer<typeof review>;
export type Rates = z.infer<typeof rates>;
export type Snapshot = z.infer<typeof snapshot>;

const msDay = 86400000;
export function shanghaiDay(now = Date.now()) {
  return new Date(now + 8 * 3600000).toISOString().slice(0, 10);
}
export function daysUntil(date: string, today: string) {
  return (Date.parse(date) - Date.parse(today)) / msDay;
}
export const rateFor = (currency: Row['currency'], fx: Rates) => currency === 'CNY' ? 1 : fx[currency];
export const monthly = (item: Billing, fx: Rates) => item.amount * rateFor(item.currency, fx) / months[item.period];
export const minor = (n: number) => Math.round(n * 100 + Math.max(1, n * 100) * Number.EPSILON);
export const money = (n: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(minor(n) / 100);
export const original = (item: Billing) => new Intl.NumberFormat('zh-CN', { style: 'currency', currencyDisplay: 'code', currency: item.currency, maximumFractionDigits: 2 }).format(item.amount);

export function summarize({ rows, rates, today }: Snapshot) {
  const active = rows.filter(item => !item.cancelled);
  const due = active.filter(item => item.auto && daysUntil(item.next, today) >= 0 && daysUntil(item.next, today) <= 14)
    .sort((a, b) => a.next.localeCompare(b.next));
  const overdue = active.filter(item => item.auto && item.next < today);
  const breakdown = categories.map(category => ({
    category, value: active.filter(item => item.category === category).reduce((sum, item) => sum + monthly(item, rates), 0),
  }));
  const total = breakdown.reduce((sum, item) => sum + item.value, 0);
  const pending = active.filter(item => item.review).sort((a, b) => a.review!.deadline.localeCompare(b.review!.deadline));
  const history = rows.filter(item => item.cancelled).sort((a, b) => b.cancelled!.day.localeCompare(a.cancelled!.day));
  const saved = history.reduce((sum, item) => sum + minor(item.cancelled!.annual), 0) / 100;
  return { active, due, overdue, breakdown, total, pending, history, saved };
}
