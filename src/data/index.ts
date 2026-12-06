import type { Player, Tournament, Match } from '../types';
export const championsSource = 'https://wpapool.com/world-champions/';
export const players: Player[] = [
  { id: 'reyes', name: 'Efren Reyes', shortName: 'Reyes', nationality: 'Philippines', code: 'PHI', initials: 'ER', bio: 'Representing the Philippines, Reyes won the WPA men’s world eight-ball title in 2004.', sourceUrl: championsSource, imageUrl: null },
  { id: 'sanchez', name: 'Francisco Sánchez Ruiz', shortName: 'Sánchez Ruiz', nationality: 'Spain', code: 'ESP', initials: 'FS', bio: 'Spain’s Sánchez Ruiz claimed the WPA men’s world eight-ball championship in 2022.', sourceUrl: championsSource, imageUrl: null },
  { id: 'van-boening', name: 'Shane Van Boening', shortName: 'Van Boening', nationality: 'United States', code: 'USA', initials: 'SV', bio: 'Representing the United States, Van Boening became the WPA men’s world eight-ball champion in 2023.', sourceUrl: championsSource, imageUrl: null },
  { id: 'filler', name: 'Joshua Filler', shortName: 'Filler', nationality: 'Germany', code: 'GER', initials: 'JF', bio: 'Germany’s Filler won the 2024 WPA men’s world eight-ball title in Hamilton, New Zealand.', sourceUrl: championsSource, imageUrl: null },
  { id: 'ouschan', name: 'Albin Ouschan', shortName: 'Ouschan', nationality: 'Austria', code: 'AUT', initials: 'AO', bio: 'Austria’s Ouschan is listed by the WPA as the 2025 men’s world eight-ball champion.', sourceUrl: championsSource, imageUrl: null },
];
const source23 = 'https://wpapool.com/van-boening-and-centeno-shine-as-new-world-champions/';
const source24 = 'https://wpapool.com/filler-amit-triumph-as-world-8-ball-and-world-9-ball-champions/';
export const tournaments: Tournament[] = [
  { id: 'world23', name: 'WPA World 8-Ball Championship', year: 2023, location: 'Klagenfurt, Austria', sourceUrl: source23, dataType: 'verified', placements: { 'van-boening': 'Champion' } },
  { id: 'world24', name: 'Yalin WPA World 8-Ball Championship', year: 2024, location: 'Hamilton, New Zealand', sourceUrl: source24, dataType: 'verified', placements: { filler: 'Champion' } },
  { id: 'demo24', name: 'Demo Invitational', year: 2024, location: 'Illustrative event • no real venue', sourceUrl: null, dataType: 'demo', placements: {} },
  { id: 'demo25', name: 'Demo Masters', year: 2025, location: 'Illustrative event • no real venue', sourceUrl: null, dataType: 'demo', placements: {} },
  { id: 'demo26', name: 'Demo Open', year: 2026, location: 'Illustrative event • no real venue', sourceUrl: null, dataType: 'demo', placements: {} },
];
// A deliberately small, manually checked sample. These are finals, not complete event histories.
const verified: Match[] = [
  { id: 'v23-final', date: '2023-10-22', tournamentId: 'world23', player1Id: 'van-boening', player2Id: 'pehlivanovic', score1: 10, score2: 7, winnerId: 'van-boening', discipline: '8-ball', sourceUrl: source23, dataType: 'verified', round: 'Final' },
  { id: 'v24-final', date: '2024-09-08', tournamentId: 'world24', player1Id: 'filler', player2Id: 'hsu', score1: 10, score2: 8, winnerId: 'filler', discipline: '8-ball', sourceUrl: source24, dataType: 'verified', round: 'Final' },
];
export const opponentNames: Record<string, string> = { pehlivanovic: 'Sanjin Pehlivanović', hsu: 'Jui-An Hsu' };
// Synthetic round-robin examples. No illustrative result is a claim about a real match.
const scores = [[10,7],[6,10],[10,8],[5,10],[10,9],[8,10],[10,4],[7,10],[10,6],[9,10],[8,10],[10,6],[7,10],[10,5],[9,10],[10,8],[6,10],[10,7],[8,10],[10,9],[10,5],[10,8],[7,10],[10,9],[6,10],[10,7],[10,8],[9,10],[10,6],[5,10]];
let n = 0;
const demo: Match[] = ['demo24', 'demo25', 'demo26'].flatMap((tournamentId, event) => players.flatMap((p, i) => players.slice(i + 1).map(q => {
  const [score1, score2] = scores[n];
  const record: Match = { id: `d${n}`, date: `${2024 + event}-06-${String(10 + n % 10).padStart(2, '0')}`, tournamentId, player1Id: p.id, player2Id: q.id, score1, score2, winnerId: score1 > score2 ? p.id : q.id, discipline: '8-ball', sourceUrl: null, dataType: 'demo', round: 'Illustrative round robin' };
  n++; return record;
})));
export const matches: Match[] = [...verified, ...demo];
export const playerName = (id: string) => players.find(p => p.id === id)?.name ?? opponentNames[id] ?? id;
export const tournamentById = (id: string) => tournaments.find(t => t.id === id)!;
