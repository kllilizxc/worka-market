export function dayAt(at: number) {
  return new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit'}).format(at);
}
export function clockAt(at: number) {
  return new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).format(at);
}
export function dayStart(day: string) { return Date.parse(day + 'T00:00:00+08:00'); }
export const dayMs = 86400000;
export function weekDays(now: number, offset: number) {
  const start = dayStart(dayAt(now));
  const monday = start - ((new Date(start + 28800000).getUTCDay() + 6) % 7 + offset * 7) * dayMs;
  return Array.from({length:7}, (_, i) => dayAt(monday + i * dayMs));
}
export const category = { core: '核心推进', admin: '琐事消耗' };
export const minutes = (seconds: number) => Math.round(seconds / 6) / 10;
export const duration = (seconds: number) => seconds > 0 && seconds < 60 ? seconds + ' 秒' : minutes(seconds) + ' 分钟';
