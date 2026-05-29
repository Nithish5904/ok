"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="container py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-br from-primary via-primary to-gold-700 p-10 lg:p-16 text-primary-foreground shadow-2xl shadow-gold-500/20"
      >
        {/* Animated bg elements */}
        <div className="absolute inset-0 opacity-30 noise-bg" />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold-500/30 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"
        />

        <div className="relative max-w-3xl">
          <Sparkles className="h-10 w-10 text-gold-300 mb-6" />
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Your dream property
            <br />
            is one click away.
          </h2>
          <p className="mt-6 text-lg opacity-90 max-w-xl">
            Join 50,000+ smart investors who trust InfyNest for their next
            property decision. Start with a free AI valuation today.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="xl" className="bg-white text-primary hover:bg-white/90">
              <Link href="/sign-up">
                Create free account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="glass">
              <Link href="/properties">Browse Properties</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
