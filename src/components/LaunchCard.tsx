import Link from "next/link";
import type { Launch } from "@/lib/types";
import { STAGE_LABELS, STAGE_ICONS } from "@/lib/types";
import { LaunchStatusBadge } from "./StatusBadge";
import { ProgressBar } from "./ProgressBar";
import { StageTrack } from "./StageTrack";

interface LaunchCardProps {
  launch: Launch;
}

export function LaunchCard({ launch }: LaunchCardProps) {
  const updatedDate = new Date(launch.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const currentChecklist = launch.checklist[launch.currentStage] ?? [];
  const completedItems = currentChecklist.filter((i) => i.completed).length;
  const totalItems = currentChecklist.length;

  return (
    <Link href={`/launches/${launch.id}`} className="block group">
      <div className="card-surface p-5 hover:border-gray-600 transition-all duration-200 group-hover:shadow-lg group-hover:shadow-black/20 h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-white truncate group-hover:text-cyan-300 transition-colors">
              {launch.businessName}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-500">{launch.industry}</span>
              <span className="text-gray-700">·</span>
              <span className="text-xs text-gray-500">{launch.location}</span>
            </div>
          </div>
          <LaunchStatusBadge status={launch.status} size="sm" />
        </div>

        {/* Current Stage */}
        <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-gray-900/50 rounded-lg border border-gray-800">
          <span className="text-sm">{STAGE_ICONS[launch.currentStage]}</span>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-400 font-medium">Current Stage</div>
            <div className="text-sm font-semibold text-white">
              {STAGE_LABELS[launch.currentStage]}
            </div>
          </div>
          {totalItems > 0 && (
            <div className="text-right">
              <div className="text-xs font-mono text-gray-400">
                {completedItems}/{totalItems}
              </div>
              <div className="text-xs text-gray-600">tasks</div>
            </div>
          )}
        </div>

        {/* Stage Track */}
        <div className="mb-4">
          <StageTrack currentStage={launch.currentStage} compact />
        </div>

        {/* Readiness + Updated */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex-1">
              <div className="text-xs text-gray-500 mb-1">Launch Readiness</div>
              <ProgressBar
                value={launch.readinessScore}
                size="sm"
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
          <div className="ml-4 text-right">
            <div className="text-xs text-gray-600">Updated</div>
            <div className="text-xs text-gray-500">{updatedDate}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
