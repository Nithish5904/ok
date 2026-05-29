import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const { id } = await params;

  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const saved = await prisma.savedProperty.upsert({
    where: { userId_propertyId: { userId: user.id, propertyId: id } },
    create: { userId: user.id, propertyId: id },
    update: {},
  });
  return NextResponse.json(saved, { status: 201 });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const { id } = await params;

  await prisma.savedProperty
    .delete({
      where: { userId_propertyId: { userId: user.id, propertyId: id } },
    })
    .catch(() => null);
  return NextResponse.json({ ok: true });
}
