"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Maximize2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export interface PropertyCardData {
  id: string;
  slug: string;
  title: string;
  price: number;
  city: string;
  state: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  propertyType: string;
  listingType: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  investmentScore?: number | null;
}

export function PropertyCard({
  property,
  layout = "grid",
  index = 0,
  initiallySaved = false,
  onSavedChange,
}: {
  property: PropertyCardData;
  layout?: "grid" | "list";
  index?: number;
  initiallySaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
}) {
  const [saved, setSaved] = React.useState(initiallySaved);
  const [saving, setSaving] = React.useState(false);
  const [imgIdx, setImgIdx] = React.useState(0);

  React.useEffect(() => setSaved(initiallySaved), [initiallySaved]);

  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saving) return;
    setSaving(true);
    const next = !saved;
    setSaved(next);
    try {
      const res = await fetch(`/api/saved/${property.id}`, {
        method: next ? "POST" : "DELETE",
      });
      if (!res.ok) {
        if (res.status === 401) {
          toast.error("Please sign in to save properties");
        } else {
          toast.error("Could not update saved property");
        }
        setSaved(!next);
        return;
      }
      toast.success(next ? "Saved to favorites" : "Removed from favorites");
      onSavedChange?.(next);
    } catch {
      toast.error("Network error");
      setSaved(!next);
    } finally {
      setSaving(false);
    }
  };

  const isList = layout === "list";
  const mainImage =
    property.images[imgIdx] ?? property.images[0] ?? "/placeholder-property.jpg";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      layout
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500",
        isList && "sm:grid sm:grid-cols-[280px_1fr]",
      )}
    >
      <Link
        href={`/properties/${property.slug}`}
        className="relative block overflow-hidden bg-muted aspect-[4/3] sm:aspect-[4/3]"
        onMouseEnter={() => {
          if (property.images.length > 1)
            setImgIdx((i) => (i + 1) % property.images.length);
        }}
        onMouseLeave={() => setImgIdx(0)}
      >
        <motion.div
          key={imgIdx}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <Image
            src={mainImage}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/30" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {property.isFeatured && (
            <Badge variant="gold" className="shadow-lg">
              <Sparkles className="h-3 w-3 mr-1" />
              Featured
            </Badge>
          )}
          {property.isTrending && (
            <Badge variant="glass" className="shadow-lg">
              <TrendingUp className="h-3 w-3 mr-1" />
              Trending
            </Badge>
          )}
          <Badge variant="glass" className="capitalize">
            {property.listingType.toLowerCase()}
          </Badge>
        </div>

        <button
          onClick={toggleSave}
          aria-label={saved ? "Unsave" : "Save"}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-full backdrop-blur-md transition-all",
            saved
              ? "bg-rose-500 text-white shadow-lg shadow-rose-500/40"
              : "bg-white/20 text-white hover:bg-white/30",
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </button>

        {property.investmentScore != null && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="glass rounded-lg px-3 py-1.5 text-white text-xs flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-gold-300" />
              <span className="font-semibold">AI Score</span>
              <span className="font-bold text-gold-300">
                {property.investmentScore}
              </span>
            </div>
          </div>
        )}

        {property.images.length > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-1">
            {property.images.slice(0, 4).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 w-4 rounded-full transition-all",
                  imgIdx === i ? "bg-white w-6" : "bg-white/40",
                )}
              />
            ))}
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/properties/${property.slug}`}>
              <h3 className="font-semibold text-lg leading-tight line-clamp-1 group-hover:text-gold-500 transition-colors">
                {property.title}
              </h3>
            </Link>
            <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">
                {property.city}, {property.state}
              </span>
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display text-xl font-bold gradient-text">
              {formatPrice(property.price, { compact: true })}
            </div>
            {property.listingType === "RENT" && (
              <div className="text-[10px] text-muted-foreground">/month</div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border/60 pt-3">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" />
            {property.bedrooms} BHK
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" />
            {property.bathrooms} Bath
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4" />
            {property.area} sqft
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function PropertyCardSkeleton({ layout = "grid" }: { layout?: "grid" | "list" }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/60 bg-card overflow-hidden",
        layout === "list" && "sm:grid sm:grid-cols-[280px_1fr]",
      )}
    >
      <div className="aspect-[4/3] bg-muted animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 bg-muted rounded animate-pulse" />
        <div className="h-4 w-1/2 bg-muted rounded animate-pulse" />
        <div className="h-4 w-full bg-muted rounded animate-pulse mt-4" />
      </div>
    </div>
  );
}
