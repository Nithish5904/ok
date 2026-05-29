"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Home,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AnimatedCounter } from "@/components/animated-counter";

const FLOATING_ORBS = [
  { size: 320, x: "5%", y: "10%", color: "from-gold-500/40 to-orange-500/30", delay: 0 },
  { size: 420, x: "75%", y: "15%", color: "from-purple-500/30 to-pink-500/30", delay: 1 },
  { size: 280, x: "60%", y: "70%", color: "from-blue-500/30 to-cyan-500/30", delay: 2 },
  { size: 360, x: "10%", y: "75%", color: "from-emerald-500/30 to-teal-500/20", delay: 1.5 },
];

const STATS = [
  { value: 12450, suffix: "+", label: "Premium Listings" },
  { value: 50, suffix: "+", label: "Cities Covered" },
  { value: 98, suffix: "%", label: "AI Accuracy" },
  { value: 4.9, suffix: "/5", label: "Customer Rating", decimals: 1 },
];

export function Hero() {
  const router = useRouter();
  const heroRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [searchType, setSearchType] = React.useState("SALE");
  const [propertyType, setPropertyType] = React.useState("ALL");
  const [city, setCity] = React.useState("");
  const [query, setQuery] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (query) params.set("q", query);
    if (searchType) params.set("listingType", searchType);
    if (propertyType && propertyType !== "ALL")
      params.set("propertyType", propertyType);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden -mt-16 pt-16"
    >
      {/* Animated background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30"
      >
        {/* Floating orbs */}
        {FLOATING_ORBS.map((orb, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-3xl bg-gradient-to-br ${orb.color}`}
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
            }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: orb.delay,
            }}
          />
        ))}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/50 to-background" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="container relative z-10 py-20 lg:py-28"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="glass"
              className="px-4 py-1.5 text-xs uppercase tracking-[0.2em] mb-8"
            >
              <Sparkles className="h-3 w-3 mr-2 text-gold-500" />
              AI-Powered · India's Premium Property Platform
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-balance"
          >
            Find your{" "}
            <span className="relative inline-block">
              <span className="relative z-10 gradient-text">next address</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                className="absolute bottom-1 left-0 h-3 w-full bg-gold-500/20 -z-0 origin-left"
              />
            </span>
            <br />
            <span className="text-foreground/90">
              with intelligence.
            </span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
          >
            Discover, valuate and invest in premium properties across India.
            Powered by AI-driven insights, real-time market intelligence and a
            curated luxury catalog.
          </motion.p>

          {/* AI Search bar */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 mx-auto max-w-4xl"
          >
            <div className="glass-strong rounded-2xl p-2 shadow-2xl shadow-gold-500/10">
              <div className="flex gap-1 mb-2">
                {[
                  { v: "SALE", l: "Buy" },
                  { v: "RENT", l: "Rent" },
                ].map((opt) => (
                  <button
                    key={opt.v}
                    type="button"
                    onClick={() => setSearchType(opt.v)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      searchType === opt.v
                        ? "bg-gold-500 text-black shadow-md"
                        : "hover:bg-foreground/5"
                    }`}
                  >
                    {opt.l}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_auto] gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search luxury villa, apartment in Bandra…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-9 border-0 bg-background/50"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                  <Input
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="pl-9 border-0 bg-background/50"
                  />
                </div>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="border-0 bg-background/50">
                    <Home className="h-4 w-4 text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Types</SelectItem>
                    <SelectItem value="APARTMENT">Apartment</SelectItem>
                    <SelectItem value="VILLA">Villa</SelectItem>
                    <SelectItem value="HOUSE">House</SelectItem>
                    <SelectItem value="PENTHOUSE">Penthouse</SelectItem>
                    <SelectItem value="PLOT">Plot</SelectItem>
                    <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="submit" variant="luxury" size="lg" className="px-8">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>

            {/* Quick suggestions */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-muted-foreground">Trending:</span>
              {["Mumbai Penthouses", "Bangalore Villas", "Goa Beach Homes", "Delhi NCR"].map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      const [c] = s.split(" ");
                      setCity(c);
                    }}
                    className="px-3 py-1 rounded-full border border-border/50 bg-background/40 backdrop-blur hover:border-gold-500/50 hover:bg-gold-500/5 transition-all"
                  >
                    {s}
                  </button>
                ),
              )}
            </div>
          </motion.form>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button asChild variant="luxury" size="xl">
              <Link href="/properties">
                Explore Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link href="/valuation">
                <Sparkles className="h-4 w-4" />
                Try AI Valuation
              </Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                    duration={2}
                  />
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <div className="h-10 w-6 rounded-full border-2 border-current/30 flex items-start justify-center pt-1.5">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-1.5 w-1 rounded-full bg-current"
            />
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
