"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, TrendingUp, Wallet } from "lucide-react";

export function InvestmentScoreCard({
  score,
  appreciation,
  rentalYield,
}: {
  score: number;
  appreciation?: number | null;
  rentalYield?: number | null;
}) {
  const ringRef = React.useRef<SVGCircleElement>(null);
  const circumference = 2 * Math.PI * 64;
  const dashOffset = circumference - (score / 100) * circumference;

  const verdict =
    score >= 80
      ? "Excellent investment"
      : score >= 65
        ? "Strong opportunity"
        : score >= 50
          ? "Decent potential"
          : "Needs review";

  const verdictColor =
    score >= 80
      ? "text-emerald-400"
      : score >= 65
        ? "text-gold-400"
        : score >= 50
          ? "text-blue-400"
          : "text-rose-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl border border-gold-500/30 bg-gradient-to-br from-primary via-primary/95 to-gold-700 text-primary-foreground p-6"
    >
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gold-500/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="relative flex items-start justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 text-[10px] font-semibold uppercase tracking-widest border border-gold-500/30">
            <Sparkles className="h-2.5 w-2.5" />
            AI Analysis
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold">
            Investment Score
          </h3>
          <p className={`mt-1 text-sm font-medium ${verdictColor}`}>
            {verdict}
          </p>
        </div>
        <Brain className="h-6 w-6 text-gold-400/70" />
      </div>

      <div className="relative mt-6 flex items-center justify-center">
        <svg width={160} height={160} viewBox="0 0 160 160" className="-rotate-90">
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle
            cx="80"
            cy="80"
            r="64"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="12"
            fill="none"
          />
          <motion.circle
            ref={ringRef}
            cx="80"
            cy="80"
            r="64"
            stroke="url(#scoreGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: dashOffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="font-display text-5xl font-bold gradient-text"
          >
            {score}
          </motion.div>
          <div className="text-xs opacity-70">/100</div>
        </div>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/5 backdrop-blur border border-white/10 p-3">
          <div className="flex items-center gap-1.5 text-xs opacity-70">
            <TrendingUp className="h-3 w-3" />
            Appreciation
          </div>
          <div className="mt-1 font-semibold text-lg text-emerald-300">
            {appreciation != null ? `+${appreciation}%` : "—"}
            <span className="text-xs opacity-70 ml-1">/yr</span>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 backdrop-blur border border-white/10 p-3">
          <div className="flex items-center gap-1.5 text-xs opacity-70">
            <Wallet className="h-3 w-3" />
            Rental Yield
          </div>
          <div className="mt-1 font-semibold text-lg text-blue-300">
            {rentalYield != null ? `${rentalYield}%` : "—"}
            <span className="text-xs opacity-70 ml-1">/yr</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
