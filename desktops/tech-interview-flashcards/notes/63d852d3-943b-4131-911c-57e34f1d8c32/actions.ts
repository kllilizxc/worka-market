import { z } from '@realiz3r/worka-runtime';
import { note } from './model';
export { note } from './model';

const rows = z.array(z.object({
  module: z.enum(['并发', '存储', '网络', '动态规划']),
  total: z.number().int().nonnegative(), assessed: z.number().int().nonnegative(), mastered: z.number().int().nonnegative(),
  wrong: z.array(z.object({ id: z.string(), title: z.string() })),
}));
export const bindDeck = note.mutation({
  description: '绑定同桌的闪卡便笺。桌面模板导入时映射至新便笺。',
  input: z.object({ noteId: z.string().min(1) }),
}, (ctx, { noteId }) => ctx.bindings.set('deck', noteId));

export const readMastery = note.action({
  description: '从已绑定的闪卡便笺实时读取掌握率和错题，不写入排行榜数据。',
  idempotent: true,
  output: z.object({ noteId: z.string(), rows }),
}, async ctx => {
  const noteId = await ctx.bindings.require('deck');
  return { noteId, rows: rows.parse(await ctx.notes.query({ noteId, name: 'mastery', input: {} })) };
});
