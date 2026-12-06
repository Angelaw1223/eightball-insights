import type { ReactNode } from 'react';
import { Info, ExternalLink } from 'lucide-react';
import type { DataType, Player } from '../types';
import { players, playerName, tournamentById } from '../data';
import type { Match } from '../types';
export function Ball({ large = false }: { large?: boolean }) { return <span className={`eight-ball ${large ? 'large' : ''}`} aria-hidden="true"><span>8</span></span>; }
export function Badge({ mode }: { mode: DataType }) { return <span className={`badge ${mode}`}>{mode === 'demo' ? 'Demo Data' : 'Verified Data'}</span>; }
export function SourceLink({ href, children = 'View source' }: { href: string; children?: ReactNode }) { return <a className="source-link" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={14}/><span className="sr-only"> (opens in a new tab)</span></a>; }
export function EmptyState({ children }: { children: ReactNode }) { return <div className="empty"><Info size={21}/><p>{children}</p></div>; }
export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) { return <header className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{children}</p></header>; }
export function StatCard({ label, value, note }: { label: string; value: ReactNode; note: string }) { return <div className="stat-card"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>; }
export function Avatar({ player, small = false }: { player: Player; small?: boolean }) { return <span className={`avatar ${small ? 'small' : ''}`} aria-hidden="true">{player.initials}</span>; }
export function PlayerSelector({ label, value, excluded, onChange }: { label: string; value: string; excluded: string; onChange: (id: string) => void }) { return <label className="select-label">{label}<select value={value} onChange={e => onChange(e.target.value)}>{players.map(p => <option key={p.id} value={p.id} disabled={p.id === excluded}>{p.name}</option>)}</select></label>; }
export function MatchTable({ matches, perspective }: { matches: Match[]; perspective?: string }) {
 if (!matches.length) return <EmptyState>No recorded matches are available in this dataset. Switch data mode to explore illustrative results.</EmptyState>;
 return <div className="table-scroll"><table><caption className="sr-only">Recorded match results, dates, events, scores, and data sources</caption><thead><tr><th scope="col">Date</th><th scope="col">Match</th><th scope="col">Tournament</th><th scope="col">Score</th><th scope="col">Result / source</th></tr></thead><tbody>{[...matches].reverse().map(m => <tr key={m.id}><td className="nowrap">{m.date ?? 'Not recorded'}</td><td>{playerName(m.player1Id)}<span className="vs-text"> vs </span>{playerName(m.player2Id)}</td><td>{tournamentById(m.tournamentId).name}<small className="block">{m.round}</small></td><td className="score nowrap">{m.score1 ?? 'N/A'} : {m.score2 ?? 'N/A'}</td><td>{perspective && <span className={`result ${m.winnerId === perspective ? 'win' : ''}`}>{m.winnerId === perspective ? 'W · Win' : 'L · Loss'}</span>}{m.sourceUrl ? <SourceLink href={m.sourceUrl}/> : <Badge mode="demo"/>}</td></tr>)}</tbody></table></div>;
}
