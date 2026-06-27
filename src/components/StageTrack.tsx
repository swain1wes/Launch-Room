import type { StageId } from "@/lib/types";
import { STAGE_ORDER, STAGE_LABELS, STAGE_ICONS } from "@/lib/types";

interface StageTrackProps {
  currentStage: StageId;
  compact?: boolean;
}

export function StageTrack({ currentStage, compact = false }: StageTrackProps) {
  const currentIdx = STAGE_ORDER.indexOf(currentStage);

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {STAGE_ORDER.map((stage, idx) => {
          const done = idx < currentIdx;
          const active = idx === currentIdx;
          return (
            <div
              key={stage}
              title={STAGE_LABELS[stage]}
              className={`h-1 rounded-full transition-all duration-300 ${
                active
                  ? "flex-[2] bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_6px_rgba(6,182,212,0.5)]"
                  : done
                  ? "flex-1 bg-green-500/60"
                  : "flex-1 bg-gray-800"
              }`}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-0">
      {STAGE_ORDER.map((stage, idx) => {
        const done = idx < currentIdx;
        const active = idx === currentIdx;
        const future = idx > currentIdx;

        return (
          <div key={stage} className="flex flex-col items-center flex-1">
            {/* Connector line + node row */}
            <div className="flex items-center w-full">
              {/* Left connector */}
              <div
                className={`flex-1 h-px transition-colors duration-300 ${
                  idx === 0 ? "invisible" : done || active ? "bg-cyan-500/40" : "bg-gray-800"
                }`}
              />
              {/* Node */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 border transition-all duration-300 ${
                  active
                    ? "bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                    : done
                    ? "bg-green-500/15 border-green-500/50 text-green-400"
                    : "bg-gray-900 border-gray-700 text-gray-600"
                }`}
              >
                {done ? "✓" : STAGE_ICONS[stage]}
              </div>
              {/* Right connector */}
              <div
                className={`flex-1 h-px transition-colors duration-300 ${
                  idx === STAGE_ORDER.length - 1
                    ? "invisible"
                    : done
                    ? "bg-cyan-500/40"
                    : "bg-gray-800"
                }`}
              />
            </div>
            {/* Label */}
            <div className={`mt-1.5 text-center transition-colors duration-300 ${future ? "hidden md:block" : "block"}`}>
              <span
                className={`text-xs font-medium leading-tight block ${
                  active
                    ? "text-cyan-400"
                    : done
                    ? "text-green-400/70"
                    : "text-gray-600"
                }`}
              >
                {STAGE_LABELS[stage]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
