import { describe, it, expect } from 'vitest';
import { stats, headToHead, trend, validateMatch, tournamentPerformance } from './analytics';
import { matches, players, tournaments } from '../data';
import type { Match } from '../types';
const base: Match = { id:'t1',date:'2024-01-01',tournamentId:'event',player1Id:'a',player2Id:'b',score1:10,score2:5,winnerId:'a',discipline:'8-ball',sourceUrl:null,dataType:'demo',round:'Test' };
const sample: Match[] = [base,{...base,id:'t2',date:'2024-01-02',player1Id:'b',player2Id:'a',score1:10,score2:8,winnerId:'b'}];
describe('analytics correctness',()=>{
 it('calculates wins, losses, and rack totals from either player orientation',()=>{const s=stats('a',sample);expect(s).toMatchObject({matches:2,wins:1,losses:1,winPct:50,racksWon:18,racksPlayed:33,appearances:1});expect(s.rackPct).toBeCloseTo(54.54545);});
 it('returns null percentages for absent samples and unknown scores',()=>{expect(stats('missing',sample)).toMatchObject({matches:0,winPct:null,rackPct:null});expect(stats('a',[{...base,score1:null,score2:null}])).toMatchObject({winPct:100,rackPct:null,scoredMatches:0});});
 it('uses only scored matches for rack percentage while retaining match results',()=>{const s=stats('a',[...sample,{...base,id:'t3',score1:null,score2:null}]);expect(s.matches).toBe(3);expect(s.scoredMatches).toBe(2);expect(s.rackPct).toBeCloseTo(18/33*100);});
 it('counts only direct head to head meetings',()=>{const result=headToHead('a','b',[...sample,{...base,id:'other',player2Id:'c'}]);expect(result.matches).toHaveLength(2);expect(result.aWins).toBe(1);expect(result.bWins).toBe(1);expect(headToHead('a','a',sample).matches).toEqual([]);});
 it('orders cumulative percentages chronologically',()=>{expect(trend('a',[sample[1],sample[0]]).map(p=>p.winPct)).toEqual([100,50]);});
 it('summarizes each tournament independently',()=>{expect(tournamentPerformance('a',sample,[{id:'event',name:'Event',year:2024,location:'Demo',sourceUrl:null,dataType:'demo',placements:{}}])[0]).toMatchObject({matches:2,wins:1,winPct:50});});
 it('rejects invalid scores, same players, unsourced verified records, and incorrect winners',()=>{expect(validateMatch(base)).toEqual([]);expect(validateMatch({...base,score1:-1}).length).toBeGreaterThan(0);expect(validateMatch({...base,player2Id:'a'}).length).toBeGreaterThan(0);expect(validateMatch({...base,dataType:'verified'}).length).toBeGreaterThan(0);expect(validateMatch({...base,winnerId:'b'}).length).toBeGreaterThan(0);expect(validateMatch({...base,score1:null}).length).toBeGreaterThan(0);});
 it('validates every shipped record and keeps event types and sources consistent',()=>{expect(matches.flatMap(validateMatch)).toEqual([]);expect(new Set(matches.map(m=>m.id)).size).toBe(matches.length);for(const m of matches){expect(tournaments.find(t=>t.id===m.tournamentId)?.dataType).toBe(m.dataType);}expect(matches.filter(m=>m.dataType==='demo')).toHaveLength(30);for(const p of players)expect(stats(p.id,matches.filter(m=>m.dataType==='demo')).matches).toBe(12);});
});
