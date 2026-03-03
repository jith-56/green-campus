import { LucideIcon } from "lucide-react";

interface CategoryData {
  name: string;
  value: number;
  percentage: number;
}

interface CategorySectionProps {
  title: string;
  description: string;
  icon: LucideIcon;
  totalEmissions: string;
  data: CategoryData[];
  color: string;
}

export default function CategorySection({
  title,
  description,
  icon: Icon,
  totalEmissions,
  data,
  color,
}: CategorySectionProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-xl p-8">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10"
        style={{ background: color }}
      />

      <div className="relative">
        <div className="flex items-start gap-4 mb-6">
          <div
            className="p-4 rounded-2xl"
            style={{ background: `${color}20`, border: `1px solid ${color}40` }}
          >
            <Icon className="w-8 h-8" style={{ color }} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-1">{title}</h3>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-4xl font-bold" style={{ color }}>
            {totalEmissions}
          </span>
          <span className="text-muted-foreground">tCO₂e / year</span>
        </div>

        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground font-medium">{item.name}</span>
                <span className="text-muted-foreground">
                  {item.value.toLocaleString()} tCO₂e ({item.percentage}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${item.percentage}%`,
                    background: `linear-gradient(90deg, ${color}, ${color}80)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
