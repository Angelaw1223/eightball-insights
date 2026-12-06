export type DataType = 'verified' | 'demo';
export interface Player { id: string; name: string; shortName: string; nationality: string; code: string; initials: string; bio: string; sourceUrl: string; imageUrl: null; }
export interface Tournament { id: string; name: string; year: number; location: string; sourceUrl: string | null; dataType: DataType; placements: Record<string, string>; }
export interface Match { id: string; date: string | null; tournamentId: string; player1Id: string; player2Id: string; score1: number | null; score2: number | null; winnerId: string; discipline: '8-ball'; sourceUrl: string | null; dataType: DataType; round: string; }
