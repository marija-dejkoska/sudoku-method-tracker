export type Frequency = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type History = Record<string, number>;
export const frequencies: Frequency[] = ['daily', 'weekly', 'monthly', 'yearly'];
export const frequencyLabel: Record<Frequency, string> = {daily:'day',weekly:'week',monthly:'month',yearly:'year'};
export function dateKey(date = new Date()): string {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}
export function periodStart(date: Date, frequency: Frequency) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  if (frequency === 'weekly') start.setDate(start.getDate() - (start.getDay()+6)%7);
  if (frequency === 'monthly') start.setDate(1);
  if (frequency === 'yearly') start.setMonth(0,1);
  return start;
}
export function periodCount(history: History, frequency: Frequency, date = new Date()) {
  const start = dateKey(periodStart(date,frequency)), end = dateKey(date);
  return Object.entries(history).reduce((sum,[key,count]) => key >= start && key <= end ? sum+count : sum,0);
}
export function coordinates(id: string) { return id.split('-').map(Number); }
export function isValidId(id: unknown): id is string { return typeof id === 'string' && /^[0-8]-[0-8]$/.test(id); }
export function sectionOf(id: string) {
  const [row,col] = coordinates(id);
  return Math.floor(row/3)*3+Math.floor(col/3);
}
export function sectionIds(section: number) {
  return Array.from({length:9},(_,i) => `${Math.floor(section/3)*3+Math.floor(i/3)}-${(section%3)*3+i%3}`);
}
export function isCenter(id: string) { return sectionIds(sectionOf(id))[4] === id; }
export function fallbackName(id: string) {
  const section=sectionOf(id);
  if (isCenter(id)) return `Goal ${section+1}`;
  const i=sectionIds(section).filter(x=>!isCenter(x)).indexOf(id);
  return `Activity ${i+1}`;
}
