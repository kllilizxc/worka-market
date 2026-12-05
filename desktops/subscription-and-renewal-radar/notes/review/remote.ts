import { useCallback, useEffect, useRef, useState } from 'react';
import { useNote } from '@realiz3r/worka-react';
import { type Snapshot } from './domain';
import { useToday } from './shared';

export function useLedger() {
  const today = useToday();
  const { actions, bindings, useQuery, host } = useNote<typeof import('./actions')>();
  const linked = bindings.values.ledger;
  const preview = useQuery('preview', { today }, { enabled: !linked });
  const [state, setState] = useState<{ data?: Snapshot; error?: Error; source: string }>();
  const inFlight = useRef<{ key: string; promise: Promise<Snapshot | undefined> } | undefined>(undefined);
  const readAction = useRef(actions.readLedger);
  readAction.current = actions.readLedger;
  const refresh = useCallback(() => {
    if (!linked) return Promise.resolve(undefined);
    const key = linked + today;
    if (inFlight.current?.key === key) return inFlight.current.promise;
    const promise = Promise.resolve().then(() => readAction.current({ today })).then(data => {
      if (inFlight.current?.promise === promise) setState({ data, source: linked });
      return data;
    }, (error: unknown) => {
      if (inFlight.current?.promise === promise) setState(previous => ({
        data: previous?.source === linked ? previous.data : undefined,
        error: error instanceof Error ? error : new Error(String(error)), source: linked,
      }));
      return undefined;
    }).finally(() => { if (inFlight.current?.promise === promise) inFlight.current = undefined; });
    inFlight.current = { key, promise };
    return promise;
  }, [linked, today]);
  useEffect(() => {
    if (!linked) return;
    void refresh();
    const timer = setInterval(() => void refresh(), 30000);
    return () => { clearInterval(timer); inFlight.current = undefined; };
  }, [linked, refresh]);
  const remote = state?.source === linked ? state : undefined;
  return { data: linked ? remote?.data : preview.data, error: linked ? remote?.error : preview.error, linked, refresh, change: actions.change, host };
}
