import { z } from '@realiz3r/worka-runtime';
import { cardSchema, gradeSchema, modules, note } from './model';
import { nextReview } from './schedule';
export { note } from './model';

const row = cardSchema.extend({ id: z.string() });
export const deck = note.query({
  visibility: 'public', description: '读取闪卡题库、最新评分、错题状态和复习日程。',
  output: z.array(row),
}, async ctx => [...(await ctx.db.list('cards'))].sort((a,b) => a.due-b.due || a.id.localeCompare(b.id)));

export const mastery = note.query({
  visibility: 'public', description: '按模块计算最新评分掌握率，并列出仍需重练的错题。',
  output: z.array(z.object({
    module: z.enum(modules), total: z.number(), assessed: z.number(), mastered: z.number(),
    wrong: z.array(z.object({ id: z.string(), title: z.string() })),
  })),
}, async ctx => {
  const cards = await ctx.db.list('cards');
  return modules.map(module => {
    const group = cards.filter(card => card.module === module);
    return {
      module, total: group.length, assessed: group.filter(card => card.lastGrade !== null).length,
      mastered: group.filter(card => card.lastGrade === 'Good' || card.lastGrade === 'Easy').length,
      wrong: group.filter(card => card.missed).map(({ id, title }) => ({ id, title })),
    };
  });
});

export const loadExamples = note.mutation({
  description: '按稳定 ID 添加演示题和初始评分，保留已有记录。',
  input: z.object({ cards: z.array(row).min(1).max(5) }),
}, async (ctx, { cards }) => {
  for (const { id, ...card } of cards) {
    if (!(await ctx.db.get('cards', id))) await ctx.db.put('cards', id, card);
  }
});

export const gradeCard = note.mutation({
  description: '记录一次评分并计算下次复习时间；旧版本评分请求会被拒绝。',
  input: z.object({ id: z.string(), version: z.number().int().nonnegative(), grade: gradeSchema }),
  output: z.object({ due: z.number(), interval: z.number() }),
}, async (ctx, { id, version, grade }) => {
  const card = await ctx.db.get('cards', id);
  if (!card || card.version !== version) throw new Error('闪卡已更新，请刷新后重新评分。');
  const next = nextReview(card.interval, grade, Date.now());
  await ctx.db.patch('cards', id, {
    ...next, version: version + 1, lastGrade: grade,
    missed: grade === 'Again' || (grade === 'Hard' && card.missed),
  });
  return next;
});
