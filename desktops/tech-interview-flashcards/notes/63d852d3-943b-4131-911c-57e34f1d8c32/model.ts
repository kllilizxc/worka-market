import { binding, defineNote } from '@realiz3r/worka-runtime';
export const note = defineNote({
  bindings: { deck: binding.note({ optional: true, description: '题库与复习日程的来源便笺' }) },
});
