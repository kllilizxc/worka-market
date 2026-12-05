import { Mastery } from './mastery';

export default function Expanded() {
  return <main className="min-h-full bg-background px-4 pb-8 pt-9 text-foreground sm:px-8">
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-semibold tracking-tight">薄弱知识点热力榜</h1>
      <Mastery />
    </div>
  </main>;
}
