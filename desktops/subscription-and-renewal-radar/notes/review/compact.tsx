import { CompactSummary, muted, reviewName, Surface } from './shared';
import { useLedger } from './remote';

export default function Compact() {
  const { data, error, linked } = useLedger();
  return <Surface name={reviewName}>{error
    ? <p className={muted}>读取账本失败，展开后可刷新。</p>
    : data && (linked || data.rows.length)
      ? <CompactSummary data={data} kind="review" />
      : <p className={muted}>{linked ? '正在读取订阅账本…' : '请连接订阅总览。'}</p>}
  </Surface>;
}
