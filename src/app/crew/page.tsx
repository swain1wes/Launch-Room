"use client";

import { useState } from "react";
import { mockAgents, mockBlueprints } from "@/lib/data";
import { useLaunches } from "@/lib/store";
import type { Agent, AgentStatus } from "@/lib/types";
import { AgentStatusBadge } from "@/components/StatusBadge";
import { SlidePanel } from "@/components/SlidePanel";

const colorMap: Record<string, { border: string; glow: string; text: string; bg: string }> = {
  cyan:   { border: "border-cyan-500/30 hover:border-cyan-500/50",   glow: "hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]",   text: "text-cyan-400",   bg: "bg-cyan-500/10"   },
  blue:   { border: "border-blue-500/30 hover:border-blue-500/50",   glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]",  text: "text-blue-400",   bg: "bg-blue-500/10"   },
  purple: { border: "border-purple-500/30 hover:border-purple-500/50", glow: "hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]", text: "text-purple-400", bg: "bg-purple-500/10" },
  amber:  { border: "border-amber-500/30 hover:border-amber-500/50", glow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.1)]",  text: "text-amber-400",  bg: "bg-amber-500/10"  },
  pink:   { border: "border-pink-500/30 hover:border-pink-500/50",   glow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.1)]",  text: "text-pink-400",   bg: "bg-pink-500/10"   },
  green:  { border: "border-green-500/30 hover:border-green-500/50", glow: "hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]",  text: "text-green-400",  bg: "bg-green-500/10"  },
  teal:   { border: "border-teal-500/30 hover:border-teal-500/50",   glow: "hover:shadow-[0_0_20px_rgba(20,184,166,0.1)]",  text: "text-teal-400",   bg: "bg-teal-500/10"   },
  red:    { border: "border-red-500/30 hover:border-red-500/50",     glow: "hover:shadow-[0_0_20px_rgba(239,68,68,0.1)]",   text: "text-red-400",    bg: "bg-red-500/10"    },
};

interface AgentCardProps {
  agent: Agent;
  onRun: (id: string) => void;
  onNextStep: (agent: Agent) => void;
  running: boolean;
  done: boolean;
}

function AgentCard({ agent, onRun, onNextStep, running, done }: AgentCardProps) {
  const colors = colorMap[agent.color] ?? colorMap.cyan;

  return (
    <div className={`relative card-surface p-5 transition-all duration-200 overflow-hidden ${colors.border} ${colors.glow}`}>
      {/* Color wash */}
      <div className={`absolute inset-0 rounded-xl pointer-events-none transition-all duration-700 ${
        running ? "bg-blue-500/10" : done ? "bg-green-500/10" : "opacity-0"
      }`} />

      {/* Header */}
      <div className="relative flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${colors.bg}`}>
            {agent.icon}
          </div>
          <div>
            <h3 className={`text-base font-semibold ${colors.text}`}>{agent.name}</h3>
            <div className="text-xs text-gray-500">{agent.role}</div>
          </div>
        </div>
        <AgentStatusBadge status={running ? "running" : done ? "complete" : agent.status} />
      </div>

      <p className="relative text-sm text-gray-400 mb-4 leading-relaxed">{agent.description}</p>

      <div className="relative flex items-center gap-2 mb-4 px-3 py-2 bg-gray-900/50 rounded-lg border border-gray-800">
        <span className="text-xs text-gray-500">Specialty:</span>
        <span className={`text-xs font-medium ${colors.text}`}>{agent.specialty}</span>
      </div>

      <div className="relative mb-4">
        <div className="text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Example Task</div>
        <p className={`text-xs italic ${colors.text} bg-gray-900/50 px-3 py-2 rounded-lg border border-gray-800`}>
          "{agent.exampleAction}"
        </p>
      </div>

      <button
        onClick={() => onRun(agent.id)}
        disabled={running || done}
        className={`relative w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 border ${
          running  ? `${colors.bg} ${colors.text} ${colors.border} animate-pulse cursor-wait`
          : done   ? "bg-green-500/10 text-green-400 border-green-500/30 cursor-default"
                   : `${colors.bg} ${colors.text} ${colors.border} hover:opacity-80`
        }`}
      >
        {running ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-3 h-3 border-2 border-current/30 border-t-current rounded-full animate-spin" />
            Running…
          </span>
        ) : done ? "✓ Complete" : "Run Agent"}
      </button>

      {done && (
        <div className="relative mt-4 pt-4 border-t border-gray-800">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Output</div>
          <p className="text-xs text-gray-300 whitespace-pre-line leading-relaxed bg-gray-900/60 px-3 py-2.5 rounded-lg border border-gray-800">
            {agent.mockOutput}
          </p>
          <button
            onClick={() => onNextStep(agent)}
            className={`mt-3 flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs font-semibold border transition-all ${colors.bg} ${colors.text} ${colors.border} hover:opacity-80`}
          >
            {agent.nextStep.label}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Panel content ─────────────────────────────────────────────────────────────

function PanelContent({ agent, onClose }: { agent: Agent; onClose: () => void }) {
  const { launches } = useLaunches();
  const isBlueprints = agent.nextStep.href === "/blueprints";

  const relevantBlueprints = isBlueprints
    ? mockBlueprints.filter((bp) =>
        agent.id === "agent-brand-architect"
          ? ["color", "hero", "cta"].includes(bp.category)
          : ["layout", "hero", "services"].includes(bp.category)
      )
    : [];

  return (
    <>
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/80 flex-shrink-0">
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">Next Step</div>
          <div className="text-sm font-semibold text-white">{agent.nextStep.label.replace("→ ", "")}</div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-gray-800 transition-all text-lg leading-none"
        >
          ×
        </button>
      </div>

      {/* Context strip — the "food already on the platter" */}
      <div className="px-5 py-4 border-b border-gray-800/60 flex-shrink-0 bg-gray-900/40">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-base">{agent.icon}</span>
          <span className="text-xs font-semibold text-gray-300">{agent.name}</span>
          <span className="text-xs text-gray-600">·</span>
          <span className="text-xs text-gray-500">output carried forward</span>
        </div>
        <p className="text-xs text-gray-400 whitespace-pre-line leading-relaxed line-clamp-4">
          {agent.mockOutput}
        </p>
      </div>

      {/* Panel body — scrollable next-step content */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {isBlueprints ? (
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">
              {agent.id === "agent-brand-architect" ? "Brand & Color Blueprints" : "Layout Blueprints"}
            </div>
            <div className="space-y-3">
              {relevantBlueprints.map((bp) => (
                <div key={bp.id} className="card-surface px-4 py-3 hover:border-gray-600 transition-all">
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0 mt-0.5">{bp.preview}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white mb-0.5">{bp.name}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{bp.description}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {bp.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-500 border border-gray-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">
              Apply to a Project
            </div>
            {launches.length === 0 ? (
              <div className="text-center py-8 text-gray-600 text-xs">No active projects yet.</div>
            ) : (
              <div className="space-y-3">
                {launches.map((launch) => (
                  <a
                    key={launch.id}
                    href={`/launches/${launch.id}`}
                    className="block card-surface px-4 py-3 hover:border-cyan-500/30 transition-all group"
                    onClick={onClose}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors truncate">
                          {launch.businessName}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {launch.industry} · Stage: {launch.currentStage}
                        </div>
                      </div>
                      <span className="text-gray-600 group-hover:text-cyan-400 transition-colors text-sm flex-shrink-0">→</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function CrewPage() {
  const [runningAgent, setRunningAgent] = useState<string | null>(null);
  const [completedAgents, setCompletedAgents] = useState<Set<string>>(new Set());
  const [log, setLog] = useState<{ agent: string; action: string; time: string }[]>([]);
  const [panelAgent, setPanelAgent] = useState<Agent | null>(null);

  const handleRun = (agentId: string) => {
    const agent = mockAgents.find((a) => a.id === agentId);
    if (!agent || runningAgent) return;
    setRunningAgent(agentId);
    setTimeout(() => {
      setRunningAgent(null);
      setCompletedAgents((prev) => new Set([...prev, agentId]));
      setLog((prev) => [
        {
          agent: agent.name,
          action: agent.exampleAction,
          time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev,
      ]);
    }, 2500);
  };

  const activeCount = completedAgents.size;
  const runningCount = runningAgent ? 1 : 0;

  return (
    <div className="min-h-screen grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_-5%,rgba(139,92,246,0.07),transparent)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">AI Crew</h1>
            <p className="text-gray-400 text-sm">Your specialized agents, ready to work on any project.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-gray-500">Agents Deployed</div>
              <div className="text-xl font-bold text-white tabular-nums">
                {activeCount}
                <span className="text-gray-600 text-sm font-normal">/{mockAgents.length}</span>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-800" />
            <div className="text-right">
              <div className="text-xs text-gray-500">Status</div>
              <div className={`text-sm font-semibold flex items-center gap-1.5 mt-0.5 ${runningCount > 0 ? "text-blue-400" : "text-gray-400"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${runningCount > 0 ? "bg-blue-400 animate-pulse" : "bg-gray-600"}`} />
                {runningCount > 0 ? "Agent Running" : "Agents Ready"}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Agent Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockAgents.map((agent) => (
                <AgentCard
                  key={agent.id}
                  agent={agent}
                  onRun={handleRun}
                  onNextStep={(a) => setPanelAgent(a)}
                  running={runningAgent === agent.id}
                  done={completedAgents.has(agent.id)}
                />
              ))}
            </div>
          </div>

          {/* Activity Log */}
          <div>
            <div className="card-surface px-5 py-5 sticky top-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm font-semibold text-white">Activity Log</h2>
                <span className="text-xs text-gray-600">{log.length} {log.length === 1 ? "entry" : "entries"}</span>
              </div>
              {log.length === 0 ? (
                <div className="text-center py-8 text-gray-600 text-xs">
                  <div className="text-2xl mb-2">📋</div>
                  No agents run yet.<br />Hit "Run Agent" to begin.
                </div>
              ) : (
                <div className="space-y-3">
                  {log.map((entry, idx) => (
                    <div key={idx} className="border-l-2 border-cyan-500/30 pl-3 py-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-semibold text-cyan-400">{entry.agent}</span>
                        <span className="text-xs text-gray-600">{entry.time}</span>
                      </div>
                      <p className="text-xs text-gray-400">{entry.action}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6 pt-4 border-t border-gray-800">
                <div className="text-xs text-gray-600 leading-relaxed">
                  <span className="text-amber-400 font-medium">Coming soon:</span>{" "}
                  Real AI execution via Claude API. Agents will run tasks, generate copy, conduct research, and push outputs directly to your launches.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide panel */}
      <SlidePanel open={panelAgent !== null} onClose={() => setPanelAgent(null)}>
        {panelAgent && (
          <PanelContent agent={panelAgent} onClose={() => setPanelAgent(null)} />
        )}
      </SlidePanel>
    </div>
  );
}
