import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await req.json();

  if (
    !body.propertyId ||
    !body.name ||
    !body.email ||
    !body.visitDate ||
    !body.visitTime
  ) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const property = await prisma.property.findUnique({
    where: { id: body.propertyId },
  });
  if (!property)
    return NextResponse.json({ error: "Property not found" }, { status: 404 });

  const visit = await prisma.propertyVisit.create({
    data: {
      propertyId: body.propertyId,
      userId: user.id,
      name: String(body.name),
      email: String(body.email),
      phone: body.phone ? String(body.phone) : null,
      visitDate: new Date(body.visitDate),
      visitTime: String(body.visitTime),
      notes: body.notes ? String(body.notes) : null,
    },
  });
  return NextResponse.json(visit, { status: 201 });
}

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const items = await prisma.propertyVisit.findMany({
    where: { userId: user.id },
    orderBy: { visitDate: "desc" },
    include: {
      property: {
        select: { id: true, title: true, slug: true, city: true, images: true },
      },
    },
  });
  return NextResponse.json({ items });
}
