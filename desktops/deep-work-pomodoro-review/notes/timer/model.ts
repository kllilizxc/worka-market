import { defineNote, fileRefSchema, z } from '@realiz3r/worka-runtime';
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
export const preset = z.union([z.literal(25),z.literal(50),z.literal(90)]);
export const setup = z.object({goal, kind, link, preset});
export const activeBlock = setup.extend({id:z.string(), start:z.number(), due:z.number(), interruptions:z.array(interruption)});
export const note = defineNote({
  config: { scope:'local', schema:z.object({desktopPackage:fileRefSchema.optional()}), defaults:{} },
  state: {scope:'cache', schema:z.object({active:activeBlock.nullable()}), initial:{active:null}},
  collections:{identities:{scope:'cache',schema:z.object({start:z.number()})},blocks:{schema:block,indexes:[['day']]}},
});
