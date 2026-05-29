import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Bookmark,
  Calendar,
  Heart,
  MessageSquare,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardTabs } from "@/components/dashboard/dashboard-tabs";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in");

  const [saved, inquiries, visits, searches, recommendations] = await Promise.all([
    prisma.savedProperty.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { property: true },
    }),
    prisma.propertyInquiry.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        property: {
          select: { id: true, title: true, slug: true, city: true, images: true },
        },
      },
    }),
    prisma.propertyVisit.findMany({
      where: { userId: user.id },
      orderBy: { visitDate: "desc" },
      take: 20,
      include: {
        property: {
          select: { id: true, title: true, slug: true, city: true, images: true },
        },
      },
    }),
    prisma.recentSearch.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.property.findMany({
      where: { status: "ACTIVE" },
      orderBy: { investmentScore: "desc" },
      take: 6,
      select: {
        id: true,
        slug: true,
        title: true,
        price: true,
        city: true,
        state: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
        images: true,
        propertyType: true,
        listingType: true,
        isFeatured: true,
        isTrending: true,
        investmentScore: true,
      },
    }),
  ]);

  const stats = [
    {
      icon: Heart,
      label: "Saved Properties",
      value: saved.length,
      color: "from-rose-500 to-pink-500",
      href: "?tab=saved",
    },
    {
      icon: MessageSquare,
      label: "Inquiries Sent",
      value: inquiries.length,
      color: "from-blue-500 to-cyan-500",
      href: "?tab=inquiries",
    },
    {
      icon: Calendar,
      label: "Visits Scheduled",
      value: visits.length,
      color: "from-emerald-500 to-teal-500",
      href: "?tab=visits",
    },
    {
      icon: Search,
      label: "Recent Searches",
      value: searches.length,
      color: "from-purple-500 to-indigo-500",
      href: "?tab=searches",
    },
  ];

  return (
    <div className="container py-8">
      <DashboardHeader
        firstName={user.firstName}
        lastName={user.lastName}
        email={user.email}
        imageUrl={user.imageUrl}
      />

      {/* Stat tiles */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Link key={s.label} href={s.href} className="group">
            <GlassCard className="p-5 hover:border-gold-500/30 transition-colors h-full">
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} shadow-lg group-hover:scale-110 transition-transform`}
              >
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <div className="text-3xl font-display font-bold gradient-text-luxury">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {s.label}
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <DashboardTabs
          saved={saved.map((s) => ({
            ...s.property,
            savedAt: s.createdAt.toISOString(),
          }))}
          inquiries={inquiries.map((i) => ({
            id: i.id,
            message: i.message,
            status: i.status,
            createdAt: i.createdAt.toISOString(),
            property: i.property,
          }))}
          visits={visits.map((v) => ({
            id: v.id,
            visitDate: v.visitDate.toISOString(),
            visitTime: v.visitTime,
            status: v.status,
            notes: v.notes,
            property: v.property,
          }))}
          searches={searches.map((s) => ({
            id: s.id,
            query: s.query,
            createdAt: s.createdAt.toISOString(),
          }))}
          recommendations={recommendations}
        />
      </div>
    </div>
  );
}
