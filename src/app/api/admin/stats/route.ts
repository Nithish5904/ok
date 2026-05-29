import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }

  const [
    totalProperties,
    activeProperties,
    soldProperties,
    totalUsers,
    totalInquiries,
    totalVisits,
    totalSaved,
    properties,
  ] = await Promise.all([
    prisma.property.count(),
    prisma.property.count({ where: { status: "ACTIVE" } }),
    prisma.property.count({ where: { status: "SOLD" } }),
    prisma.user.count(),
    prisma.propertyInquiry.count(),
    prisma.propertyVisit.count(),
    prisma.savedProperty.count(),
    prisma.property.findMany({
      select: { city: true, propertyType: true, price: true, views: true, createdAt: true },
    }),
  ]);

  // Properties by city
  const byCity = Object.entries(
    properties.reduce<Record<string, number>>((acc, p) => {
      acc[p.city] = (acc[p.city] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  // Properties by type
  const byType = Object.entries(
    properties.reduce<Record<string, number>>((acc, p) => {
      acc[p.propertyType] = (acc[p.propertyType] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  // Listings created over last 12 weeks
  const now = Date.now();
  const buckets: { week: string; count: number }[] = [];
  for (let i = 11; i >= 0; i--) {
    const start = now - i * 7 * 24 * 60 * 60 * 1000;
    const end = start + 7 * 24 * 60 * 60 * 1000;
    const count = properties.filter(
      (p) => p.createdAt.getTime() >= start && p.createdAt.getTime() < end,
    ).length;
    const d = new Date(start);
    buckets.push({
      week: `${d.getDate()}/${d.getMonth() + 1}`,
      count,
    });
  }

  const totalViews = properties.reduce((s, p) => s + (p.views ?? 0), 0);

  return NextResponse.json({
    summary: {
      totalProperties,
      activeProperties,
      soldProperties,
      totalUsers,
      totalInquiries,
      totalVisits,
      totalSaved,
      totalViews,
    },
    byCity,
    byType,
    timeline: buckets,
  });
}
