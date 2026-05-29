"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Eye,
  Heart,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { GlassCard } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { AdminAnalytics } from "@/components/admin/admin-analytics";
import { AdminProperties } from "@/components/admin/admin-properties";
import { AdminUsers } from "@/components/admin/admin-users";

interface Stats {
  summary: {
    totalProperties: number;
    activeProperties: number;
    soldProperties: number;
    totalUsers: number;
    totalInquiries: number;
    totalVisits: number;
    totalSaved: number;
    totalViews: number;
  };
  byCity: { city: string; count: number }[];
  byType: { name: string; value: number }[];
  timeline: { week: string; count: number }[];
}

export function AdminDashboard() {
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((d) => setStats(d))
      .finally(() => setLoading(false));
  }, []);

  const tiles = stats
    ? [
        {
          icon: Building2,
          label: "Total Properties",
          value: stats.summary.totalProperties,
          color: "from-gold-500 to-orange-500",
          sub: `${stats.summary.activeProperties} active`,
        },
        {
          icon: Users,
          label: "Total Users",
          value: stats.summary.totalUsers,
          color: "from-blue-500 to-cyan-500",
          sub: "registered",
        },
        {
          icon: MessageSquare,
          label: "Inquiries",
          value: stats.summary.totalInquiries,
          color: "from-purple-500 to-pink-500",
          sub: `${stats.summary.totalVisits} visits booked`,
        },
        {
          icon: Eye,
          label: "Total Views",
          value: stats.summary.totalViews,
          color: "from-emerald-500 to-teal-500",
          sub: `${stats.summary.totalSaved} saves`,
        },
      ]
    : [];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium uppercase tracking-[0.2em] mb-2">
          <ShieldCheck className="h-3 w-3" />
          Admin Console
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-text-luxury">
          Mission Control
        </h1>
        <p className="mt-2 text-muted-foreground">
          Manage properties, users, and view analytics in one place.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : !stats ? (
        <div className="rounded-2xl border border-dashed p-12 text-center text-muted-foreground">
          Could not load analytics
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {tiles.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="p-5">
                  <div
                    className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${t.color}`}
                  >
                    <t.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-3xl font-display font-bold gradient-text-luxury">
                    <AnimatedCounter value={t.value} duration={1.5} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.label} · {t.sub}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <Tabs defaultValue="analytics">
            <TabsList>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>

            <TabsContent value="analytics">
              <AdminAnalytics
                byCity={stats.byCity}
                byType={stats.byType}
                timeline={stats.timeline}
              />
            </TabsContent>
            <TabsContent value="properties">
              <AdminProperties />
            </TabsContent>
            <TabsContent value="users">
              <AdminUsers />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
