import type { LaunchStatus, AgentStatus } from "@/lib/types";

const launchStatusConfig: Record<
  LaunchStatus,
  { label: string; className: string; dot: string }
> = {
  "mission-active": {
    label: "Active",
    className: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    dot: "bg-cyan-400",
  },
  "on-hold": {
    label: "On Hold",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    dot: "bg-amber-400",
  },
  "ready-for-liftoff": {
    label: "Ready to Launch",
    className: "bg-green-500/10 text-green-400 border-green-500/20",
    dot: "bg-green-400",
  },
  launched: {
    label: "Launched",
    className: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    dot: "bg-purple-400",
  },
};

const agentStatusConfig: Record<
  AgentStatus,
  { label: string; className: string; dot: string }
> = {
  standby: {
    label: "Standby",
    className: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    dot: "bg-gray-500",
  },
  active: {
    label: "Active",
    className: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    dot: "bg-cyan-400",
  },
  running: {
    label: "Running",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    dot: "bg-blue-400 animate-pulse",
  },
  complete: {
    label: "Complete",
    className: "bg-green-500/10 text-green-400 border-green-500/20",
    dot: "bg-green-400",
  },
};

interface LaunchStatusBadgeProps {
  status: LaunchStatus;
  size?: "sm" | "md";
}

export function LaunchStatusBadge({ status, size = "md" }: LaunchStatusBadgeProps) {
  const config = launchStatusConfig[status];
  const textSize = size === "sm" ? "text-xs" : "text-xs";
  const padding = size === "sm" ? "px-2 py-0.5" : "px-2.5 py-1";
  const dotSize = size === "sm" ? "w-1.5 h-1.5" : "w-1.5 h-1.5";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${textSize} ${padding} ${config.className}`}
    >
      <span className={`rounded-full ${dotSize} ${config.dot}`} />
      {config.label}
    </span>
  );
}

interface AgentStatusBadgeProps {
  status: AgentStatus;
}

export function AgentStatusBadge({ status }: AgentStatusBadgeProps) {
  const config = agentStatusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}
