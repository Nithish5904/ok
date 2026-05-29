"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Building2,
  CalendarDays,
  Home,
  Loader2,
  MapPin,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { AnimatedCounter } from "@/components/animated-counter";
import { formatPrice } from "@/lib/utils";
import type { ValuationResult } from "@/lib/valuation";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CITIES = [
  "Mumbai",
  "Bangalore",
  "Delhi",
  "Gurgaon",
  "Noida",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Kochi",
  "Goa",
  "Chandigarh",
  "Lucknow",
];

export function ValuationStudio() {
  const [city, setCity] = React.useState("Mumbai");
  const [area, setArea] = React.useState(1200);
  const [bhk, setBhk] = React.useState(3);
  const [age, setAge] = React.useState(2);

  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<ValuationResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulated processing delay for AI feel
      await new Promise((r) => setTimeout(r, 900));
      const res = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, area, bhk, age }),
      });
      if (!res.ok) {
        toast.error("Valuation failed");
        return;
      }
      const data: ValuationResult = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  // Chart data: 10-year projection
  const chartData = React.useMemo(() => {
    if (!result) return [];
    const data = [];
    for (let y = 0; y <= 10; y++) {
      data.push({
        year: `Y${y}`,
        value: Math.round(
          result.estimatedValue *
            Math.pow(1 + result.appreciationForecast / 100, y),
        ),
      });
    }
    return data;
  }, [result]);

  return (
    <div className="relative overflow-hidden">
      {/* Animated bg */}
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gold-500/20 blur-3xl animate-pulse [animation-delay:2s]" />
      </div>

      <div className="container py-12 lg:py-16">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <Brain className="h-3 w-3" />
            AI Valuation Engine
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-luxury text-balance">
            What's your property
            <br />
            really worth?
          </h1>
          <p className="mt-4 text-muted-foreground">
            Enter property details to get an instant valuation, 10-year
            appreciation forecast, rental yield and a 0-100 investment score —
            all powered by our AI engine.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          {/* Input form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <GlassCard className="p-6 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="city" className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold-500" />
                  City
                </Label>
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger id="city">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="area" className="flex items-center gap-1.5">
                    <Home className="h-3.5 w-3.5 text-gold-500" />
                    Built-up Area
                  </Label>
                  <span className="text-sm font-semibold">{area} sqft</span>
                </div>
                <Slider
                  min={300}
                  max={6000}
                  step={50}
                  value={[area]}
                  onValueChange={(v) => setArea(v[0])}
                />
                <Input
                  type="number"
                  min={300}
                  max={6000}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-gold-500" />
                  Configuration (BHK)
                </Label>
                <div className="grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setBhk(n)}
                      className={`h-10 rounded-lg text-sm font-medium border transition-all ${
                        bhk === n
                          ? "bg-primary text-primary-foreground border-primary shadow"
                          : "border-border hover:bg-accent"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-gold-500" />
                    Property Age
                  </Label>
                  <span className="text-sm font-semibold">
                    {age === 0 ? "New" : `${age} years`}
                  </span>
                </div>
                <Slider
                  min={0}
                  max={30}
                  step={1}
                  value={[age]}
                  onValueChange={(v) => setAge(v[0])}
                />
              </div>

              <Button
                type="submit"
                variant="luxury"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Get AI Valuation
                  </>
                )}
              </Button>

              <p className="text-[11px] text-muted-foreground text-center">
                Estimates are based on city averages, BHK premiums and
                depreciation curves. Use as a starting point, not the final word.
              </p>
            </GlassCard>
          </motion.form>

          {/* Results */}
          <div className="min-h-[600px]">
            <AnimatePresence mode="wait">
              {loading && !result ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <div className="relative h-32 w-32 mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border-2 border-dashed border-gold-500/30"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-3 rounded-full border-2 border-dashed border-purple-500/30"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Brain className="h-10 w-10 text-gold-500" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-semibold">
                    Crunching the numbers...
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    Analyzing 40+ market signals
                  </p>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Hero result */}
                  <GlassCard className="relative overflow-hidden p-8">
                    <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gold-500/30 blur-3xl" />
                    <div className="relative">
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Estimated Property Value
                      </div>
                      <div className="mt-2 font-display text-5xl sm:text-6xl font-bold gradient-text">
                        <AnimatedCounter
                          value={result.estimatedValue}
                          prefix="₹"
                          duration={1.5}
                        />
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        ≈ {formatPrice(result.estimatedValue, { compact: true })} ·{" "}
                        ₹{result.pricePerSqft.toLocaleString("en-IN")}/sqft
                      </div>
                    </div>
                  </GlassCard>

                  {/* Metric cards */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Metric
                      label="Appreciation"
                      value={`+${result.appreciationForecast}%`}
                      sub="per year"
                      icon={TrendingUp}
                      color="emerald"
                      delay={0.1}
                    />
                    <Metric
                      label="Rental Yield"
                      value={`${result.rentalYield}%`}
                      sub={`≈ ${formatPrice(result.monthlyRent, { compact: true })}/mo`}
                      icon={Wallet}
                      color="blue"
                      delay={0.2}
                    />
                    <Metric
                      label="Investment Score"
                      value={`${result.investmentScore}`}
                      sub="out of 100"
                      icon={Brain}
                      color="purple"
                      delay={0.3}
                      big
                    />
                  </div>

                  {/* 10y forecast chart */}
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-display text-xl font-semibold">
                          10-Year Appreciation Forecast
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Based on city growth dynamics & historical curves
                        </p>
                      </div>
                    </div>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="value" x1="0" y1="0" x2="0" y2="1">
                              <stop
                                offset="5%"
                                stopColor="#d4961f"
                                stopOpacity={0.4}
                              />
                              <stop
                                offset="95%"
                                stopColor="#d4961f"
                                stopOpacity={0}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="hsl(var(--border))"
                            opacity={0.3}
                          />
                          <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                          <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickFormatter={(v) =>
                              `${(v / 10_000_000).toFixed(1)}Cr`
                            }
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--popover))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: 12,
                            }}
                            formatter={(v: number) => [
                              formatPrice(v, { compact: true }),
                              "Value",
                            ]}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#d4961f"
                            strokeWidth={2.5}
                            fill="url(#value)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-muted/50 p-3">
                        <div className="text-xs text-muted-foreground">5-yr value</div>
                        <div className="font-semibold gradient-text">
                          {formatPrice(result.fiveYearValue, { compact: true })}
                        </div>
                      </div>
                      <div className="rounded-xl bg-muted/50 p-3">
                        <div className="text-xs text-muted-foreground">10-yr value</div>
                        <div className="font-semibold gradient-text">
                          {formatPrice(result.tenYearValue, { compact: true })}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center py-20"
                >
                  <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-gold-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                    <Sparkles className="h-10 w-10 text-gold-500" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">
                    Your AI valuation appears here
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-md">
                    Fill in the property details on the left and we'll
                    instantly generate a comprehensive valuation report.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
  icon: Icon,
  color,
  big,
  delay = 0,
}: {
  label: string;
  value: string;
  sub: string;
  icon: typeof Brain;
  color: "emerald" | "blue" | "purple";
  big?: boolean;
  delay?: number;
}) {
  const colorMap = {
    emerald: "from-emerald-500/20 to-teal-500/20 text-emerald-400 ring-emerald-500/30",
    blue: "from-blue-500/20 to-cyan-500/20 text-blue-400 ring-blue-500/30",
    purple: "from-purple-500/20 to-pink-500/20 text-purple-400 ring-purple-500/30",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <GlassCard className={`p-5 ring-1 ${colorMap[color].split(" ").pop()}`}>
        <div
          className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-xs text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div
          className={`mt-1 font-display font-bold ${big ? "text-4xl" : "text-2xl"}`}
        >
          {value}
        </div>
        <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
      </GlassCard>
    </motion.div>
  );
}
