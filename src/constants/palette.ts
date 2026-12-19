export const colors = {
  paper: '#F3EFE6', white: '#FFFDFA', ink: '#161616', mist: '#B3C6CD',
  harbor: '#688593', cognac: '#80582F', mahogany: '#342019',
  line: '#B9B1A4', muted: '#6C655B',
};
export const sectionColors = [colors.harbor, colors.cognac, colors.mist, colors.mahogany];
export const colorNames = ['Harbor', 'Cognac', 'Mistelle', 'Mahogany'];
export const mono = 'monospace';
export function mixColor(a: string, b: string, amount: number) {
  const t = Math.max(0, Math.min(1, amount));
  const n = (i: number) => Math.round(parseInt(a.slice(i, i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0');
  return '#' + n(1) + n(3) + n(5);
}
