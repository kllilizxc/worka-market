import {defineNote, z, binding} from '@realiz3r/worka-runtime';
import {options} from './options';
export const sentiment =z.enum(options);
export const feedback=z.object({
  channel:z.string().trim().min(1).max(24), quote:z.string().trim().min(1).max(500),
  sentiment,topic:z.string().trim().min(1).max(40),high:z.boolean()
});
export const row=feedback.extend({id:z.string()});
export const delivery=z.object({status:z.enum(['pending','sent','unconfirmed']),todoId:z.string().optional()});
export const note=defineNote({ update:{dataVersion:'1'},
  bindings:{todo:binding.note({optional:true,description:'接收高优痛点的同桌面待办便笺。'})},
  collections:{feedback:{schema:feedback},deliveries:{schema:delivery,scope:'cache'}}
});
export const topicKey=(topic:string)=>topic.normalize('NFKC').replace(/\s+/g,' ').toLowerCase();
