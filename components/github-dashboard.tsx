"use client";
import {useEffect,useMemo,useState} from "react";
import {GitCommit,GitFork,Github,Star} from "lucide-react";
type Repo={name:string;html_url:string;description:string|null;language:string|null;stargazers_count:number;forks_count:number;pushed_at:string};
type Day={date:string;contributionCount:number;color:string};
type Data={repos:Repo[];totals:{repositories:number;stars:number;forks:number;contributions:number};contributionDays:Day[]};
export function GitHubDashboard(){
 const [data,setData]=useState<Data|null>(null); const [error,setError]=useState("");
 useEffect(()=>{fetch("/api/github").then(async r=>{if(!r.ok)throw new Error("GitHub data is temporarily unavailable.");return r.json()}).then(setData).catch((e:Error)=>setError(e.message))},[]);
 const recent=useMemo(()=>data?.repos.slice().sort((a,b)=>new Date(b.pushed_at).getTime()-new Date(a.pushed_at).getTime()).slice(0,4)??[],[data]);
 if(error)return <p className="muted">{error}</p>;
 if(!data)return <div className="dashboard-skeleton">Loading live GitHub data…</div>;
 return <>
  <div className="metric-grid">
   <Metric icon={<Github/>} value={data.totals.repositories} label="Public repositories"/>
   <Metric icon={<Star/>} value={data.totals.stars} label="Repository stars"/>
   <Metric icon={<GitFork/>} value={data.totals.forks} label="Repository forks"/>
   <Metric icon={<GitCommit/>} value={data.totals.contributions} label="Contributions this year"/>
  </div>
  {data.contributionDays.length>0&&<div className="contribution-card">
   <div className="card-heading"><div><span className="eyebrow">AUTOMATED</span><h3>Contribution pulse</h3></div><span className="muted small">Synced from GitHub</span></div>
   <div className="contribution-grid">{data.contributionDays.map(d=><span key={d.date} title={`${d.date}: ${d.contributionCount}`} style={{backgroundColor:d.color||"var(--grid-empty)"}}/>)}</div>
  </div>}
  <div className="recent-grid">{recent.map(r=><a className="repo-row" href={r.html_url} target="_blank" key={r.name}>
   <div><strong>{r.name}</strong><p>{r.description??"GitHub repository"}</p></div>
   <div className="repo-meta"><span>{r.language??"Code"}</span><span>★ {r.stargazers_count}</span></div>
  </a>)}</div>
 </>;
}
function Metric({icon,value,label}:{icon:React.ReactNode;value:number;label:string}){
 return <div className="metric"><div className="metric-icon">{icon}</div><strong>{value.toLocaleString()}</strong><span>{label}</span></div>;
}
