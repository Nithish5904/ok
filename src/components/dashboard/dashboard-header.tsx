"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function DashboardHeader({
  firstName,
  lastName,
  email,
  imageUrl,
}: {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
  imageUrl?: string | null;
}) {
  const name = [firstName, lastName].filter(Boolean).join(" ") || email;
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card to-muted/40 p-8"
    >
      <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="h-16 w-16 rounded-2xl ring-2 ring-gold-500/30 object-cover"
            />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-300 ring-2 ring-gold-500/30 flex items-center justify-center text-black font-bold text-xl">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {greeting}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {firstName ?? name.split(" ")[0]}
            </h1>
            <div className="text-sm text-muted-foreground">{email}</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="luxury">
            <Link href="/valuation">
              <Sparkles className="h-4 w-4" />
              AI Valuation
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/properties">Browse Properties</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
