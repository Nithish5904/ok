"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, staggerContainer } from "@/components/scroll-reveal";
import { PropertyCard, type PropertyCardData } from "@/components/property-card";

export function FeaturedProperties({
  properties,
}: {
  properties: PropertyCardData[];
}) {
  if (!properties.length) return null;

  return (
    <section className="container py-24 lg:py-32">
      <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 text-gold-500 text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <Sparkles className="h-3 w-3" />
            Featured Listings
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-luxury text-balance">
            Curated for the
            <br />
            discerning few.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            A handpicked selection of India's most exclusive residences,
            verified by our experts and scored by AI.
          </p>
        </div>
        <Button variant="outline" size="lg" asChild>
          <Link href="/properties">
            View all properties
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </ScrollReveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {properties.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
