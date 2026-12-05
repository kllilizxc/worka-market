import { z } from '@realiz3r/worka-runtime';
import { assessInput, day, defaults, markInput, snapshot } from './domain';
import { note } from './model';
export { note } from './model';

export const preview = note.query({
  visibility: 'private', description: '读取隔离预览数据。',
  input: z.object({ today: day }), output: snapshot,
}, async (ctx, { today }) => ({
  rows: await ctx.db.list('previewRows'), rates: defaults, today,
}));

export const readLedger = note.action({
  visibility: 'public', idempotent: true, description: '实时读取关联总览的订阅与评估状态。',
  input: z.object({ today: day }), output: snapshot,
}, async (ctx, input) => {
  const noteId = await ctx.bindings.require('ledger');
  return snapshot.parse(await ctx.notes.query({ noteId, name: 'read', input }));
});

const changeInput = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('assess'), value: assessInput }),
  z.object({ kind: z.literal('mark'), value: markInput }),
]);
export type Change = z.infer<typeof changeInput>;
export const change = note.action({
  visibility: 'public', idempotent: true, description: '提交对关联总览的评估编辑或退订标记。回执代表排队，账本读回代表已应用。',
  input: changeInput, output: z.object({ id: z.string(), status: z.literal('queued') }),
}, async (ctx, input) => {
  const noteId = await ctx.bindings.require('ledger');
  return ctx.notes.call({ noteId, name: input.kind, input: input.value, requestId: ctx.idempotencyKey });
});
