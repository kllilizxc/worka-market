import { defineNote, z } from '@realiz3r/worka-runtime';

export const modules = ['并发', '存储', '网络', '动态规划'] as const;
import { grades } from './schedule';
export const gradeSchema = z.enum(grades);
export const cardSchema = z.object({
  module: z.enum(modules), title: z.string().min(1).max(100),
  prompt: z.string().min(1).max(1200), hint: z.string().min(1).max(1200),
  answer: z.array(z.string().min(1).max(1600)).min(1).max(12),
  version: z.number().int().nonnegative(), interval: z.number().int().nonnegative().max(365),
  due: z.number().int().nonnegative(), lastGrade: gradeSchema.nullable(),
  missed: z.boolean(),
});
export const note = defineNote({ collections: { cards: { schema: cardSchema } } });
