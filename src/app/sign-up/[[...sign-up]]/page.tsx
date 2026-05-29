"use client";

import { SignUp } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Building2, Check } from "lucide-react";

const PERKS = [
  "AI-powered property valuation",
  "Save & track unlimited properties",
  "Personalized investment recommendations",
  "Priority access to new listings",
];

export default function SignUpPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 overflow-hidden">
      {/* Left form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-gradient-mesh order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <SignUp
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-card/80 backdrop-blur-xl shadow-2xl border border-border/50",
              },
            }}
          />
        </motion.div>
      </div>

      {/* Right branding */}
      <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-gold-700 text-primary-foreground p-12 overflow-hidden order-1 lg:order-2">
        <div className="absolute inset-0 opacity-30 noise-bg" />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold-500/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse [animation-delay:2s]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 max-w-md space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-gold-300 shadow-lg shadow-gold-500/40">
              <Building2 className="h-6 w-6 text-black" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <div className="font-display text-2xl font-bold">InfyNest</div>
              <div className="text-[10px] tracking-[0.25em] opacity-70">
                LUXURY · AI · REAL ESTATE
              </div>
            </div>
          </div>

          <h1 className="font-display text-5xl font-bold leading-tight">
            Start your <span className="gradient-text">journey</span> today
          </h1>
          <p className="text-lg opacity-80">
            Join thousands of investors discovering premium properties with
            AI-powered insights.
          </p>

          <ul className="space-y-3 pt-4">
            {PERKS.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/20 ring-1 ring-gold-500/40">
                  <Check className="h-3 w-3 text-gold-300" strokeWidth={3} />
                </span>
                <span className="text-sm">{p}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
