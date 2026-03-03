import { Suspense } from "react";
import {
  Leaf,
  Zap,
  Car,
  Trash2,
  Droplets,
  Building2,
  Utensils,
  TrendingDown,
  Target,
  BarChart3,
} from "lucide-react";
import Earth3D from "@/react-app/components/Earth3D";
import MetricCard from "@/react-app/components/MetricCard";
import CategorySection from "@/react-app/components/CategorySection";
import Navigation from "@/react-app/components/Navigation";
import EmissionCharts from "@/react-app/components/EmissionCharts";

const metrics = [
  {
    title: "Total Carbon Footprint",
    value: "12,847",
    unit: "tCO₂e/year",
    change: -8.2,
    icon: Leaf,
    color: "green" as const,
  },
  {
    title: "Energy Consumption",
    value: "4,523",
    unit: "tCO₂e/year",
    change: -12.5,
    icon: Zap,
    color: "amber" as const,
  },
  {
    title: "Transportation",
    value: "3,891",
    unit: "tCO₂e/year",
    change: 2.3,
    icon: Car,
    color: "red" as const,
  },
  {
    title: "Waste Management",
    value: "1,234",
    unit: "tCO₂e/year",
    change: -15.8,
    icon: Trash2,
    color: "blue" as const,
  },
  {
    title: "Water Usage",
    value: "892",
    unit: "tCO₂e/year",
    change: -5.2,
    icon: Droplets,
    color: "purple" as const,
  },
  {
    title: "Building Operations",
    value: "2,307",
    unit: "tCO₂e/year",
    change: -3.1,
    icon: Building2,
    color: "green" as const,
  },
];

const energyData = [
  { name: "Electricity", value: 2850, percentage: 63 },
  { name: "Natural Gas (Heating)", value: 980, percentage: 22 },
  { name: "Cooling Systems", value: 520, percentage: 11 },
  { name: "Renewable Sources", value: 173, percentage: 4 },
];

const transportData = [
  { name: "Student Commute", value: 1750, percentage: 45 },
  { name: "Staff Commute", value: 890, percentage: 23 },
  { name: "Campus Vehicles", value: 650, percentage: 17 },
  { name: "Air Travel", value: 420, percentage: 11 },
  { name: "Delivery & Logistics", value: 181, percentage: 4 },
];

const wasteData = [
  { name: "Landfill Waste", value: 580, percentage: 47 },
  { name: "Recycling Processing", value: 320, percentage: 26 },
  { name: "Food Waste", value: 234, percentage: 19 },
  { name: "Hazardous Waste", value: 100, percentage: 8 },
];

const waterData = [
  { name: "Treatment & Pumping", value: 450, percentage: 50 },
  { name: "Heating Water", value: 285, percentage: 32 },
  { name: "Irrigation", value: 157, percentage: 18 },
];

const buildingData = [
  { name: "HVAC Systems", value: 1150, percentage: 50 },
  { name: "Lighting", value: 580, percentage: 25 },
  { name: "Equipment & Appliances", value: 370, percentage: 16 },
  { name: "Maintenance", value: 207, percentage: 9 },
];

const foodData = [
  { name: "Food Production & Supply", value: 620, percentage: 55 },
  { name: "Kitchen Operations", value: 290, percentage: 26 },
  { name: "Refrigeration", value: 215, percentage: 19 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/20 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section id="overview" className="relative min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
              <Leaf className="w-4 h-4" />
              <span>Campus Sustainability Initiative 2024</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-foreground">Quantifying</span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Carbon Footprint
              </span>
              <br />
              <span className="text-foreground">for a</span>{" "}
              <span className="text-emerald-400">Greener</span>
              <br />
              <span className="text-foreground">Campus</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              A data-driven approach to measure, monitor, and minimize carbon
              emissions across campus operations — from energy consumption to
              transportation and beyond.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all hover:scale-105">
                View Full Report
              </button>
              <button className="px-8 py-4 rounded-xl border border-border bg-card/50 backdrop-blur text-foreground font-semibold hover:bg-card transition-all hover:scale-105">
                Download Data
              </button>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 mb-1">
                  <TrendingDown className="w-5 h-5" />
                  <span className="text-2xl font-bold">8.2%</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Reduction this year
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-teal-400 mb-1">
                  <Target className="w-5 h-5" />
                  <span className="text-2xl font-bold">2030</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Carbon neutral goal
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-cyan-400 mb-1">
                  <BarChart3 className="w-5 h-5" />
                  <span className="text-2xl font-bold">6</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Categories tracked
                </p>
              </div>
            </div>
          </div>

          {/* Right - 3D Earth */}
          <div className="relative h-[500px] lg:h-[600px]">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin" />
                </div>
              }
            >
              <Earth3D />
            </Suspense>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-sm">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Metrics Overview */}
      <section id="metrics" className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Emission Overview
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-time tracking of carbon emissions across all campus
              operations. Each metric represents annual CO₂ equivalent emissions
              in tonnes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section id="trends" className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Emission Trends & Analytics
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Interactive visualizations tracking our progress toward carbon neutrality
              with historical data and future projections.
            </p>
          </div>

          <EmissionCharts />
        </div>
      </section>

      {/* Detailed Category Sections */}
      <section id="breakdown" className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Detailed Breakdown
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive analysis of emissions by category with subcategory
              breakdowns
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <CategorySection
              title="Energy Consumption"
              description="Power generation and energy usage across campus facilities"
              icon={Zap}
              totalEmissions="4,523"
              data={energyData}
              color="#f59e0b"
            />
            <CategorySection
              title="Transportation"
              description="Commuting, campus vehicles, and business travel"
              icon={Car}
              totalEmissions="3,891"
              data={transportData}
              color="#ef4444"
            />
            <CategorySection
              title="Waste Management"
              description="Disposal, recycling, and waste processing emissions"
              icon={Trash2}
              totalEmissions="1,234"
              data={wasteData}
              color="#3b82f6"
            />
            <CategorySection
              title="Water Usage"
              description="Water treatment, pumping, and heating operations"
              icon={Droplets}
              totalEmissions="892"
              data={waterData}
              color="#8b5cf6"
            />
            <CategorySection
              title="Building Operations"
              description="HVAC, lighting, and facility maintenance"
              icon={Building2}
              totalEmissions="2,307"
              data={buildingData}
              color="#22c55e"
            />
            <CategorySection
              title="Food Services"
              description="Campus dining, food production, and storage"
              icon={Utensils}
              totalEmissions="1,125"
              data={foodData}
              color="#ec4899"
            />
          </div>
        </div>
      </section>

      {/* Carbon Neutrality Progress */}
      <section id="progress" className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/50 to-teal-950/30 backdrop-blur-xl p-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Path to Carbon Neutrality
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Our comprehensive sustainability roadmap aims to achieve
                  carbon neutrality by 2030. Through strategic investments in
                  renewable energy, efficient transportation, and waste
                  reduction programs, we're making measurable progress every
                  year.
                </p>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-foreground font-medium">
                        Overall Progress
                      </span>
                      <span className="text-emerald-400 font-bold">42%</span>
                    </div>
                    <div className="h-4 rounded-full bg-muted/50 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000"
                        style={{ width: "42%" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <div className="text-2xl font-bold text-emerald-400">
                        2020
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Baseline Year
                      </div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-teal-500/10 border border-teal-500/20">
                      <div className="text-2xl font-bold text-teal-400">
                        2024
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Current Year
                      </div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                      <div className="text-2xl font-bold text-cyan-400">
                        2030
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Target Year
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    label: "Solar Panels Installed",
                    value: "2,400+",
                    color: "text-amber-400",
                  },
                  {
                    label: "EV Charging Stations",
                    value: "85",
                    color: "text-blue-400",
                  },
                  {
                    label: "Trees Planted",
                    value: "5,000+",
                    color: "text-emerald-400",
                  },
                  {
                    label: "LED Lights Converted",
                    value: "98%",
                    color: "text-cyan-400",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur"
                  >
                    <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-lg text-foreground">
                GreenCampus
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 Campus Sustainability Office. Building a greener future
              together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
