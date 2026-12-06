import type { Match, Tournament } from '../types';
export const pct = (value: number | null) => value === null ? 'Unavailable' : `${value.toFixed(1)}%`;
export function validateMatch(m: Match): string[] {
  const errors: string[] = [];
  if (!m.id || !m.player1Id || !m.player2Id || m.player1Id === m.player2Id) errors.push('Two distinct players required');
  if (m.winnerId !== m.player1Id && m.winnerId !== m.player2Id) errors.push('Winner must be a participant');
  if (m.discipline !== '8-ball') errors.push('Only eight-ball records allowed');
  if (m.dataType !== 'verified' && m.dataType !== 'demo') errors.push('Unknown data type');
  if (m.dataType === 'verified' && !m.sourceUrl?.startsWith('https://')) errors.push('Verified records require an HTTPS source');
  if (m.date !== null && (!/^\d{4}-\d{2}-\d{2}$/.test(m.date) || Number.isNaN(Date.parse(m.date)))) errors.push('Invalid date');
  for (const score of [m.score1, m.score2]) if (score !== null && (!Number.isInteger(score) || score < 0)) errors.push('Invalid rack score');
  if ((m.score1 === null) !== (m.score2 === null)) errors.push('Both rack scores must be present or absent');
  if (m.score1 !== null && m.score2 !== null && (m.score1 === m.score2 || (m.score1 > m.score2 ? m.player1Id : m.player2Id) !== m.winnerId)) errors.push('Score does not match winner');
  return errors;
}
export function playerMatches(id: string, records: Match[]) {
  return records.filter(m => m.player1Id === id || m.player2Id === id).sort((a,b) => (a.date ?? '').localeCompare(b.date ?? '') || a.id.localeCompare(b.id));
}
export function stats(id: string, records: Match[]) {
  const sample = playerMatches(id, records);
  const wins = sample.filter(m => m.winnerId === id).length;
  const scored = sample.filter(m => m.score1 !== null && m.score2 !== null);
  const racksWon = scored.reduce((s,m) => s + (m.player1Id === id ? m.score1! : m.score2!), 0);
  const racksPlayed = scored.reduce((s,m) => s + m.score1! + m.score2!, 0);
  return { matches: sample.length, wins, losses: sample.length - wins, winPct: sample.length ? wins / sample.length * 100 : null, rackPct: racksPlayed ? racksWon / racksPlayed * 100 : null, racksWon, racksPlayed, scoredMatches: scored.length, appearances: new Set(sample.map(m => m.tournamentId)).size };
}
export function headToHead(a: string, b: string, records: Match[]) {
  const sample = a === b ? [] : records.filter(m => (m.player1Id === a && m.player2Id === b) || (m.player1Id === b && m.player2Id === a));
  return { matches: sample, aWins: sample.filter(m => m.winnerId === a).length, bWins: sample.filter(m => m.winnerId === b).length };
}
export function tournamentPerformance(id: string, records: Match[], events: Tournament[]) {
  return events.map(t => ({ ...t, ...stats(id, records.filter(m => m.tournamentId === t.id)) })).filter(t => t.matches > 0);
}
export function trend(id: string, records: Match[]) {
  let wins = 0;
  return playerMatches(id, records).map((m,i) => { wins += m.winnerId === id ? 1 : 0; return { name: `Match ${i+1}`, date: m.date, winPct: Number((wins / (i+1) * 100).toFixed(1)), result: m.winnerId === id ? 'Win' : 'Loss' }; });
}
