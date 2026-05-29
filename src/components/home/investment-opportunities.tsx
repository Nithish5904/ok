"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CircleDollarSign,
  LineChart,
  Sparkles,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { AnimatedCounter } from "@/components/animated-counter";

const FEATURES = [
  {
    icon: Brain,
    title: "AI Valuation Engine",
    desc: "Get instant property valuations powered by ML models trained on 2M+ Indian transactions.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: LineChart,
    title: "Appreciation Forecast",
    desc: "5 & 10-year projections based on city dynamics, infrastructure and historical curves.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Target,
    title: "Investment Score",
    desc: "Single 0-100 score combining yield, growth and depreciation signals at a glance.",
    color: "from-rose-500 to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Rental Yield Analysis",
    desc: "Real-time rental yield by location and BHK with break-even calculations.",
    color: "from-cyan-500 to-blue-500",
  },
];

const HIGHLIGHTS = [
  { value: 12.4, suffix: "%", label: "Avg. annual ROI" },
  { value: 2_400_000, suffix: "+", label: "Data points analyzed", prefix: "" },
  { value: 98, suffix: "%", label: "Forecast accuracy" },
];

export function InvestmentOpportunities() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-gold-500/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-purple-500/10 via-transparent to-transparent blur-3xl" />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
              <CircleDollarSign className="h-3 w-3" />
              Investment Intelligence
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-luxury text-balance">
              Invest with the
              <br />
              power of <span className="gradient-text">AI</span>.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-xl">
              Stop guessing. Start investing with confidence backed by data.
              InfyNest's proprietary AI evaluates every property across 40+
              signals before recommending it to you.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {HIGHLIGHTS.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur p-4"
                >
                  <div className="font-display text-2xl font-bold gradient-text">
                    <AnimatedCounter value={h.value} suffix={h.suffix} />
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1">
                    {h.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="luxury" size="lg">
                <Link href="/valuation">
                  <Sparkles className="h-4 w-4" />
                  Try AI Valuation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/properties?sort=score">
                  Top Investments
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>

          {/* Right - feature cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={i % 2 === 0 ? "sm:mt-12" : ""}
              >
                <GlassCard className="p-6 h-full hover:border-gold-500/30 transition-colors group">
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <f.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
