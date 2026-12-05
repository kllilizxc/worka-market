import {defineNote, z} from '@realiz3r/worka-runtime';
import {options} from './options';
export const group = z.enum(options);
export const item = z.object({group, title:z.string().trim().min(1).max(100), detail:z.string().trim().max(500), done:z.boolean()});
export const row = item.extend({id:z.string()});
export const note = defineNote({ update:{dataVersion:'1'},collections:{items:{schema:item}}});
