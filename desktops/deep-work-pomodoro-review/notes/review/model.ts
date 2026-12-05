import { defineNote, z } from '@realiz3r/worka-runtime';
export const goal = z.string().trim().min(1).max(180);
export const kind = z.enum(['core','admin']);
export const link = z.string().trim().max(1000).refine(value => {
  if (!value) return true;
  try { return ['http:', 'https:'].includes(new URL(value).protocol); }
  catch { return false; }
}, '请输入 http 或 https 链接');
export const reason = z.enum(['会议','消息','卡壳']);
export const interruption = z.object({ reason, at: z.number() });
export const block = z.object({
  goal, kind, link, day: z.string(), start: z.number(), end: z.number(),
  seconds: z.number().int().nonnegative(),
  interruptions: z.array(interruption),
  demo: z.boolean().optional(),
});
export const row = block.extend({ id: z.string() });
export const note = defineNote({
  collections:{blocks:{schema:block,indexes:[['day']]}},
});
