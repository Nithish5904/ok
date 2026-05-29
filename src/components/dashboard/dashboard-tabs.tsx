"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Calendar,
  Heart,
  MessageSquare,
  Search as SearchIcon,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  PropertyCard,
  type PropertyCardData,
} from "@/components/property-card";
import { formatPrice, timeAgo } from "@/lib/utils";

interface SavedItem extends PropertyCardData {
  savedAt: string;
}

interface InquiryItem {
  id: string;
  message: string;
  status: string;
  createdAt: string;
  property: { id: string; title: string; slug: string; city: string; images: string[] };
}

interface VisitItem {
  id: string;
  visitDate: string;
  visitTime: string;
  status: string;
  notes: string | null;
  property: { id: string; title: string; slug: string; city: string; images: string[] };
}

interface SearchItem {
  id: string;
  query: string;
  createdAt: string;
}

export function DashboardTabs({
  saved,
  inquiries,
  visits,
  searches,
  recommendations,
}: {
  saved: SavedItem[];
  inquiries: InquiryItem[];
  visits: VisitItem[];
  searches: SearchItem[];
  recommendations: PropertyCardData[];
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const initialTab = sp.get("tab") ?? "saved";
  const [tab, setTab] = React.useState(initialTab);
  const [searchList, setSearchList] = React.useState(searches);

  React.useEffect(() => setTab(initialTab), [initialTab]);

  const onTabChange = (v: string) => {
    setTab(v);
    const params = new URLSearchParams(sp);
    params.set("tab", v);
    window.history.replaceState(null, "", `?${params.toString()}`);
  };

  const clearSearches = async () => {
    const res = await fetch("/api/searches", { method: "DELETE" });
    if (res.ok) {
      setSearchList([]);
      toast.success("Search history cleared");
    }
  };

  return (
    <Tabs value={tab} onValueChange={onTabChange}>
      <TabsList className="grid grid-cols-2 sm:grid-cols-5 w-full max-w-3xl">
        <TabsTrigger value="saved">
          <Heart className="h-3.5 w-3.5" /> Saved
        </TabsTrigger>
        <TabsTrigger value="recommendations">
          <Sparkles className="h-3.5 w-3.5" /> For you
        </TabsTrigger>
        <TabsTrigger value="visits">
          <Calendar className="h-3.5 w-3.5" /> Visits
        </TabsTrigger>
        <TabsTrigger value="inquiries">
          <MessageSquare className="h-3.5 w-3.5" /> Inquiries
        </TabsTrigger>
        <TabsTrigger value="searches">
          <SearchIcon className="h-3.5 w-3.5" /> History
        </TabsTrigger>
      </TabsList>

      <AnimatePresence mode="wait">
        <TabsContent value="saved" key="saved" asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SectionTitle
              title="Saved Properties"
              count={saved.length}
              empty="You haven't saved any properties yet."
              emptyAction={{ label: "Browse Properties", href: "/properties" }}
              isEmpty={saved.length === 0}
            />
            {saved.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {saved.map((p, i) => (
                  <PropertyCard
                    key={p.id}
                    property={p}
                    initiallySaved
                    index={i}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="recommendations" key="recommendations" asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SectionTitle
              title="Recommended for you"
              subtitle="Top properties ranked by AI investment score"
              count={recommendations.length}
              empty="No recommendations yet — check back soon."
              isEmpty={recommendations.length === 0}
            />
            {recommendations.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="visits" key="visits" asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SectionTitle
              title="Property Visits"
              count={visits.length}
              empty="No visits scheduled. Browse a property and book a visit."
              emptyAction={{ label: "Browse Properties", href: "/properties" }}
              isEmpty={visits.length === 0}
            />
            {visits.length > 0 && (
              <div className="space-y-3">
                {visits.map((v, i) => (
                  <motion.div
                    key={v.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl border border-border/60 bg-card p-4 flex items-center gap-4 hover:shadow-lg transition-shadow"
                  >
                    <Link
                      href={`/properties/${v.property.slug}`}
                      className="h-20 w-28 rounded-xl bg-muted overflow-hidden shrink-0"
                    >
                      {v.property.images[0] && (
                        <img
                          src={v.property.images[0]}
                          alt={v.property.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/properties/${v.property.slug}`}
                        className="font-semibold hover:text-gold-500 line-clamp-1"
                      >
                        {v.property.title}
                      </Link>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {v.property.city}
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-sm">
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(v.visitDate).toLocaleDateString("en-IN", {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                          })}{" "}
                          at {v.visitTime}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        v.status === "COMPLETED"
                          ? "success"
                          : v.status === "CANCELLED"
                            ? "destructive"
                            : "info"
                      }
                    >
                      {v.status}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="inquiries" key="inquiries" asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SectionTitle
              title="Inquiries Sent"
              count={inquiries.length}
              empty="You haven't sent any inquiries yet."
              isEmpty={inquiries.length === 0}
            />
            {inquiries.length > 0 && (
              <div className="space-y-3">
                {inquiries.map((q, i) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl border border-border/60 bg-card p-4 flex gap-4"
                  >
                    <Link
                      href={`/properties/${q.property.slug}`}
                      className="h-20 w-28 rounded-xl bg-muted overflow-hidden shrink-0"
                    >
                      {q.property.images[0] && (
                        <img
                          src={q.property.images[0]}
                          alt={q.property.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <Link
                          href={`/properties/${q.property.slug}`}
                          className="font-semibold hover:text-gold-500 line-clamp-1"
                        >
                          {q.property.title}
                        </Link>
                        <Badge
                          variant={
                            q.status === "CLOSED"
                              ? "secondary"
                              : q.status === "CONTACTED"
                                ? "success"
                                : "info"
                          }
                          className="shrink-0"
                        >
                          {q.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {q.message}
                      </p>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {timeAgo(q.createdAt)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="searches" key="searches" asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Recent Searches
                </h2>
                <p className="text-sm text-muted-foreground">
                  {searchList.length} saved
                </p>
              </div>
              {searchList.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearSearches}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear all
                </Button>
              )}
            </div>
            {searchList.length === 0 ? (
              <EmptyState message="No recent searches yet." />
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {searchList.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={`/properties?q=${encodeURIComponent(s.query)}`}
                      className="block rounded-xl border border-border/60 bg-card p-4 hover:border-gold-500/30 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <SearchIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{s.query}</div>
                          <div className="text-xs text-muted-foreground">
                            {timeAgo(s.createdAt)}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </TabsContent>
      </AnimatePresence>
    </Tabs>
  );
}

function SectionTitle({
  title,
  subtitle,
  count,
  empty,
  emptyAction,
  isEmpty,
}: {
  title: string;
  subtitle?: string;
  count: number;
  empty: string;
  emptyAction?: { label: string; href: string };
  isEmpty: boolean;
}) {
  return (
    <>
      <div className="mb-4">
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">
          {subtitle ?? `${count} item${count === 1 ? "" : "s"}`}
        </p>
      </div>
      {isEmpty && <EmptyState message={empty} action={emptyAction} />}
    </>
  );
}

function EmptyState({
  message,
  action,
}: {
  message: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-12 text-center">
      <p className="text-muted-foreground">{message}</p>
      {action && (
        <Button asChild variant="luxury" className="mt-4">
          <Link href={action.href}>{action.label}</Link>
        </Button>
      )}
    </div>
  );
}
