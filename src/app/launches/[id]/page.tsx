"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLaunches } from "@/lib/store";
import { STAGE_ORDER, STAGE_LABELS, STAGE_ICONS } from "@/lib/types";
import type { StageId } from "@/lib/types";
import { LaunchStatusBadge } from "@/components/StatusBadge";
import { ProgressBar, ReadinessScore } from "@/components/ProgressBar";
import { StageTrack } from "@/components/StageTrack";
import { ActivityFeed } from "@/components/ActivityFeed";
import { mockAgents } from "@/lib/data";
import { SlidePanel } from "@/components/SlidePanel";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LaunchDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { launches, hydrated, toggleChecklistItem, advanceStage } = useLaunches();
  const [activeTab, setActiveTab] = useState<"checklist" | "timeline" | "intake">(
    "checklist"
  );
  const [agentRunning, setAgentRunning] = useState<string | null>(null);
  const [completedAgentIds, setCompletedAgentIds] = useState<Set<string>>(new Set());
  const [panelAgentId, setPanelAgentId] = useState<string | null>(null);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600 text-sm animate-pulse">Loading…</div>
      </div>
    );
  }

  const launch = launches.find((l) => l.id === id);
  if (!launch) return notFound();

  const currentIdx = STAGE_ORDER.indexOf(launch.currentStage);
  const currentChecklist = launch.checklist[launch.currentStage] ?? [];
  const completedItems = currentChecklist.filter((i) => i.completed).length;
  const allDone = completedItems === currentChecklist.length && currentChecklist.length > 0;
  const canAdvance = allDone && currentIdx < STAGE_ORDER.length - 1;

  const handleRunAgent = (agentId: string) => {
    setAgentRunning(agentId);
    setTimeout(() => {
      setAgentRunning(null);
      setCompletedAgentIds((prev) => new Set([...prev, agentId]));
    }, 2500);
  };

  // Stage-relevant agents
  const stageAgentMap: Partial<Record<StageId, string[]>> = {
    intake: ["agent-commander"],
    research: ["agent-scout"],
    brand: ["agent-brand-architect"],
    copy: ["agent-copy-chief"],
    build: ["agent-builder", "agent-designer"],
    seo: ["agent-seo-engineer"],
    qa: ["agent-qa-inspector"],
    launch: ["agent-commander"],
  };
  const relevantAgentIds = stageAgentMap[launch.currentStage] ?? [];
  const relevantAgents = mockAgents.filter((a) =>
    relevantAgentIds.includes(a.id)
  );

  return (
    <div className="min-h-screen grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_70%_-5%,rgba(6,182,212,0.06),transparent)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-cyan-400 transition-colors">
            Dashboard
          </Link>
          <span>›</span>
          <span className="text-gray-300">{launch.businessName}</span>
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h1 className="text-2xl font-bold text-white">{launch.businessName}</h1>
              <LaunchStatusBadge status={launch.status} />
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{launch.industry}</span>
              <span className="text-gray-700">·</span>
              <span>{launch.location}</span>
              <span className="text-gray-700">·</span>
              <span>
                Created{" "}
                {new Date(launch.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
          <ReadinessScore score={launch.readinessScore} size="lg" />
        </div>

        {/* Stage Track */}
        <div className="card-surface px-6 py-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Current Stage
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg">{STAGE_ICONS[launch.currentStage]}</span>
                <span className="text-lg font-bold text-white">
                  {STAGE_LABELS[launch.currentStage]}
                </span>
                <span className="text-xs text-gray-500">
                  ({currentIdx + 1} of {STAGE_ORDER.length})
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">Launch Readiness</div>
              <div className="flex items-center gap-3 w-48">
                <ProgressBar
                  value={launch.readinessScore}
                  size="md"
                  showLabel
                  color={
                    launch.readinessScore >= 80
                      ? "green"
                      : launch.readinessScore >= 40
                      ? "cyan"
                      : "amber"
                  }
                />
              </div>
            </div>
          </div>
          <StageTrack currentStage={launch.currentStage} />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div>
              <div className="flex items-center gap-1 border-b border-gray-800 mb-5">
                {(["checklist", "timeline", "intake"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                      activeTab === tab
                        ? "text-cyan-400 border-cyan-400"
                        : "text-gray-500 border-transparent hover:text-gray-300"
                    }`}
                  >
                    {tab === "timeline" ? "Launch Timeline" : tab === "intake" ? "Intake Summary" : "Stage Checklist"}
                  </button>
                ))}
              </div>

              {/* Stage Checklist */}
              {activeTab === "checklist" && (
                <div className="space-y-5">
                  {/* Current Stage */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                        <span>{STAGE_ICONS[launch.currentStage]}</span>
                        {STAGE_LABELS[launch.currentStage]} — Current Stage
                      </h3>
                      <span className="text-xs text-gray-500">
                        {completedItems}/{currentChecklist.length} complete
                      </span>
                    </div>
                    <div className="card-surface divide-y divide-gray-800">
                      {currentChecklist.length === 0 ? (
                        <div className="px-4 py-6 text-center text-sm text-gray-600">
                          No checklist items for this stage.
                        </div>
                      ) : (
                        currentChecklist.map((item) => (
                          <button
                            key={item.id}
                            onClick={() =>
                              toggleChecklistItem(launch.id, launch.currentStage, item.id)
                            }
                            className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-800/30 transition-colors first:rounded-t-xl last:rounded-b-xl group"
                          >
                            <div
                              className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border transition-all duration-150 ${
                                item.completed
                                  ? "bg-green-500 border-green-500 text-white"
                                  : "border-gray-600 group-hover:border-cyan-500"
                              }`}
                            >
                              {item.completed && (
                                <svg
                                  className="w-2.5 h-2.5"
                                  viewBox="0 0 10 8"
                                  fill="none"
                                >
                                  <path
                                    d="M1 4l3 3 5-6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </div>
                            <span
                              className={`text-sm ${
                                item.completed
                                  ? "text-gray-500 line-through"
                                  : "text-gray-200"
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        ))
                      )}
                    </div>

                    {/* Advance Stage */}
                    {canAdvance && (
                      <button
                        onClick={() => advanceStage(launch.id)}
                        className="mt-3 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500/15 to-blue-600/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium hover:border-cyan-500/50 hover:from-cyan-500/20 transition-all"
                      >
                        ✓ Stage complete — Advance to{" "}
                        {STAGE_LABELS[STAGE_ORDER[currentIdx + 1]]} →
                      </button>
                    )}
                  </div>

                  {/* Completed stages summary */}
                  {currentIdx > 0 && (
                    <div>
                      <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                        Completed Stages
                      </h3>
                      <div className="space-y-2">
                        {STAGE_ORDER.slice(0, currentIdx).map((stage) => {
                          const items = launch.checklist[stage] ?? [];
                          const done = items.filter((i) => i.completed).length;
                          return (
                            <div
                              key={stage}
                              className="flex items-center gap-3 px-4 py-2.5 card-surface opacity-60"
                            >
                              <span className="text-green-400 text-sm">✓</span>
                              <span className="text-sm text-gray-400 flex-1">
                                {STAGE_LABELS[stage]}
                              </span>
                              {items.length > 0 && (
                                <span className="text-xs text-gray-600">
                                  {done}/{items.length}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Timeline */}
              {activeTab === "timeline" && (
                <div className="card-surface px-5 py-5">
                  <ActivityFeed events={launch.activity} />
                </div>
              )}

              {/* Intake Summary */}
              {activeTab === "intake" && (
                <div className="card-surface divide-y divide-gray-800">
                  {[
                    { label: "Business Name", value: launch.businessName },
                    { label: "Industry", value: launch.industry },
                    { label: "Location", value: launch.location },
                    { label: "Website Goal", value: launch.websiteGoal },
                    { label: "Primary CTA", value: launch.primaryCTA },
                    { label: "Services", value: launch.servicesOffered },
                    { label: "Brand Vibe", value: launch.brandVibe },
                    { label: "Contact Info", value: launch.contactInfo },
                    { label: "Notes", value: launch.notes || "—" },
                  ].map(({ label, value }) => (
                    <div key={label} className="px-5 py-3">
                      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        {label}
                      </dt>
                      <dd className="text-sm text-gray-200">{value}</dd>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Rail */}
          <div className="space-y-5">
            {/* Mission Brief */}
            <div className="card-surface px-5 py-4">
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                Project Brief
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Goal</div>
                  <div className="text-sm text-gray-300">{launch.websiteGoal}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Primary CTA</div>
                  <div className="text-sm font-medium text-cyan-400">
                    {launch.primaryCTA}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Brand Vibe</div>
                  <div className="text-sm text-gray-300">{launch.brandVibe}</div>
                </div>
              </div>
            </div>

            {/* AI Crew Panel */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  AI Agents
                </h3>
                <Link
                  href="/crew"
                  className="text-xs text-gray-500 hover:text-cyan-400 transition-colors"
                >
                  Full crew →
                </Link>
              </div>
              <div className="space-y-2">
                {relevantAgents.map((agent) => {
                  const isDone = agentRunning !== agent.id && completedAgentIds.has(agent.id);
                  const isRunning = agentRunning === agent.id;
                  return (
                    <div
                      key={agent.id}
                      className="relative card-surface px-4 py-3 overflow-hidden"
                    >
                      {/* Color wash */}
                      <div className={`absolute inset-0 rounded-xl pointer-events-none transition-all duration-700 ${
                        isRunning ? "bg-blue-500/10" : isDone ? "bg-green-500/10" : "opacity-0"
                      }`} />
                      <div className="relative flex items-center gap-2 mb-2">
                        <span className="text-base">{agent.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white">
                            {agent.name}
                          </div>
                          <div className="text-xs text-gray-500">{agent.role}</div>
                        </div>
                      </div>
                      <p className="relative text-xs text-gray-500 mb-3 italic">
                        "{agent.exampleAction}"
                      </p>
                      <button
                        onClick={() => handleRunAgent(agent.id)}
                        disabled={isRunning || isDone}
                        className={`relative w-full px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                          isRunning
                            ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 animate-pulse cursor-wait"
                            : isDone
                            ? "bg-green-500/10 text-green-400 border-green-500/30 cursor-default"
                            : "bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white border-gray-700"
                        }`}
                      >
                        {isRunning ? "Running…" : isDone ? "✓ Complete" : "Run Agent"}
                      </button>
                      {isDone && (
                        <div className="relative mt-3 pt-3 border-t border-gray-800">
                          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                            Output
                          </div>
                          <p className="text-xs text-gray-300 whitespace-pre-line leading-relaxed bg-gray-900/60 px-2.5 py-2 rounded-lg border border-gray-800">
                            {agent.mockOutput}
                          </p>
                          <button
                            onClick={() => setPanelAgentId(agent.id)}
                            className="mt-2 flex items-center justify-center gap-1 w-full py-1.5 rounded-lg text-xs font-semibold border bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:opacity-80 transition-all"
                          >
                            {agent.nextStep.label}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {relevantAgents.length === 0 && (
                  <div className="card-surface px-4 py-4 text-center text-xs text-gray-600">
                    No agents assigned to this stage yet.
                  </div>
                )}
              </div>
            </div>

            {/* Stage Progress */}
            <div className="card-surface px-5 py-4">
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                All-Stage Progress
              </h3>
              <div className="space-y-2.5">
                {STAGE_ORDER.map((stage, idx) => {
                  const items = launch.checklist[stage] ?? [];
                  const done = items.filter((i) => i.completed).length;
                  const total = items.length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const isCurrentStage = stage === launch.currentStage;
                  const isFuture = idx > currentIdx;

                  return (
                    <div key={stage} className={isFuture ? "opacity-30" : ""}>
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-xs font-medium ${
                            isCurrentStage ? "text-cyan-400" : "text-gray-500"
                          }`}
                        >
                          {STAGE_ICONS[stage]} {STAGE_LABELS[stage]}
                        </span>
                        <span className="text-xs text-gray-600 tabular-nums">
                          {total > 0 ? `${done}/${total}` : "—"}
                        </span>
                      </div>
                      {total > 0 && (
                        <ProgressBar
                          value={pct}
                          size="sm"
                          color={pct === 100 ? "green" : isCurrentStage ? "cyan" : "amber"}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent next-step slide panel */}
      <SlidePanel open={panelAgentId !== null} onClose={() => setPanelAgentId(null)}>
        {(() => {
          const agent = mockAgents.find((a) => a.id === panelAgentId);
          if (!agent) return null;
          const nextStage = STAGE_ORDER[currentIdx + 1];
          const remaining = currentChecklist.length - completedItems;

          return (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/80 flex-shrink-0">
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">Next Step</div>
                  <div className="text-sm font-semibold text-white">{launch.businessName}</div>
                </div>
                <button
                  onClick={() => setPanelAgentId(null)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-gray-800 transition-all text-lg leading-none"
                >
                  ×
                </button>
              </div>

              {/* Agent output context strip */}
              <div className="px-5 py-4 border-b border-gray-800/60 flex-shrink-0 bg-gray-900/40">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-base">{agent.icon}</span>
                  <span className="text-xs font-semibold text-gray-300">{agent.name}</span>
                  <span className="text-xs text-gray-600">·</span>
                  <span className="text-xs text-gray-500">output</span>
                </div>
                <p className="text-xs text-gray-400 whitespace-pre-line leading-relaxed line-clamp-4">
                  {agent.mockOutput}
                </p>
              </div>

              {/* Action body */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                {/* Primary action */}
                {canAdvance ? (
                  <div className="card-surface px-5 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-green-400 text-sm">✓</span>
                      <div className="text-sm font-semibold text-white">
                        {STAGE_LABELS[launch.currentStage]} complete
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">
                      All checklist items done. Ready to advance to the next stage.
                    </p>
                    <button
                      onClick={() => {
                        advanceStage(launch.id);
                        setPanelAgentId(null);
                      }}
                      className="w-full py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-600/15 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500/50 transition-all"
                    >
                      {STAGE_ICONS[nextStage]} Advance to {STAGE_LABELS[nextStage]} →
                    </button>
                  </div>
                ) : (
                  <div className="card-surface px-5 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-amber-400 text-sm">◎</span>
                      <div className="text-sm font-semibold text-white">
                        {remaining} item{remaining !== 1 ? "s" : ""} remaining
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">
                      Finish the {STAGE_LABELS[launch.currentStage]} checklist to unlock the next stage.
                    </p>
                    <button
                      onClick={() => setPanelAgentId(null)}
                      className="w-full py-2.5 rounded-lg text-sm font-semibold bg-gray-800 text-gray-300 border border-gray-700 hover:border-gray-600 hover:text-white transition-all"
                    >
                      ← Back to checklist
                    </button>
                  </div>
                )}

                {/* What comes next */}
                {nextStage && (
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                      Coming up
                    </div>
                    <div className="card-surface px-4 py-3 opacity-70">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{STAGE_ICONS[nextStage]}</span>
                        <div>
                          <div className="text-sm font-medium text-white">{STAGE_LABELS[nextStage]}</div>
                          <div className="text-xs text-gray-500">Next stage</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </SlidePanel>
    </div>
  );
}
