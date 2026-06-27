"use client";

import { useState } from "react";
import { mockBlueprints, mockAgents } from "@/lib/data";
import { useLaunches } from "@/lib/store";
import type { Blueprint, BlueprintCategory } from "@/lib/types";
import { SlidePanel } from "@/components/SlidePanel";

const CATEGORIES: { id: BlueprintCategory | "all"; label: string; icon: string }[] = [
  { id: "all",      label: "All Blueprints",    icon: "◻"  },
  { id: "hero",     label: "Hero Sections",      icon: "🏙️" },
  { id: "cta",      label: "CTA Blocks",         icon: "📣" },
  { id: "services", label: "Service Sections",   icon: "⊞"  },
  { id: "faq",      label: "FAQ Blocks",         icon: "❓" },
  { id: "trust",    label: "Trust Sections",     icon: "⭐" },
  { id: "color",    label: "Color Systems",      icon: "🎨" },
  { id: "layout",   label: "Layout Patterns",    icon: "📐" },
];

const categoryColors: Record<BlueprintCategory, string> = {
  hero:     "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  cta:      "text-orange-400 bg-orange-500/10 border-orange-500/20",
  services: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  faq:      "text-amber-400 bg-amber-500/10 border-amber-500/20",
  trust:    "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  color:    "text-purple-400 bg-purple-500/10 border-purple-500/20",
  layout:   "text-green-400 bg-green-500/10 border-green-500/20",
};

const categoryLabels: Record<BlueprintCategory, string> = {
  hero: "Hero", cta: "CTA", services: "Services", faq: "FAQ",
  trust: "Trust", color: "Color", layout: "Layout",
};

// Which agents are relevant for each blueprint category
const categoryAgentIds: Record<BlueprintCategory, string[]> = {
  hero:     ["agent-designer", "agent-builder"],
  cta:      ["agent-copy-chief", "agent-designer"],
  services: ["agent-copy-chief", "agent-designer"],
  faq:      ["agent-copy-chief"],
  trust:    ["agent-copy-chief", "agent-commander"],
  color:    ["agent-brand-architect"],
  layout:   ["agent-designer", "agent-builder"],
};

function BlueprintPanel({ blueprint, onClose }: { blueprint: Blueprint; onClose: () => void }) {
  const { launches } = useLaunches();
  const colorClass = categoryColors[blueprint.category];
  const relevantAgents = mockAgents.filter((a) =>
    categoryAgentIds[blueprint.category]?.includes(a.id)
  );

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/80 flex-shrink-0">
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">Use Blueprint</div>
          <div className="text-sm font-semibold text-white">{blueprint.name}</div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-gray-800 transition-all text-lg leading-none"
        >
          ×
        </button>
      </div>

      {/* Blueprint context strip */}
      <div className="px-5 py-4 border-b border-gray-800/60 flex-shrink-0 bg-gray-900/40">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border flex-shrink-0 ${colorClass}`}>
            {blueprint.preview}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${colorClass}`}>
                {categoryLabels[blueprint.category]}
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">{blueprint.description}</p>
          </div>
        </div>
      </div>

      {/* Panel body */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* Apply to a project */}
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
            Apply to a Project
          </div>
          {launches.length === 0 ? (
            <div className="card-surface px-4 py-4 text-center text-xs text-gray-600">
              No active projects yet.{" "}
              <a href="/launches/new" className="text-cyan-400 hover:underline" onClick={onClose}>
                Start one →
              </a>
            </div>
          ) : (
            <div className="space-y-2">
              {launches.map((launch) => (
                <a
                  key={launch.id}
                  href={`/launches/${launch.id}`}
                  onClick={onClose}
                  className="block card-surface px-4 py-3 hover:border-cyan-500/30 transition-all group"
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

        {/* Assign to an agent */}
        {relevantAgents.length > 0 && (
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              Assign to an Agent
            </div>
            <div className="space-y-2">
              {relevantAgents.map((agent) => (
                <a
                  key={agent.id}
                  href="/crew"
                  onClick={onClose}
                  className="flex items-center gap-3 card-surface px-4 py-3 hover:border-gray-600 transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base bg-gray-800 flex-shrink-0">
                    {agent.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                      {agent.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">{agent.specialty}</div>
                  </div>
                  <span className="text-gray-600 group-hover:text-cyan-400 transition-colors text-sm flex-shrink-0">→</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function BlueprintsPage() {
  const [activeCategory, setActiveCategory] = useState<BlueprintCategory | "all">("all");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [activeBlueprint, setActiveBlueprint] = useState<Blueprint | null>(null);

  const filtered =
    activeCategory === "all"
      ? mockBlueprints
      : mockBlueprints.filter((b) => b.category === activeCategory);

  const toggleSaved = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_-5%,rgba(59,130,246,0.07),transparent)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Blueprint Library</h1>
          <p className="text-gray-400 text-sm">
            Reusable website components, patterns, and systems. Drag into any launch.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                activeCategory === cat.id
                  ? "bg-cyan-500/15 text-cyan-400 border-cyan-500/40"
                  : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-gray-300"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
              <span className="text-gray-600">
                ({cat.id === "all" ? mockBlueprints.length : mockBlueprints.filter((b) => b.category === cat.id).length})
              </span>
            </button>
          ))}
        </div>

        {/* Blueprint Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((blueprint) => {
            const colorClass = categoryColors[blueprint.category];
            const isSaved = saved.has(blueprint.id);

            return (
              <div
                key={blueprint.id}
                className="card-surface p-5 hover:border-gray-600 transition-all duration-200 group flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border ${colorClass}`}>
                    {blueprint.preview}
                  </div>
                  <button
                    onClick={() => toggleSaved(blueprint.id)}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm transition-all ${
                      isSaved
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "bg-gray-800 text-gray-600 hover:text-gray-400 border border-gray-700"
                    }`}
                    title={isSaved ? "Unsave" : "Save"}
                  >
                    {isSaved ? "★" : "☆"}
                  </button>
                </div>

                <div className="mb-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${colorClass}`}>
                    {categoryLabels[blueprint.category]}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                  {blueprint.name}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed mb-3 flex-1">
                  {blueprint.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {blueprint.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-800 border border-gray-700">
                      {tag}
                    </span>
                  ))}
                  {blueprint.industry && (
                    <span className="px-2 py-0.5 rounded text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20">
                      {blueprint.industry}
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-gray-800">
                  <button
                    onClick={() => setActiveBlueprint(blueprint)}
                    className="w-full py-2 rounded-lg text-xs font-medium text-cyan-400 hover:text-white border border-cyan-500/20 hover:border-cyan-500/50 bg-cyan-500/5 hover:bg-cyan-500/10 transition-all"
                  >
                    Use in Launch →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-600">
            <div className="text-4xl mb-3">◻</div>
            <div className="text-sm">No blueprints in this category yet.</div>
          </div>
        )}

        <div className="mt-10 card-surface px-6 py-5">
          <div className="flex items-start gap-4">
            <span className="text-2xl flex-shrink-0">🔮</span>
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">Coming Soon: Live Blueprint Generation</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                The Blueprint Library will connect to your AI Crew to generate custom section variants based on industry, brand direction, and copy. Blueprints will be exportable as React components or Webflow/Framer blocks ready to drop into any launch.
              </p>
            </div>
          </div>
        </div>
      </div>

      <SlidePanel open={activeBlueprint !== null} onClose={() => setActiveBlueprint(null)}>
        {activeBlueprint && (
          <BlueprintPanel blueprint={activeBlueprint} onClose={() => setActiveBlueprint(null)} />
        )}
      </SlidePanel>
    </div>
  );
}
