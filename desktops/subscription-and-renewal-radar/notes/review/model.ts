import { binding, defineNote } from '@realiz3r/worka-runtime';
import { record } from './domain';

export const note = defineNote({
  bindings: { ledger: binding.note({ optional: true, description: '订阅服务总览与月度折算' }) },
  collections: { previewRows: { schema: record, scope: 'cache' } },
});
