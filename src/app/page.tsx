"use client";

import Link from "next/link";
import { useLaunches } from "@/lib/store";
import { LaunchCard } from "@/components/LaunchCard";
import { ActivityFeed } from "@/components/ActivityFeed";
import { STAGE_LABELS } from "@/lib/types";
import { mockAgents } from "@/lib/data";
import type { StageId } from "@/lib/types";

const stageAgentMap: Partial<Record<StageId, string>> = {
  intake: "agent-commander",
  research: "agent-scout",
  brand: "agent-brand-architect",
  copy: "agent-copy-chief",
  build: "agent-builder",
  seo: "agent-seo-engineer",
  qa: "agent-qa-inspector",
  launch: "agent-commander",
};

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string | number;
  sub?: string;
  accent?: "cyan" | "green" | "amber" | "purple";
}) {
  const accentMap = {
    cyan: "text-cyan-400",
    green: "text-green-400",
    amber: "text-amber-400",
    purple: "text-purple-400",
  };
  return (
    <div className="card-surface px-5 py-4">
      <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div
        className={`text-3xl font-bold tabular-nums ${
          accent ? accentMap[accent] : "text-white"
        }`}
      >
        {value}
      </div>
      {sub && <div className="text-xs text-gray-600 mt-1">{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const { launches, hydrated } = useLaunches();

  const activeLaunches = launches.filter((l) => l.status === "mission-active");
  const readyLaunches = launches.filter((l) => l.status === "ready-for-liftoff");
  const avgReadiness =
    launches.length > 0
      ? Math.round(launches.reduce((s, l) => s + l.readinessScore, 0) / launches.length)
      : 0;

  // All activity sorted newest first
  const allActivity = launches
    .flatMap((l) => l.activity.map((a) => ({ ...a, business: l.businessName })))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Today's priority missions — launches nearest to stage completion
  const priorityLaunches = [...launches]
    .filter((l) => l.status === "mission-active" || l.status === "ready-for-liftoff")
    .sort((a, b) => b.readinessScore - a.readinessScore)
    .slice(0, 3);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600 text-sm animate-pulse">
          Loading…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid-bg">
      {/* Hero glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_60%_-10%,rgba(6,182,212,0.08),transparent)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium text-green-400 uppercase tracking-widest">
                Systems Nominal
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400 mt-1 text-sm">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <Link
            href="/launches/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
          >
            <span className="text-base leading-none">🚀</span>
            Begin New Launch
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Active Projects"
            value={activeLaunches.length}
            sub="in progress"
            accent="cyan"
          />
          <StatCard
            label="Ready to Launch"
            value={readyLaunches.length}
            sub="awaiting deployment"
            accent="green"
          />
          <StatCard
            label="Total Launches"
            value={launches.length}
            sub="all time"
          />
          <StatCard
            label="Avg. Readiness"
            value={`${avgReadiness}%`}
            sub="across all projects"
            accent={avgReadiness >= 70 ? "green" : avgReadiness >= 40 ? "cyan" : "amber"}
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Launches — takes 2/3 */}
          <div className="lg:col-span-2 space-y-5">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <span className="text-cyan-400">◈</span>
                Active Launches
              </h2>
              <span className="text-xs text-gray-500">{launches.length} total</span>
            </div>

            {launches.length === 0 ? (
              <div className="card-surface p-12 text-center">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  No Projects Yet
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  No client projects yet. Add your first launch.
                </p>
                <Link
                  href="/launches/new"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Begin New Launch
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {launches.map((launch) => (
                  <LaunchCard key={launch.id} launch={launch} />
                ))}
              </div>
            )}

            {/* Today's Priority Missions */}
            {priorityLaunches.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-base font-semibold text-white flex items-center gap-2">
                    <span className="text-amber-400">⚡</span>
                    Today's Priorities
                  </h2>
                </div>
                <div className="card-surface divide-y divide-gray-800">
                  {priorityLaunches.map((launch) => {
                    const checklist = launch.checklist[launch.currentStage] ?? [];
                    const done = checklist.filter((i) => i.completed).length;
                    const total = checklist.length;
                    const agentId = stageAgentMap[launch.currentStage];
                    const agent = agentId ? mockAgents.find((a) => a.id === agentId) : null;
                    return (
                      <div
                        key={launch.id}
                        className="flex items-center gap-3 px-4 py-3 first:rounded-t-xl last:rounded-b-xl"
                      >
                        <Link
                          href={`/launches/${launch.id}`}
                          className="flex-1 min-w-0 hover:opacity-80 transition-opacity"
                        >
                          <div className="font-medium text-sm text-white truncate">
                            {launch.businessName}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {STAGE_LABELS[launch.currentStage]}
                            {total > 0 && ` · ${done}/${total} tasks`}
                          </div>
                        </Link>
                        <div className="text-right flex-shrink-0">
                          <div className={`text-sm font-bold tabular-nums ${
                            launch.readinessScore >= 80 ? "text-green-400"
                            : launch.readinessScore >= 40 ? "text-cyan-400"
                            : "text-amber-400"
                          }`}>
                            {launch.readinessScore}%
                          </div>
                          <div className="text-xs text-gray-600">ready</div>
                        </div>
                        {agent && (
                          <Link
                            href="/crew"
                            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white border border-gray-700 hover:border-gray-600 transition-all flex-shrink-0"
                            title={`Run ${agent.name}`}
                          >
                            <span>{agent.icon}</span>
                            <span className="hidden sm:inline">Run</span>
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Rail */}
          <div className="space-y-5">
            {/* Recent AI Crew Activity */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <span className="text-purple-400">◈</span>
                  AI Crew Activity
                </h2>
                <Link
                  href="/crew"
                  className="text-xs text-gray-500 hover:text-cyan-400 transition-colors"
                >
                  View crew →
                </Link>
              </div>
              <div className="card-surface px-4 py-4">
                <ActivityFeed events={allActivity} limit={6} compact />
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                <span className="text-green-400">⬡</span>
                Quick Actions
              </h2>
              <div className="space-y-2">
                <Link
                  href="/launches/new"
                  className="flex items-center gap-3 px-4 py-3 card-surface hover:border-cyan-500/30 hover:text-cyan-400 transition-all text-sm text-gray-300 rounded-xl"
                >
                  <span>🚀</span>
                  <span>Begin New Launch</span>
                </Link>
                <Link
                  href="/crew"
                  className="flex items-center gap-3 px-4 py-3 card-surface hover:border-purple-500/30 hover:text-purple-400 transition-all text-sm text-gray-300 rounded-xl"
                >
                  <span>◈</span>
                  <span>Run AI Agent</span>
                </Link>
                <Link
                  href="/blueprints"
                  className="flex items-center gap-3 px-4 py-3 card-surface hover:border-blue-500/30 hover:text-blue-400 transition-all text-sm text-gray-300 rounded-xl"
                >
                  <span>◻</span>
                  <span>Browse Blueprint Library</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
