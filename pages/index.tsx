import { useState, useEffect, useCallback } from 'react';
import { T } from '../components/theme';
import { SEED_USERS, SEED_CLIENTS, SEED_SUBS, SEED_TARGETS } from '../components/seed';
import { pad, fmtTime, fmtCurrency, todayStr, dowName, nowISO, wdInMonth, wdElapsed } from '../components/utils';
import { Card, StatCard, Av, Badge, In, Sel, Ta, Btn, Bar, PH } from '../components/primitives';

// ...import or define any additional components as needed...

export default function App() {
  const [users]       = useState(SEED_USERS);
  const [clients, setClients]   = useState(SEED_CLIENTS);
  const [subs, setSubs]         = useState(SEED_SUBS);
  const [targets, setTargets]   = useState(SEED_TARGETS);
  const [sheets, setSheets]     = useState<any[]>([]);
  const [subHours, setSubHours] = useState<any[]>([]);
  const [costs, setCosts]       = useState<any[]>([]);
  const [me, setMe]             = useState(SEED_USERS[0]);
  const [page, setPage]         = useState("dashboard");
  const [timers, setTimers]     = useState<any>({});
  const [, setTick]             = useState(0);

  useEffect(()=>{const i=setInterval(()=>setTick(t=>t+1),1000);return()=>clearInterval(i);},[]);

  const isMaster = me.role==="master";

  const secsForDate  = useCallback((uid:string,date:string)=>sheets.filter(t=>t.userId===uid&&t.date===date).reduce((s,t)=>s+(t.seconds||0),0),[sheets]);
  const secsForMonth = useCallback((uid:string,y:number,m:number)=>sheets.filter(t=>{const d=new Date(t.date);return t.userId===uid&&d.getFullYear()===y&&d.getMonth()===m;}).reduce((s,t)=>s+(t.seconds||0),0),[sheets]);
  const entryWIP     = useCallback((entry:any)=>{const c=clients.find(c=>c.id===entry.clientId);return c&&c.billingType==="hourly"?(entry.seconds/3600)*c.hourlyRate:0;},[clients]);
  const effRate      = useCallback((cid:string,y:number,m:number)=>{const c=clients.find(c=>c.id===cid);if(!c||c.billingType!=="monthly")return null;const s=sheets.filter(t=>{const d=new Date(t.date);return t.clientId===cid&&d.getFullYear()===y&&d.getMonth()===m;}).reduce((a,t)=>a+t.seconds,0);return s>0?c.monthlyFee/(s/3600):null;},[sheets,clients]);

  const masterNav=[
    {id:"dashboard",label:"Dashboard",   icon:"🏠"},
    {id:"timesheet",label:"My Timesheet",icon:"⏰"},
    {id:"alltime",  label:"All Timesheets",icon:"👥"},
    {id:"wip",      label:"WIP & Billing",icon:"💼"},
    {id:"subs",     label:"Subcontractors",icon:"🤝"},
    {id:"clients",  label:"Clients",      icon:"💼"},
    {id:"targets",  label:"Hours Targets",icon:"🎯"},
    {id:"pnl",      label:"P&L",          icon:"📊"},
  ];
  const staffNav=[
    {id:"dashboard",label:"Dashboard",   icon:"🏠"},
    {id:"timesheet",label:"My Timesheet",icon:"⏰"},
  ];
  const nav = isMaster?masterNav:staffNav;

  const props = {users,clients,setClients,subs,setSubs,targets,setTargets,sheets,setSheets,subHours,setSubHours,costs,setCosts,me,timers,setTimers,secsForDate,secsForMonth,entryWIP,effRate};

  return (
    <div style={{display:"flex",minHeight:"100vh",background:T.pageBg,fontFamily:"Georgia,'Times New Roman',serif"}}>
      {/* Sidebar */}
      <div style={{width:220,background:T.sidebar,display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0,height:"100vh",overflowY:"auto"}}>
        <div style={{padding:"1.75rem 1.5rem 1rem"}}>
          <div style={{fontSize:22,fontWeight:700,color:"#fff",letterSpacing:"-0.02em"}}>Ledger</div>
          <div style={{fontSize:12,color:T.sidebarText,marginTop:3}}>{me.name} · {me.role==="master"?"Admin":"Staff"}</div>
        </div>
        <nav style={{padding:"0.5rem 0.75rem",flex:1}}>
          {nav.map(n=>{
            const active=page===n.id;
            return(
              <button key={n.id} onClick={()=>setPage(n.id)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"9px 12px",borderRadius:8,border:"none",cursor:"pointer",marginBottom:2,textAlign:"left",background:active?T.accent:"transparent",color:active?"#fff":T.sidebarText,fontSize:13,fontFamily:"inherit",fontWeight:active?600:400,transition:"background 0.15s"}}>
                <span style={{opacity:active?1:0.7}}>{n.icon}</span>{n.label}
              </button>
            );
          })}
        </nav>
        <div style={{padding:"1rem 0.75rem",borderTop:"1px solid rgba(255,255,255,0.07)"}}>
          <div style={{fontSize:11,color:T.sidebarText,marginBottom:6,paddingLeft:4}}>Switch user</div>
          <Sel value={me.id} onChange={e=>setMe(users.find(u=>u.id===e.target.value)!)} style={{width:"100%",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",color:"#fff",fontSize:12,padding:"6px 8px"}}>
            {users.map(u=><option key={u.id} value={u.id}>{u.name}{u.role==="master"?" ★":""}</option>)}
          </Sel>
          <button style={{display:"flex",alignItems:"center",gap:8,marginTop:12,background:"none",border:"none",color:T.sidebarText,fontSize:12,cursor:"pointer",padding:"6px 4px",width:"100%",fontFamily:"inherit"}}>
            Sign out
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1,padding:"2.5rem 2.5rem",overflowY:"auto",maxWidth:1100}}>
        {page==="dashboard" && <div>Dashboard goes here</div>}
        {page==="timesheet" && <div>Timesheet goes here</div>}
        {page==="alltime"   && isMaster && <div>All Timesheets go here</div>}
        {page==="wip"       && isMaster && <div>WIP & Billing go here</div>}
        {page==="subs"      && isMaster && <div>Subcontractors go here</div>}
        {page==="clients"   && isMaster && <div>Clients go here</div>}
        {page==="targets"   && isMaster && <div>Targets go here</div>}
        {page==="pnl"       && isMaster && <div>P&L goes here</div>}
      </div>
    </div>
  );
}
