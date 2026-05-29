"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownAZ,
  Filter,
  Grid3x3,
  LayoutList,
  Loader2,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  PropertyCard,
  PropertyCardSkeleton,
  type PropertyCardData,
} from "@/components/property-card";
import { cn, formatPrice } from "@/lib/utils";

interface ApiResponse {
  items: PropertyCardData[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

const PROPERTY_TYPES = [
  { v: "ALL", l: "All Types" },
  { v: "APARTMENT", l: "Apartment" },
  { v: "VILLA", l: "Villa" },
  { v: "HOUSE", l: "House" },
  { v: "PENTHOUSE", l: "Penthouse" },
  { v: "PLOT", l: "Plot" },
  { v: "COMMERCIAL", l: "Commercial" },
  { v: "OFFICE", l: "Office" },
  { v: "STUDIO", l: "Studio" },
];

const SORT_OPTIONS = [
  { v: "newest", l: "Newest first" },
  { v: "price_low", l: "Price: low to high" },
  { v: "price_high", l: "Price: high to low" },
  { v: "score", l: "Top investment score" },
  { v: "area", l: "Largest area" },
];

const BEDROOMS = ["any", "1", "2", "3", "4", "5+"];

const PRICE_RANGE_MAX = 100_000_000; // 10 Cr

export function PropertiesExplorer() {
  const router = useRouter();
  const sp = useSearchParams();

  const [layout, setLayout] = React.useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = React.useState(false);

  const [query, setQuery] = React.useState(sp.get("q") ?? "");
  const [city, setCity] = React.useState(sp.get("city") ?? "");
  const [propertyType, setPropertyType] = React.useState(
    sp.get("propertyType") ?? "ALL",
  );
  const [listingType, setListingType] = React.useState(
    sp.get("listingType") ?? "ANY",
  );
  const [bedrooms, setBedrooms] = React.useState(sp.get("bedrooms") ?? "any");
  const [priceRange, setPriceRange] = React.useState<[number, number]>([
    Number(sp.get("minPrice") ?? 0),
    Number(sp.get("maxPrice") ?? PRICE_RANGE_MAX),
  ]);
  const [sort, setSort] = React.useState(sp.get("sort") ?? "newest");
  const [page, setPage] = React.useState(Number(sp.get("page") ?? 1));

  const [data, setData] = React.useState<ApiResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  const buildParams = React.useCallback(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (city) params.set("city", city);
    if (propertyType && propertyType !== "ALL")
      params.set("propertyType", propertyType);
    if (listingType && listingType !== "ANY")
      params.set("listingType", listingType);
    if (bedrooms && bedrooms !== "any") params.set("bedrooms", bedrooms);
    if (priceRange[0] > 0) params.set("minPrice", String(priceRange[0]));
    if (priceRange[1] < PRICE_RANGE_MAX)
      params.set("maxPrice", String(priceRange[1]));
    if (sort && sort !== "newest") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    return params;
  }, [query, city, propertyType, listingType, bedrooms, priceRange, sort, page]);

  // Fetch results whenever filters change (debounced)
  React.useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const params = buildParams();
        const res = await fetch(`/api/properties?${params.toString()}`, {
          signal: ctrl.signal,
        });
        if (res.ok) {
          const json: ApiResponse = await res.json();
          setData(json);
        }
      } catch {
        // ignore aborts
      } finally {
        setLoading(false);
      }
      // Update URL without navigation
      const params = buildParams();
      const url = params.toString() ? `/properties?${params.toString()}` : "/properties";
      window.history.replaceState(null, "", url);
    }, 300);
    return () => {
      ctrl.abort();
      clearTimeout(t);
    };
  }, [buildParams]);

  const reset = () => {
    setQuery("");
    setCity("");
    setPropertyType("ALL");
    setListingType("ANY");
    setBedrooms("any");
    setPriceRange([0, PRICE_RANGE_MAX]);
    setSort("newest");
    setPage(1);
  };

  const activeCount = [
    query,
    city,
    propertyType !== "ALL" ? propertyType : "",
    listingType !== "ANY" ? listingType : "",
    bedrooms !== "any" ? bedrooms : "",
    priceRange[0] > 0 ? "minPrice" : "",
    priceRange[1] < PRICE_RANGE_MAX ? "maxPrice" : "",
  ].filter(Boolean).length;

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-text-luxury">
            Discover Properties
          </h1>
          <p className="mt-2 text-muted-foreground">
            {data ? (
              <>
                <span className="font-semibold text-foreground">
                  {data.total.toLocaleString()}
                </span>{" "}
                premium listings curated for you
              </>
            ) : (
              "Loading..."
            )}
          </p>
        </motion.div>

        <div className="flex items-center gap-2">
          <Select value={sort} onValueChange={(v) => { setPage(1); setSort(v); }}>
            <SelectTrigger className="w-48">
              <ArrowDownAZ className="h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.v} value={o.v}>
                  {o.l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="hidden sm:flex items-center rounded-lg border border-border bg-background p-1">
            <button
              onClick={() => setLayout("grid")}
              className={cn(
                "h-8 w-8 rounded-md inline-flex items-center justify-center transition-all",
                layout === "grid"
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label="Grid view"
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLayout("list")}
              className={cn(
                "h-8 w-8 rounded-md inline-flex items-center justify-center transition-all",
                layout === "list"
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label="List view"
            >
              <LayoutList className="h-4 w-4" />
            </button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters((s) => !s)}
            className="lg:hidden relative"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeCount > 0 && (
              <Badge variant="gold" className="ml-1 h-5 min-w-5 px-1.5">
                {activeCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        {/* Sidebar filters */}
        <AnimatePresence>
          {(showFilters || true) && (
            <motion.aside
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                "lg:block",
                showFilters ? "block" : "hidden",
              )}
            >
              <div className="sticky top-24 rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-5 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filters
                    {activeCount > 0 && (
                      <Badge variant="gold" className="ml-1 h-5 min-w-5 px-1.5">
                        {activeCount}
                      </Badge>
                    )}
                  </h3>
                  {activeCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={reset}
                      className="h-8 text-xs"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Reset
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Title, address..."
                      value={query}
                      onChange={(e) => {
                        setPage(1);
                        setQuery(e.target.value);
                      }}
                      className="pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="Mumbai, Bangalore..."
                    value={city}
                    onChange={(e) => {
                      setPage(1);
                      setCity(e.target.value);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Listing</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { v: "ANY", l: "Any" },
                      { v: "SALE", l: "Buy" },
                      { v: "RENT", l: "Rent" },
                    ].map((o) => (
                      <button
                        key={o.v}
                        onClick={() => {
                          setPage(1);
                          setListingType(o.v);
                        }}
                        className={cn(
                          "h-9 rounded-lg text-xs font-medium border transition-all",
                          listingType === o.v
                            ? "bg-primary text-primary-foreground border-primary shadow"
                            : "border-border hover:bg-accent",
                        )}
                      >
                        {o.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select
                    value={propertyType}
                    onValueChange={(v) => {
                      setPage(1);
                      setPropertyType(v);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_TYPES.map((t) => (
                        <SelectItem key={t.v} value={t.v}>
                          {t.l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Bedrooms</Label>
                  <div className="grid grid-cols-6 gap-1">
                    {BEDROOMS.map((b) => (
                      <button
                        key={b}
                        onClick={() => {
                          setPage(1);
                          setBedrooms(b);
                        }}
                        className={cn(
                          "h-9 rounded-lg text-xs font-medium border transition-all",
                          bedrooms === b
                            ? "bg-primary text-primary-foreground border-primary shadow"
                            : "border-border hover:bg-accent",
                        )}
                      >
                        {b === "any" ? "Any" : b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Price range</Label>
                    <span className="text-xs text-muted-foreground">
                      {formatPrice(priceRange[0], { compact: true })} —{" "}
                      {priceRange[1] >= PRICE_RANGE_MAX
                        ? "Any"
                        : formatPrice(priceRange[1], { compact: true })}
                    </span>
                  </div>
                  <Slider
                    min={0}
                    max={PRICE_RANGE_MAX}
                    step={500_000}
                    value={priceRange}
                    onValueChange={(v) => {
                      setPage(1);
                      setPriceRange(v as [number, number]);
                    }}
                  />
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Results */}
        <div>
          {loading && !data ? (
            <div
              className={cn(
                "grid gap-6",
                layout === "grid"
                  ? "sm:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-1",
              )}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <PropertyCardSkeleton key={i} layout={layout} />
              ))}
            </div>
          ) : data && data.items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-dashed border-border p-16 text-center"
            >
              <X className="h-10 w-10 mx-auto text-muted-foreground" />
              <h3 className="mt-4 font-semibold text-lg">No properties found</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Try widening your filters or clearing them.
              </p>
              <Button
                variant="outline"
                onClick={reset}
                className="mt-4"
              >
                <RefreshCw className="h-4 w-4" />
                Reset filters
              </Button>
            </motion.div>
          ) : (
            <div className="relative">
              {loading && (
                <div className="absolute inset-x-0 top-0 z-10 flex justify-center pointer-events-none">
                  <Badge variant="glass" className="gap-2">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Updating...
                  </Badge>
                </div>
              )}
              <motion.div
                layout
                className={cn(
                  "grid gap-6",
                  layout === "grid"
                    ? "sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1",
                )}
              >
                <AnimatePresence mode="popLayout">
                  {data?.items.map((p, i) => (
                    <PropertyCard
                      key={p.id}
                      property={p}
                      layout={layout}
                      index={i}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Pagination */}
              {data && data.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: Math.min(5, data.totalPages) }).map(
                    (_, i) => {
                      const start = Math.max(1, page - 2);
                      const num = start + i;
                      if (num > data.totalPages) return null;
                      return (
                        <button
                          key={num}
                          onClick={() => setPage(num)}
                          className={cn(
                            "h-9 min-w-9 px-3 rounded-lg text-sm font-medium transition-all",
                            num === page
                              ? "bg-primary text-primary-foreground shadow"
                              : "border border-border hover:bg-accent",
                          )}
                        >
                          {num}
                        </button>
                      );
                    },
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
