export type ExecutionStatus = "succeeded" | "running" | "failed" | "queued";

export interface DashboardMetrics {
  publishedAgents: number;
  totalExecutions: number;
  successRate: number;
  activeTeams: number;
  executionsTrend: number;
  successRateTrend: number;
}

export interface RecentExecution {
  id: string;
  agentName: string;
  teamName: string;
  status: ExecutionStatus;
  startedAt: string;
  duration: string;
}

export interface PopularAgent {
  id: string;
  name: string;
  category: string;
  executions: number;
  successRate: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  occurredAt: string;
  kind: "published" | "execution" | "approval" | "policy";
}
