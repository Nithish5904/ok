import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const items = await prisma.savedProperty.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { property: true },
  });
  return NextResponse.json({ items });
}
