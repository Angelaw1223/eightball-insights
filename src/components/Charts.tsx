import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useEffect, useState } from 'react';
import { EmptyState } from './UI';
export function useReducedMotion() { const [reduced, set] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches); useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const update = () => set(media.matches); media.addEventListener('change', update); return () => media.removeEventListener('change', update); }, []); return reduced; }
const tooltipStyle = { backgroundColor: '#10251f', border: '1px solid #567568', borderRadius: 8, color: '#f6f4ed' };
export function ComparisonChart({ data, names }: { data: { metric: string; a: number | null; b: number | null }[]; names: [string,string] }) {
 const reduced = useReducedMotion();
 if (data.every(d => d.a === null && d.b === null)) return <EmptyState>Not enough recorded scores for a percentage comparison.</EmptyState>;
 return <div className="chart" role="img" aria-label={`Percentage comparison of ${names[0]} and ${names[1]}. Exact values appear in the comparison table below.`}><ResponsiveContainer width="100%" height="100%"><BarChart accessibilityLayer data={data} layout="vertical" margin={{ top: 15, right: 18, bottom: 0, left: 0 }}><CartesianGrid stroke="#294139" horizontal={false}/><XAxis type="number" domain={[0,100]} unit="%" tick={{ fill:'#b4c4bb', fontSize:12 }}/><YAxis type="category" dataKey="metric" width={95} tick={{ fill:'#dce5de', fontSize:13 }} tickLine={false} axisLine={false}/><Tooltip contentStyle={tooltipStyle} formatter={v => `${Number(v).toFixed(1)}%`} cursor={{ fill:'#ffffff08' }}/><Legend/><Bar name={names[0]} dataKey="a" fill="#d8b66d" radius={[0,4,4,0]} isAnimationActive={!reduced}/><Bar name={names[1]} dataKey="b" fill="#6bc5ac" radius={[0,4,4,0]} isAnimationActive={!reduced}/></BarChart></ResponsiveContainer></div>;
}
export function TrendChart({ data }: { data: { name: string; winPct: number }[] }) {
 const reduced = useReducedMotion();
 if (data.length < 2) return <EmptyState>At least two recorded matches are needed for a trend. The result table shows the available sample.</EmptyState>;
 return <div className="chart" role="img" aria-label="Cumulative win percentage across recorded matches. Numeric values are available below."><ResponsiveContainer width="100%" height="100%"><LineChart accessibilityLayer data={data} margin={{top:15,right:15,bottom:0,left:0}}><CartesianGrid stroke="#294139" vertical={false}/><XAxis dataKey="name" tick={{fill:'#b4c4bb',fontSize:12}}/><YAxis domain={[0,100]} unit="%" tick={{fill:'#b4c4bb',fontSize:12}} width={50}/><Tooltip contentStyle={tooltipStyle} formatter={v => `${v}%`}/><Line type="linear" dataKey="winPct" name="Cumulative win percentage" stroke="#d8b66d" strokeWidth={3} dot={{ r:5, fill:'#d8b66d' }} isAnimationActive={!reduced}/></LineChart></ResponsiveContainer></div>;
}
export function ResultsChart({ wins, losses }: { wins: number; losses: number }) {
 const reduced = useReducedMotion();
 if (!wins && !losses) return <EmptyState>No recorded results to chart.</EmptyState>;
 return <div className="donut-wrap"><div className="donut" role="img" aria-label={`${wins} wins and ${losses} losses`}><ResponsiveContainer width="100%" height="100%"><PieChart accessibilityLayer><Pie data={[{name:'Wins',value:wins},{name:'Losses',value:losses}]} dataKey="value" innerRadius={65} outerRadius={87} paddingAngle={wins && losses ? 4 : 0} stroke="none" isAnimationActive={!reduced}><Cell fill="#6bc5ac"/><Cell fill="#d8b66d"/></Pie><Tooltip contentStyle={tooltipStyle}/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{wins + losses}</strong><span>matches</span></div></div><div className="chart-key"><span>W · Wins <strong>{wins}</strong></span><span>L · Losses <strong>{losses}</strong></span></div></div>;
}
export function EventChart({ data }: { data: { name: string; wins: number; losses: number }[] }) {
 const reduced = useReducedMotion();
 if (!data.length) return <EmptyState>No results match these filters.</EmptyState>;
 return <div className="chart" role="img" aria-label="Recorded wins and losses for each player; the table below contains exact values."><ResponsiveContainer width="100%" height="100%"><BarChart accessibilityLayer data={data} margin={{top:15,right:10,bottom:0,left:-20}}><CartesianGrid stroke="#294139" vertical={false}/><XAxis dataKey="name" tick={{fill:'#b4c4bb',fontSize:12}}/><YAxis allowDecimals={false} tick={{fill:'#b4c4bb',fontSize:12}}/><Tooltip contentStyle={tooltipStyle} cursor={{fill:'#ffffff08'}}/><Legend/><Bar dataKey="wins" name="Wins" fill="#6bc5ac" radius={[4,4,0,0]} isAnimationActive={!reduced}/><Bar dataKey="losses" name="Losses" fill="#d8b66d" radius={[4,4,0,0]} isAnimationActive={!reduced}/></BarChart></ResponsiveContainer></div>;
}
