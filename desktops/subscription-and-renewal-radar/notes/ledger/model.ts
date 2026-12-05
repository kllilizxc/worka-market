import { defineNote, z } from '@realiz3r/worka-runtime';
import { defaults, rates, record } from './domain';

export const note = defineNote({
  state: { schema: z.object({ rates }), initial: { rates: defaults } },
  collections: { subscriptions: { schema: record } },
});
