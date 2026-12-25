import { Activity, Bot, Boxes, LayoutDashboard, ShieldCheck, Users } from "lucide-react";

const nav = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Agent Catalog", icon: Bot },
  { label: "Executions", icon: Activity },
  { label: "Teams", icon: Users },
  { label: "Governance", icon: ShieldCheck },
];

const modules = [
  { title: "Agent Catalog", description: "Discover approved agents for your team.", icon: Bot },
  { title: "Execution Monitor", description: "Inspect execution status and results.", icon: Activity },
  { title: "Teams & Access", description: "Manage team membership and access.", icon: Users },
  { title: "Governance", description: "Understand platform policies and controls.", icon: ShieldCheck },
];

export default function App() {
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Boxes size={21}/></div><div><b>Agent Platform</b><small>ENTERPRISE WORKSPACE</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(({label, icon: Icon, active}) => <a href="#" key={label} className={active ? "nav-item active" : "nav-item"}><Icon size={18}/><span>{label}</span></a>)}</nav>
      <div className="side-status"><i/>Local development</div>
    </aside>
    <main className="main">
      <header className="topbar"><span>Workspace <em>/</em> Overview</span><div className="profile"><i>EA</i>Platform Admin</div></header>
      <section className="content">
        <div className="heading"><div><label>PLATFORM OVERVIEW</label><h1>Welcome to your Agent Platform</h1><p>Your governed workspace for discovering and operating enterprise AI agents.</p></div><span className="env"><i/> DEVELOPMENT</span></div>
        <div className="notice"><div className="notice-icon"><Boxes size={20}/></div><div><b>Foundation initialized</b><p>This is the initial portal shell. Feature screens and live API integrations will be added in subsequent steps.</p></div></div>
        <div className="section-heading"><h2>Workspace snapshot</h2><span>Demo placeholders</span></div>
        <div className="metrics">{[["Registered agents","Agent registry not connected"],["Executions today","Execution service not connected"],["Active teams","Team API not connected"],["Policy status","Governance not connected"]].map(([name, detail])=><article className="metric" key={name}><span>{name}</span><strong>—</strong><small>{detail}</small></article>)}</div>
        <div className="section-heading"><h2>Platform modules</h2><span>Planned for MVP 1</span></div>
        <div className="modules">{modules.map(({title,description,icon:Icon})=><article className="module" key={title}><div className="module-icon"><Icon size={19}/></div><div><b>{title}</b><p>{description}</p></div><span>Planned</span></article>)}</div>
      </section>
    </main>
  </div>;
}
