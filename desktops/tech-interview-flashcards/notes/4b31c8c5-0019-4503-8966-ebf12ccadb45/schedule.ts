export const grades = ['Again', 'Hard', 'Good', 'Easy'] as const;
export type Grade = typeof grades[number];
const day = 86_400_000;

export function nextReview(previousDays: number, grade: Grade, now: number) {
  const base = Math.max(1, previousDays);
  const intervals = { Again: 0, Hard: Math.ceil(base * 1.2), Good: Math.ceil(base * 2.5), Easy: base * 4 };
  const interval = Math.min(365, intervals[grade]);
  return { interval, due: now + (grade === 'Again' ? 600_000 : interval * day) };
}
