import { z } from '@realiz3r/worka-runtime';
import { assessInput, billing, day, id, markInput, minor, monthly, rateFor, rates, shanghaiDay, snapshot } from './domain';
import { note } from './model';
export { note } from './model';

export const read = note.query({
  visibility: 'public',
  description: '读取订阅账本、预算汇率和上海日期，保留订阅的稳定 ID 与退订快照。',
  input: z.object({ today: day }),
  output: snapshot,
}, async (ctx, input) => ({
  rows: await ctx.db.list('subscriptions'),
  rates: (await ctx.state.get()).rates,
  today: input.today,
}));

export const save = note.mutation({
  description: '按稳定 ID 新增或修改订阅账单字段，保留既有评估和退订历史。',
  input: billing.extend({ id }), output: z.string(),
}, async (ctx, { id, ...value }) => {
  const previous = await ctx.db.get('subscriptions', id);
  if (previous?.cancelled) throw new Error('请先撤销这条记录的退订标记，再修改账单。');
  if (previous) await ctx.db.patch('subscriptions', id, value);
  else {
    if (await ctx.db.count('subscriptions') >= 150) throw new Error('账本最多保存 150 条订阅。');
    await ctx.db.put('subscriptions', id, value);
  }
  return id;
});

export const exchange = note.mutation({
  description: '修改每单位外币可折合的人民币金额。历史节省采用退订时锁定的汇率。',
  input: rates, output: z.boolean(),
}, async (ctx, value) => {
  await ctx.state.patch({ rates: value });
  return true;
});

export const assess = note.mutation({
  visibility: 'public', description: '为账本中的一个订阅设置或更新退订评估。',
  input: assessInput, output: z.boolean(),
}, async (ctx, { id, review }) => {
  const previous = await ctx.db.get('subscriptions', id);
  if (!previous || previous.cancelled) throw new Error('只能评估仍在使用的订阅。');
  if (review.lastUsed && review.lastUsed > shanghaiDay()) throw new Error('上次使用日期不能晚于今天。');
  await ctx.db.patch('subscriptions', id, { review });
  return true;
});

export const mark = note.mutation({
  visibility: 'public', description: '仅在账本中标记已退订或撤销误标。首次标记时锁定人民币年化节省，同状态重试不重复计算。',
  input: markInput, output: z.boolean(),
}, async (ctx, { id, done }) => {
  const previous = await ctx.db.get('subscriptions', id);
  if (!previous) throw new Error('找不到这条订阅。');
  if (Boolean(previous.cancelled) === done) return done;
  const { id: _id, cancelled: _old, ...value } = previous;
  if (done) {
    if (!previous.review) throw new Error('请先填写退订评估。');
    const fx = (await ctx.state.get()).rates;
    await ctx.db.put('subscriptions', id, {
      ...value, cancelled: { day: shanghaiDay(), rate: rateFor(value.currency, fx), annual: minor(monthly(value, fx) * 12) / 100 },
    });
  } else await ctx.db.put('subscriptions', id, value);
  return done;
});
