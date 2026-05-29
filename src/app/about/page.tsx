"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Building2,
  Compass,
  Globe,
  Heart,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { GlassCard } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust First",
    desc: "Every listing is verified. Every number has a source. We won't recommend what we wouldn't buy ourselves.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Brain,
    title: "AI-Native",
    desc: "We don't bolt AI onto a dated platform. Every feature is designed around intelligent recommendations.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Heart,
    title: "Customer Obsessed",
    desc: "From the first scroll to closing day, we obsess over making the journey effortless and joyful.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: Trophy,
    title: "Quality over Volume",
    desc: "We curate. We don't dump 10 million listings. We bring you the few that actually matter for your portfolio.",
    color: "from-gold-500 to-orange-500",
  },
];

const MILESTONES = [
  { year: "2024 Q1", title: "Founded", desc: "Started in a Bangalore garage" },
  { year: "2024 Q3", title: "AI Engine v1", desc: "Trained on 2M+ transactions" },
  { year: "2025 Q1", title: "10K listings", desc: "Across 50+ Indian cities" },
  { year: "2025 Q3", title: "₹1000 Cr GMV", desc: "Properties transacted via platform" },
  { year: "2026", title: "Pan-India Launch", desc: "Expanding to tier-2 cities" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-gradient-conic from-gold-500/20 via-purple-500/20 to-blue-500/20 blur-3xl"
          />
        </div>
        <div className="container relative">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 text-gold-500 text-xs font-medium uppercase tracking-[0.2em] mb-6">
              <Sparkles className="h-3 w-3" />
              About InfyNest
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight gradient-text-luxury text-balance">
              We're rewriting how
              <br />
              India invests in real estate.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              InfyNest pairs a hand-curated luxury catalog with the most
              accurate AI valuation engine in the country. Built by ex-engineers
              from Google, Razorpay and ANAROCK who got tired of guessing.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { value: 12450, suffix: "+", label: "Premium properties" },
            { value: 50000, suffix: "+", label: "Happy customers" },
            { value: 2400000, suffix: "+", label: "Data points analyzed" },
            { value: 98, suffix: "%", label: "Forecast accuracy" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-4xl lg:text-5xl font-bold gradient-text">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container py-24">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-text-luxury">
            What we stand for.
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <GlassCard className="p-6 h-full">
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${v.color}`}
                >
                  <v.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container py-24">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <Compass className="h-3 w-3" />
            Our journey
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-text-luxury">
            From a garage to pan-India.
          </h2>
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/30 to-transparent" />
          {MILESTONES.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex items-center mb-12 ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <GlassCard
                className={`w-[calc(50%-2rem)] p-5 ${i % 2 === 0 ? "" : ""}`}
              >
                <div className="text-xs font-semibold text-gold-500 uppercase tracking-wider">
                  {m.year}
                </div>
                <div className="font-display text-lg font-semibold mt-1">
                  {m.title}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {m.desc}
                </div>
              </GlassCard>
              <div className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-gold-500 ring-4 ring-background shadow-lg" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
