"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

const TESTIMONIALS = [
  {
    name: "Aarav Mehta",
    role: "Tech Founder · Bangalore",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    rating: 5,
    text: "InfyNest's AI valuation saved me from overpaying by ₹40L on a Whitefield apartment. The investment score nailed it - the property has appreciated exactly as predicted.",
  },
  {
    name: "Priya Sharma",
    role: "Investment Banker · Mumbai",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    rating: 5,
    text: "The luxury catalog is genuinely curated. I've used five property platforms - InfyNest is the only one where the listings actually match the photos and promises.",
  },
  {
    name: "Rohan Iyer",
    role: "NRI Investor · Dubai",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    rating: 5,
    text: "Bought my Goa villa entirely through InfyNest from Dubai. The video walkthroughs, AI scoring and agent communication made it feel like I was right there.",
  },
  {
    name: "Ananya Reddy",
    role: "Doctor · Hyderabad",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    rating: 5,
    text: "Fast, beautiful interface and the EMI calculator with appreciation forecast helped me make a confident decision. Worth every minute spent on the platform.",
  },
  {
    name: "Vikram Kapoor",
    role: "Senior Partner · Delhi",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    rating: 5,
    text: "I run a real-estate fund. InfyNest's investment scores correlate with our internal models 94% of the time. That's frankly remarkable for a public platform.",
  },
  {
    name: "Sneha Patel",
    role: "Architect · Pune",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
    rating: 5,
    text: "The mobile experience is butter smooth. I shortlisted six properties on my commute and the saved-properties dashboard kept everything organized perfectly.",
  },
];

export function Testimonials() {
  return (
    <section className="container py-24 lg:py-32">
      <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
          <Star className="h-3 w-3 fill-current" />
          Loved by 50,000+ investors
        </div>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-luxury">
          Stories from
          <br />
          our community.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Real customers. Real outcomes. Real investments.
        </p>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm hover:shadow-xl hover:shadow-gold-500/10 hover:border-gold-500/30 transition-all"
          >
            <Quote className="absolute -top-2 -right-2 h-24 w-24 text-gold-500/5" />

            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star
                  key={j}
                  className="h-4 w-4 fill-gold-500 text-gold-500"
                />
              ))}
            </div>

            <p className="text-sm text-foreground/90 leading-relaxed">
              &ldquo;{t.text}&rdquo;
            </p>

            <div className="mt-6 pt-6 border-t border-border/60 flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-full bg-cover bg-center ring-2 ring-gold-500/30"
                style={{ backgroundImage: `url(${t.avatar})` }}
              />
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
