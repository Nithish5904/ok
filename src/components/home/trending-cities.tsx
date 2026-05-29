"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

interface City {
  name: string;
  count: number;
  growth: number;
  image: string;
  tagline: string;
}

const CITIES: City[] = [
  {
    name: "Mumbai",
    count: 3245,
    growth: 8.5,
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1200&q=80",
    tagline: "Maximum city",
  },
  {
    name: "Bangalore",
    count: 2891,
    growth: 9.2,
    image:
      "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?w=1200&q=80",
    tagline: "Silicon valley",
  },
  {
    name: "Gurgaon",
    count: 1872,
    growth: 8.8,
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80",
    tagline: "Millennium city",
  },
  {
    name: "Pune",
    count: 1654,
    growth: 8.2,
    image:
      "https://images.unsplash.com/photo-1538484348464-c3a3a644ce5d?w=1200&q=80",
    tagline: "Cultural capital",
  },
  {
    name: "Hyderabad",
    count: 1432,
    growth: 9.5,
    image:
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1200&q=80",
    tagline: "City of pearls",
  },
  {
    name: "Goa",
    count: 678,
    growth: 9.0,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80",
    tagline: "Tropical haven",
  },
];

export function TrendingCities() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="container">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <TrendingUp className="h-3 w-3" />
            Trending Now
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-luxury">
            Cities on the rise.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Where India's smartest investors are looking right now.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CITIES.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link
                href={`/properties?city=${encodeURIComponent(city.name)}`}
                className="block relative overflow-hidden rounded-2xl aspect-[3/4] shadow-lg hover:shadow-2xl hover:shadow-gold-500/20 transition-all duration-500"
              >
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  sizes="(max-width:768px) 50vw, 16vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-gold-500/40 via-transparent to-transparent" />

                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">
                  <TrendingUp className="h-2.5 w-2.5" />+{city.growth}%
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                  <div className="flex items-center gap-1 text-[10px] tracking-widest uppercase opacity-80 mb-1">
                    <MapPin className="h-2.5 w-2.5" />
                    {city.tagline}
                  </div>
                  <div className="font-display text-xl font-bold flex items-center justify-between">
                    {city.name}
                    <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </div>
                  <div className="text-xs opacity-80 mt-0.5">
                    {city.count.toLocaleString()} properties
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
