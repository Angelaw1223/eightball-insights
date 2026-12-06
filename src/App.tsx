import { useEffect, useRef, useState } from 'react';
import { Menu, X, Info } from 'lucide-react';
import { Ball, EmptyState } from './components/UI';
import Home from './pages/Home';
import { Directory, Profile } from './pages/Players';
import Compare from './pages/Compare';
import Tournaments from './pages/Tournaments';
import About from './pages/About';
import { matches, players, tournaments } from './data';
import { validateMatch } from './lib/analytics';
import type { DataType } from './types';
const datasetErrors = matches.flatMap(m=>validateMatch(m).map(error=>`${m.id}: ${error}`));
if (new Set(matches.map(m=>m.id)).size !== matches.length) datasetErrors.push('Duplicate match ID');
if (matches.some(m=>!tournaments.some(t=>t.id===m.tournamentId && t.dataType===m.dataType))) datasetErrors.push('Unknown or mismatched tournament');
const nav=[{path:'/',label:'Overview'},{path:'/players',label:'Players'},{path:'/compare',label:'Compare'},{path:'/tournaments',label:'Tournaments'}];
function initialMode(): DataType { try { return localStorage.getItem('eightball-data-mode')==='demo'?'demo':'verified'; } catch { return 'verified'; } }
function route() { return window.location.hash.slice(1) || '/'; }
export default function App() {
 const [path,setPath]=useState(route),[mode,setMode]=useState<DataType>(initialMode),[open,setOpen]=useState(false);
 const main=useRef<HTMLElement>(null);
 useEffect(()=>{ const onHash=()=>{setPath(route());setOpen(false);}; window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash); },[]);
 useEffect(()=>{main.current?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});},[path]);
 useEffect(()=>{try {localStorage.setItem('eightball-data-mode',mode);}catch{/* Browser storage is optional. */}},[mode]);
 useEffect(()=>{const name=path.startsWith('/players/')?players.find(p=>p.id===path.split('/')[2])?.name:nav.find(n=>n.path===path)?.label;document.title=`${name ?? 'About'} | EightBall Insights`;},[path]);
 const records=matches.filter(m=>m.dataType===mode), profile=players.find(p=>p.id===path.split('/')[2]);
 let content;
 if(datasetErrors.length) content=<EmptyState>The local dataset could not be validated. Check the data records before continuing.</EmptyState>;
 else if(path==='/') content=<Home mode={mode} records={records}/>;
 else if(path==='/players') content=<Directory mode={mode} records={records}/>;
 else if(path.startsWith('/players/')&&profile) content=<Profile player={profile} mode={mode} records={records}/>;
 else if(path==='/compare') content=<Compare mode={mode} records={records}/>;
 else if(path==='/tournaments') content=<Tournaments key={mode} mode={mode} records={records}/>;
 else if(path==='/about') content=<About/>;
 else content=<EmptyState>This page was not found. <a href="#/">Return to the overview</a>.</EmptyState>;
 return <><a className="skip-link" href="#main" onClick={e=>{e.preventDefault();main.current?.focus();main.current?.scrollIntoView();}}>Skip to content</a><header className="site-header"><div className="nav-inner"><a className="brand" href="#/" aria-label="EightBall Insights home"><Ball/><span>EightBall<span className="brand-light"> Insights</span></span></a><button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="primary-nav" className={open?'open':''} aria-label="Main navigation">{nav.map(n=><a key={n.path} href={`#${n.path}`} aria-current={(n.path==='/'?path==='/':path.startsWith(n.path))?'page':undefined}>{n.label}</a>)}</nav><label className="mode-control"><span>Dataset</span><select aria-label="Select dataset" value={mode} onChange={e=>setMode(e.target.value as DataType)}><option value="verified">Verified Data</option><option value="demo">Demo Data</option></select></label></div></header><div className={`data-banner ${mode}`} role="status"><div><Info size={16}/><span>{mode==='demo'?<><strong>Demo Data.</strong> All displayed match results are illustrative and did not occur.</>:<><strong>Verified Data.</strong> A small sample of two sourced eight-ball finals, not career statistics.</>}</span><a href="#/about">About the data</a></div></div><main id="main" tabIndex={-1} ref={main} className="container" key={path}>{content}</main><footer className="site-footer"><div><a className="brand" href="#/"><Ball/><span>EightBall Insights</span></a><p>Every rack tells a story.</p></div><div className="footer-meta"><p>Angela Wan · Lucinda Shi · Cynthia Wang</p><p>Northwestern University · Sports, Technology, and Learning</p><a href="#/about">About, sources & accessibility</a></div></footer></>;
}
