import type { ActivityEvent } from "@/lib/types";
import { STAGE_ICONS } from "@/lib/types";

interface ActivityFeedProps {
  events: ActivityEvent[];
  limit?: number;
  compact?: boolean;
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

const agentColors: Record<string, string> = {
  Commander: "text-cyan-400 bg-cyan-500/10",
  Scout: "text-blue-400 bg-blue-500/10",
  "Brand Architect": "text-purple-400 bg-purple-500/10",
  "Copy Chief": "text-amber-400 bg-amber-500/10",
  Designer: "text-pink-400 bg-pink-500/10",
  Builder: "text-green-400 bg-green-500/10",
  "SEO Engineer": "text-teal-400 bg-teal-500/10",
  "QA Inspector": "text-red-400 bg-red-500/10",
};

export function ActivityFeed({ events, limit, compact = false }: ActivityFeedProps) {
  const displayed = limit ? events.slice(0, limit) : events;

  if (displayed.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600 text-sm">
        No activity yet. Run an AI crew agent to begin.
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {displayed.map((event, idx) => {
        const colorClass = agentColors[event.agent] ?? "text-gray-400 bg-gray-500/10";
        const isLast = idx === displayed.length - 1;

        return (
          <div key={event.id} className="flex gap-3 group">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${colorClass}`}
              >
                {STAGE_ICONS[event.stage] ?? "◎"}
              </div>
              {!isLast && (
                <div className="w-px flex-1 bg-gray-800 my-1" />
              )}
            </div>

            {/* Content */}
            <div className={`flex-1 pb-4 ${isLast ? "pb-0" : ""}`}>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className={`text-xs font-semibold ${colorClass.split(" ")[0]}`}>
                  {event.agent}
                </span>
                <span className="text-xs text-gray-600">{timeAgo(event.timestamp)}</span>
              </div>
              <p className={`text-gray-300 mt-0.5 ${compact ? "text-xs" : "text-sm"}`}>
                {event.action}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
