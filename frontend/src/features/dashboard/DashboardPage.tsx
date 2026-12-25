import { Activity, Bot, CheckCircle2, Users } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { PageHeader } from "../../components/ui/PageHeader";
import { ActivityFeed } from "./components/ActivityFeed";
import { ExecutionStatusChart } from "./components/ExecutionStatusChart";
import { ExecutionTable } from "./components/ExecutionTable";
import { MetricCard } from "./components/MetricCard";
import { PopularAgents } from "./components/PopularAgents";
import { demoActivity, demoExecutions, demoMetrics, demoPopularAgents } from "./dashboard.data";

export function DashboardPage() {
  const metrics = demoMetrics;
  return (
    <div className="dashboard-page">
      <PageHeader
        eyebrow="OVERVIEW"
        title="Dashboard"
        description="Monitor your agent ecosystem, execution health, and platform activity."
        actions={<Badge tone="warning"><span className="demo-indicator" />Demo data</Badge>}
      />
      <div className="dashboard-welcome">
        <div><span className="welcome-kicker">PLATFORM HEALTH</span><h2>Your agent ecosystem at a glance</h2><p>Key operational indicators across your organization.</p></div>
        <div className="welcome-date">Last updated just now <span>·</span> Sample environment</div>
      </div>
      <section className="metrics-grid" aria-label="Platform metrics">
        <MetricCard label="Published agents" value={String(metrics.publishedAgents)} helper="Available in the catalog" icon={Bot} tone="blue" />
        <MetricCard label="Total executions" value={metrics.totalExecutions.toLocaleString()} helper="Across all environments" trend={metrics.executionsTrend} icon={Activity} tone="violet" />
        <MetricCard label="Success rate" value={`${metrics.successRate}%`} helper="Completed successfully" trend={metrics.successRateTrend} icon={CheckCircle2} tone="green" />
        <MetricCard label="Active teams" value={String(metrics.activeTeams)} helper="With platform access" icon={Users} tone="amber" />
      </section>
      <section className="dashboard-grid dashboard-grid--overview">
        <ExecutionStatusChart />
        <PopularAgents agents={demoPopularAgents} />
      </section>
      <section className="dashboard-grid dashboard-grid--activity">
        <ExecutionTable executions={demoExecutions} />
        <ActivityFeed items={demoActivity} />
      </section>
      <p className="dashboard-disclaimer">All figures, agents, teams, and events on this page are illustrative demo content. They are not retrieved from a live backend.</p>
    </div>
  );
}
