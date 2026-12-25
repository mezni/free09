import { Activity, Bot, ShieldCheck, Users, ArrowUpRight, Boxes } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";

const stats = [
  { label: "Registered agents", value: "—", detail: "Registry integration pending", icon: Bot },
  { label: "Executions today", value: "—", detail: "Execution service pending", icon: Activity },
  { label: "Active teams", value: "—", detail: "Team API pending", icon: Users },
  { label: "Governance status", value: "—", detail: "Policy service pending", icon: ShieldCheck },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM OVERVIEW"
        title="Welcome to your Agent Platform"
        description="Your governed workspace for discovering and operating enterprise AI agents."
        actions={<Badge tone="success">Development environment</Badge>}
      />
      <Card className="welcome-panel">
        <div className="welcome-panel__icon"><Boxes size={21} /></div>
        <div>
          <strong>Platform foundation is ready</strong>
          <p>The application shell and design system are in place. Live business data will appear as platform APIs are implemented.</p>
        </div>
        <Badge tone="info">Foundation</Badge>
      </Card>

      <div className="section-heading">
        <div><h2>Workspace snapshot</h2><p>Platform metrics and service readiness</p></div>
        <span className="muted-label">LIVE DATA — NOT CONNECTED</span>
      </div>
      <div className="stats-grid">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>

      <div className="section-heading section-heading--spaced">
        <div><h2>Platform capabilities</h2><p>Core modules planned for the MVP roadmap</p></div>
        <button className="text-button" type="button">View roadmap <ArrowUpRight size={15} /></button>
      </div>
      <div className="capability-grid">
        {[
          ["Agent discovery", "Browse approved agents and understand their capabilities.", Bot, "MVP 1"],
          ["Execution visibility", "Inspect execution history, status and outcomes.", Activity, "MVP 2"],
          ["Team access", "Organize teams and govern resource permissions.", Users, "MVP 1"],
          ["Policy governance", "Apply standards and authorization controls.", ShieldCheck, "MVP 3"],
        ].map(([title, description, Icon, phase]) => {
          const CapabilityIcon = Icon as typeof Bot;
          return <Card className="capability-card" key={title as string}>
            <div className="capability-card__icon"><CapabilityIcon size={19} /></div>
            <div className="capability-card__body"><strong>{title as string}</strong><p>{description as string}</p></div>
            <Badge>{phase as string}</Badge>
          </Card>;
        })}
      </div>
    </>
  );
}
