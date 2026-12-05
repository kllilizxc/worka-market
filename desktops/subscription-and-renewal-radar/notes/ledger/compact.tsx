import { QueryState, useNote } from '@realiz3r/worka-react';
import { CompactSummary, ledgerName, Surface, useToday } from './shared';

export default function Compact() {
  const today = useToday();
  const { useQuery } = useNote<typeof import('./actions')>();
  const query = useQuery('read', { today });
  return <Surface name={ledgerName}><QueryState query={query}>
    {data => <CompactSummary data={data} kind="ledger" />}
  </QueryState></Surface>;
}
