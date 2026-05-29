import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await req.json();

  if (!body.propertyId || !body.name || !body.email || !body.message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const property = await prisma.property.findUnique({
    where: { id: body.propertyId },
  });
  if (!property)
    return NextResponse.json({ error: "Property not found" }, { status: 404 });

  const inquiry = await prisma.propertyInquiry.create({
    data: {
      propertyId: body.propertyId,
      userId: user.id,
      name: String(body.name),
      email: String(body.email),
      phone: body.phone ? String(body.phone) : null,
      message: String(body.message),
    },
  });
  return NextResponse.json(inquiry, { status: 201 });
}

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const items = await prisma.propertyInquiry.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: {
      property: {
        select: { id: true, title: true, slug: true, city: true, images: true },
      },
    },
  });
  return NextResponse.json({ items });
}
