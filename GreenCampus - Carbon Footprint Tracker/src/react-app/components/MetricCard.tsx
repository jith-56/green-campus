import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  change: number;
  icon: LucideIcon;
  color: "green" | "amber" | "red" | "blue" | "purple";
}

const colorClasses = {
  green: {
    bg: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/30",
    icon: "text-emerald-400",
    glow: "shadow-emerald-500/20",
  },
  amber: {
    bg: "from-amber-500/20 to-amber-600/5",
    border: "border-amber-500/30",
    icon: "text-amber-400",
    glow: "shadow-amber-500/20",
  },
  red: {
    bg: "from-red-500/20 to-red-600/5",
    border: "border-red-500/30",
    icon: "text-red-400",
    glow: "shadow-red-500/20",
  },
  blue: {
    bg: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/30",
    icon: "text-blue-400",
    glow: "shadow-blue-500/20",
  },
  purple: {
    bg: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/30",
    icon: "text-purple-400",
    glow: "shadow-purple-500/20",
  },
};

export default function MetricCard({
  title,
  value,
  unit,
  change,
  icon: Icon,
  color,
}: MetricCardProps) {
  const colors = colorClasses[color];
  const isPositive = change > 0;

  return (
    <div
      className={`relative group overflow-hidden rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${colors.glow}`}
    >
      {/* Background glow effect */}
      <div
        className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${colors.bg} blur-3xl opacity-50 group-hover:opacity-80 transition-opacity`}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`p-3 rounded-xl bg-gradient-to-br ${colors.bg} ${colors.border} border`}
          >
            <Icon className={`w-6 h-6 ${colors.icon}`} />
          </div>
          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              isPositive ? "text-red-400" : "text-emerald-400"
            }`}
          >
            <span>{isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(change)}%</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-muted-foreground text-sm font-medium">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {value}
            </span>
            <span className="text-muted-foreground text-sm">{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
