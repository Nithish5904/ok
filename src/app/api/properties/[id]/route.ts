import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const property = await prisma.property.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!property) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Increment views (fire and forget)
  prisma.property
    .update({ where: { id: property.id }, data: { views: { increment: 1 } } })
    .catch(() => {});

  return NextResponse.json(property);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const { id } = await params;
  const body = await req.json();

  const updated = await prisma.property.update({
    where: { id },
    data: {
      title: body.title,
      description: body.description,
      price: body.price != null ? Number(body.price) : undefined,
      bedrooms: body.bedrooms != null ? Number(body.bedrooms) : undefined,
      bathrooms: body.bathrooms != null ? Number(body.bathrooms) : undefined,
      area: body.area != null ? Number(body.area) : undefined,
      propertyType: body.propertyType,
      listingType: body.listingType,
      status: body.status,
      city: body.city,
      state: body.state,
      address: body.address,
      isFeatured: body.isFeatured,
      isTrending: body.isTrending,
      isVerified: body.isVerified,
      images: body.images,
      amenities: body.amenities,
      features: body.features,
    },
  });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const { id } = await params;
  await prisma.property.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
