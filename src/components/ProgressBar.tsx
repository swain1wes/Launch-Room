interface ProgressBarProps {
  value: number; // 0–100
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  color?: "cyan" | "green" | "amber";
}

const colorMap = {
  cyan: {
    fill: "bg-gradient-to-r from-cyan-500 to-blue-500",
    glow: "shadow-[0_0_8px_rgba(6,182,212,0.5)]",
  },
  green: {
    fill: "bg-gradient-to-r from-green-500 to-emerald-400",
    glow: "shadow-[0_0_8px_rgba(16,185,129,0.5)]",
  },
  amber: {
    fill: "bg-gradient-to-r from-amber-500 to-yellow-400",
    glow: "shadow-[0_0_8px_rgba(245,158,11,0.5)]",
  },
};

const sizeMap = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
};

export function ProgressBar({
  value,
  size = "md",
  showLabel = false,
  color = "cyan",
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const { fill, glow } = colorMap[color];
  const height = sizeMap[size];

  return (
    <div className="flex items-center gap-3 w-full">
      <div className={`flex-1 rounded-full bg-gray-800 overflow-hidden ${height}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${fill} ${glow}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono text-gray-400 tabular-nums w-8 text-right">
          {clampedValue}%
        </span>
      )}
    </div>
  );
}

interface ReadinessScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function ReadinessScore({ score, size = "md" }: ReadinessScoreProps) {
  const color =
    score >= 80 ? "green" : score >= 40 ? "cyan" : "amber";
  const label =
    score >= 80 ? "High" : score >= 40 ? "Building" : "Early";
  const ringColor =
    score >= 80
      ? "text-green-400"
      : score >= 40
      ? "text-cyan-400"
      : "text-amber-400";

  const sizeClasses =
    size === "lg"
      ? "w-20 h-20 text-2xl"
      : size === "md"
      ? "w-14 h-14 text-lg"
      : "w-10 h-10 text-sm";

  const circumference = 2 * Math.PI * 20;
  const dash = (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`relative ${sizeClasses} flex items-center justify-center`}>
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" fill="none">
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="#1f2937"
            strokeWidth="3"
            fill="none"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke={color === "green" ? "#10b981" : color === "cyan" ? "#06b6d4" : "#f59e0b"}
            strokeWidth="3"
            fill="none"
            strokeDasharray={`${dash} ${circumference - dash}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 0.5s ease-out" }}
          />
        </svg>
        <span className={`relative z-10 font-bold ${ringColor}`}>{score}</span>
      </div>
      <span className="text-xs text-gray-500 font-medium">{label}</span>
    </div>
  );
}
