import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Historical emissions data (2020-2024)
const yearlyEmissions = [
  { year: "2020", total: 15200, energy: 5400, transport: 4200, waste: 1800, water: 1100, building: 2700 },
  { year: "2021", total: 14500, energy: 5100, transport: 4000, waste: 1600, water: 1050, building: 2750 },
  { year: "2022", total: 13800, energy: 4800, transport: 3950, waste: 1450, water: 980, building: 2620 },
  { year: "2023", total: 13200, energy: 4650, transport: 3900, waste: 1320, water: 920, building: 2410 },
  { year: "2024", total: 12847, energy: 4523, transport: 3891, waste: 1234, water: 892, building: 2307 },
];

// Monthly data for current year
const monthlyEmissions = [
  { month: "Jan", emissions: 1180 },
  { month: "Feb", emissions: 1090 },
  { month: "Mar", emissions: 1020 },
  { month: "Apr", emissions: 980 },
  { month: "May", emissions: 920 },
  { month: "Jun", emissions: 1050 },
  { month: "Jul", emissions: 1120 },
  { month: "Aug", emissions: 1100 },
  { month: "Sep", emissions: 1010 },
  { month: "Oct", emissions: 1050 },
  { month: "Nov", emissions: 1120 },
  { month: "Dec", emissions: 1207 },
];

// Category distribution
const categoryDistribution = [
  { name: "Energy", value: 4523, color: "#f59e0b" },
  { name: "Transport", value: 3891, color: "#ef4444" },
  { name: "Building", value: 2307, color: "#22c55e" },
  { name: "Waste", value: 1234, color: "#3b82f6" },
  { name: "Water", value: 892, color: "#8b5cf6" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-xl border border-border rounded-xl p-4 shadow-xl">
        <p className="text-foreground font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()} tCO₂e
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function EmissionCharts() {
  return (
    <div className="space-y-8">
      {/* Main Area Chart - Historical Trends */}
      <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-xl p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
        
        <div className="relative">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Historical Emission Trends
          </h3>
          <p className="text-muted-foreground mb-8">
            Year-over-year carbon emission reduction since baseline (2020)
          </p>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yearlyEmissions}>
                <defs>
                  <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="transportGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 18%)" />
                <XAxis
                  dataKey="year"
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)" }}
                />
                <YAxis
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)" }}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fill="url(#totalGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="energy"
                  name="Energy"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#energyGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="transport"
                  name="Transport"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#transportGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Reduction stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: "Total Reduction", value: "-15.5%", color: "text-emerald-400" },
              { label: "Energy", value: "-16.2%", color: "text-amber-400" },
              { label: "Transport", value: "-7.4%", color: "text-red-400" },
              { label: "Waste", value: "-31.4%", color: "text-blue-400" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-muted/30 border border-border/50">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two column layout for smaller charts */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Monthly Bar Chart */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-xl p-8">
          <h3 className="text-xl font-bold text-foreground mb-2">
            Monthly Emissions (2024)
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Month-by-month carbon footprint tracking
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyEmissions}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 18%)" />
                <XAxis
                  dataKey="month"
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)", fontSize: 12 }}
                />
                <YAxis
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="emissions"
                  name="Emissions"
                  fill="#22c55e"
                  radius={[4, 4, 0, 0]}
                >
                  {monthlyEmissions.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.emissions > 1100 ? "#ef4444" : entry.emissions > 1000 ? "#f59e0b" : "#22c55e"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - Category Distribution */}
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-xl p-8">
          <h3 className="text-xl font-bold text-foreground mb-2">
            Emissions by Category
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Distribution of carbon footprint across sectors
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${Number(value).toLocaleString()} tCO₂e`, ""]}
                  contentStyle={{
                    backgroundColor: "hsl(160, 25%, 8%)",
                    border: "1px solid hsl(160, 20%, 18%)",
                    borderRadius: "12px",
                  }}
                />
                <Legend
                  formatter={(value) => <span className="text-foreground text-sm">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Center stat */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mt-4">
            <div className="text-3xl font-bold text-foreground">12,847</div>
            <div className="text-xs text-muted-foreground">Total tCO₂e</div>
          </div>
        </div>
      </div>

      {/* Projection Chart */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/30 to-teal-950/20 backdrop-blur-xl p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="relative">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            2030 Carbon Neutrality Projection
          </h3>
          <p className="text-muted-foreground mb-8">
            Projected emission reduction pathway to achieve net-zero by 2030
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[
                  { year: "2020", actual: 15200, target: 15200 },
                  { year: "2021", actual: 14500, target: 13867 },
                  { year: "2022", actual: 13800, target: 12533 },
                  { year: "2023", actual: 13200, target: 11200 },
                  { year: "2024", actual: 12847, target: 9867 },
                  { year: "2025", actual: null, target: 8533 },
                  { year: "2026", actual: null, target: 7200 },
                  { year: "2027", actual: null, target: 5867 },
                  { year: "2028", actual: null, target: 4533 },
                  { year: "2029", actual: null, target: 3200 },
                  { year: "2030", actual: null, target: 0 },
                ]}
              >
                <defs>
                  <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 20%, 18%)" />
                <XAxis
                  dataKey="year"
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)" }}
                />
                <YAxis
                  stroke="hsl(160, 10%, 55%)"
                  tick={{ fill: "hsl(160, 10%, 55%)" }}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="target"
                  name="Target Path"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="url(#targetGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="Actual Emissions"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fill="url(#actualGradient)"
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-8 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-muted-foreground">Actual Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-teal-500" style={{ borderTop: "2px dashed #14b8a6" }} />
              <span className="text-muted-foreground">Target Pathway</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
