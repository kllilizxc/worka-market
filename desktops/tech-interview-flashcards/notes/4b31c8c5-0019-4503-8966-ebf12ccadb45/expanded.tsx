import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Lightbulb, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QueryState, useMutation, useNote, usePageState } from '@realiz3r/worka-react';
import { useClock } from './clock';
import { grades, nextReview, type Grade } from './schedule';

const date = new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const gradeLabels = ['忘了', '吃力', '记得', '轻松'];

export default function Expanded() {
  const { useQuery, mutations } = useNote<typeof import('./actions')>();
  const route = usePageState('cards');
  const query = useQuery('deck');
  const grade = useMutation(mutations.gradeCard, { query });
  const now = useClock();
  const [feedback, setFeedback] = useState('');
  const [rated, setRated] = useState('');
  return <main className="min-h-full bg-background px-4 pb-8 pt-9 text-foreground sm:px-8">
    <div className="mx-auto max-w-2xl space-y-5">
      <header className="space-y-2">
        {route.recordId && <Button variant="ghost" className="h-10 -ml-3" onClick={() => route.open()}><ArrowLeft size={16} />返回今日队列</Button>}
        <h1 className="text-2xl font-semibold tracking-tight">今日待复习闪卡</h1>
      </header>
      <p className="text-sm text-muted-foreground" role="status">{feedback}</p>
      {grade.error && <p role="alert" className="text-sm text-destructive">{grade.error.message}</p>}
      <QueryState query={query}>{cards => {
        const due = cards.filter(card => card.due <= now);
        const active = route.recordId ? cards.find(card => card.id === route.recordId && rated !== card.id + ':' + card.version) : due[0];
        return <>
          <p className="text-sm text-muted-foreground">{route.recordId ? '单题重练' : `待复习 ${due.length} 张 · 题库 ${cards.length} 张`}</p>
          {active ? <Flashcard key={active.id + ':' + active.version} card={active} now={now}
            busy={grade.status === 'pending' || grade.status === 'unknown'}
            onGrade={async value => {
              const result = await grade.mutate({ id: active.id, version: active.version, grade: value });
              if (result) {
                setFeedback(`${active.title} · ${value} · 下次 ${date.format(result.due)}`);
                if (route.recordId) setRated(active.id + ':' + (active.version + 1));
              }
            }} /> : <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-lg font-semibold">{route.recordId ? (rated ? '重练已记录' : '这张闪卡不可用') : (cards.length ? '本轮已完成' : '题库目前为空')}</h2>
              {!route.recordId && cards.length > 0 && <p className="mt-2 text-sm text-muted-foreground">下一张到期于 {date.format(cards[0].due)}</p>}
            </section>}
        </>;
      }}</QueryState>
    </div>
  </main>;
}

type Card = { module: string; title: string; prompt: string; hint: string; answer: string[]; interval: number };
function Flashcard({ card, now, busy, onGrade }: { card: Card; now: number; busy: boolean; onGrade: (value: Grade) => Promise<void> }) {
  const [back, setBack] = useState(false);
  const [hint, setHint] = useState(false);
  const lock = useRef(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => { section.current?.focus({ preventScroll: true }); }, []);

  async function rate(value: Grade) {
    if (busy || lock.current) return;
    lock.current = true;
    try { await onGrade(value); } finally { lock.current = false; }
  }
  return <section tabIndex={-1} ref={section} aria-label="复习闪卡"
    className="space-y-4 rounded-xl border border-border bg-card p-4 text-card-foreground outline-none sm:p-6"
    onKeyDown={event => {
      if (event.repeat || event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      const key = event.key.toLowerCase();
      const interactive = event.target instanceof Element && event.target.closest('button, a, input, textarea, select, [contenteditable]');
      if (key === 'f' || (key === ' ' && !interactive)) { event.preventDefault(); if (!busy) setBack(!back); }
      if (key === 'h' && !back) { event.preventDefault(); setHint(!hint); }
      const rating = grades[Number(key) - 1];
      if (back && rating) { event.preventDefault(); void rate(rating); }
    }}>
    <p className="text-sm font-medium text-primary">{card.module} · {back ? '完整解析' : '题面'}</p>
    <h2 className="text-xl font-semibold leading-snug">{card.title}</h2>
    {back ? <ol className="list-decimal space-y-2 pl-5 text-sm leading-7">{card.answer.map(paragraph => <li key={paragraph}>{paragraph}</li>)}</ol>
      : <p className="text-base leading-7">{card.prompt}</p>}
    {!back && hint && <aside className="rounded-lg bg-muted p-3 text-sm leading-6">{card.hint}</aside>}
    <div className="flex flex-wrap gap-2">
      <Button className="min-h-11" variant={back ? 'outline' : 'default'} disabled={busy} onClick={() => setBack(!back)}><RotateCw size={16} />{back ? '返回题面' : '翻面看解析'}</Button>
      {!back && <Button className="min-h-11" variant="outline" aria-expanded={hint} onClick={() => setHint(!hint)}><Lightbulb size={16} />{hint ? '收起提示' : '思路提示'}</Button>}
    </div>
    {back && <div className="grid grid-cols-2 gap-2 border-t border-border pt-4 sm:grid-cols-4">
      {grades.map((value, index) => <Button key={value} className="h-auto min-h-14 flex-col gap-0.5 py-2" variant={value === 'Good' ? 'default' : 'outline'} disabled={busy} onClick={() => void rate(value)}>
        <span>{value} · {gradeLabels[index]}</span><span className="text-xs">{date.format(nextReview(card.interval, value, now).due)}</span>
      </Button>)}
    </div>}
    <p className="text-xs leading-5 text-muted-foreground">F / 空格翻面 · H 看提示{back ? ' · 1–4 评分' : ''}</p>
  </section>;
}
