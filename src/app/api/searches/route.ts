import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const items = await prisma.recentSearch.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await req.json();
  if (!body.query) return NextResponse.json({ error: "Missing query" }, { status: 400 });

  const item = await prisma.recentSearch.create({
    data: {
      userId: user.id,
      query: String(body.query).slice(0, 200),
      filters: body.filters ?? undefined,
    },
  });

  // Trim history to last 20
  const old = await prisma.recentSearch.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    skip: 20,
    select: { id: true },
  });
  if (old.length) {
    await prisma.recentSearch.deleteMany({
      where: { id: { in: old.map((o) => o.id) } },
    });
  }

  return NextResponse.json(item, { status: 201 });
}

export async function DELETE() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  await prisma.recentSearch.deleteMany({ where: { userId: user.id } });
  return NextResponse.json({ ok: true });
}
