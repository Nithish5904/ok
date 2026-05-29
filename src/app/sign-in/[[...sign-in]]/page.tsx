"use client";

import { SignIn } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Building2, Sparkles } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 overflow-hidden">
      {/* Left - branding */}
      <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-gold-700 text-primary-foreground p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-30 noise-bg" />
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold-500/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse [animation-delay:2s]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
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
            Welcome back to <span className="gradient-text">InfyNest</span>
          </h1>
          <p className="text-lg opacity-80">
            Sign in to access your saved properties, AI valuations and
            personalized investment recommendations.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-6">
            {[
              { v: "12K+", l: "Properties" },
              { v: "50+", l: "Cities" },
              { v: "98%", l: "Accuracy" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl font-bold gradient-text">
                  {s.v}
                </div>
                <div className="text-xs opacity-70">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right - form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-gradient-mesh">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold-500" />
            <span className="text-sm font-medium gradient-text">
              Welcome back to InfyNest
            </span>
          </div>
          <SignIn
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-card/80 backdrop-blur-xl shadow-2xl border border-border/50",
              },
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
