import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

// GET /api/properties - public, with filters
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const page = Math.max(1, Number(sp.get("page") ?? 1));
  const pageSize = Math.min(48, Math.max(1, Number(sp.get("pageSize") ?? 12)));

  const where: Prisma.PropertyWhereInput = { status: "ACTIVE" };

  const q = sp.get("q")?.trim();
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { address: { contains: q, mode: "insensitive" } },
      { city: { contains: q, mode: "insensitive" } },
    ];
  }

  const city = sp.get("city")?.trim();
  if (city) where.city = { equals: city, mode: "insensitive" };

  const propertyType = sp.get("propertyType");
  if (propertyType && propertyType !== "ALL") {
    where.propertyType = propertyType as Prisma.EnumPropertyTypeFilter["equals"];
  }

  const listingType = sp.get("listingType");
  if (listingType && (listingType === "SALE" || listingType === "RENT")) {
    where.listingType = listingType;
  }

  const minPrice = sp.get("minPrice");
  const maxPrice = sp.get("maxPrice");
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) (where.price as Prisma.FloatFilter).gte = Number(minPrice);
    if (maxPrice) (where.price as Prisma.FloatFilter).lte = Number(maxPrice);
  }

  const bedrooms = sp.get("bedrooms");
  if (bedrooms && bedrooms !== "any") {
    if (bedrooms === "5+") where.bedrooms = { gte: 5 };
    else where.bedrooms = Number(bedrooms);
  }

  const sort = sp.get("sort") ?? "newest";
  let orderBy: Prisma.PropertyOrderByWithRelationInput[] = [
    { isFeatured: "desc" },
    { createdAt: "desc" },
  ];
  if (sort === "price_low") orderBy = [{ price: "asc" }];
  else if (sort === "price_high") orderBy = [{ price: "desc" }];
  else if (sort === "score") orderBy = [{ investmentScore: "desc" }];
  else if (sort === "area") orderBy = [{ area: "desc" }];

  const [total, items] = await Promise.all([
    prisma.property.count({ where }),
    prisma.property.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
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

  return NextResponse.json({
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

// POST /api/properties - admin only
export async function POST(req: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const slug = `${slugify(body.title ?? "property")}-${Math.random().toString(36).slice(2, 8)}`;

    const property = await prisma.property.create({
      data: {
        title: body.title,
        slug,
        description: body.description ?? "",
        price: Number(body.price),
        bedrooms: Number(body.bedrooms ?? 0),
        bathrooms: Number(body.bathrooms ?? 0),
        area: Number(body.area ?? 0),
        propertyType: body.propertyType ?? "APARTMENT",
        listingType: body.listingType ?? "SALE",
        address: body.address ?? "",
        city: body.city,
        state: body.state ?? "",
        pincode: body.pincode ?? null,
        latitude: body.latitude != null ? Number(body.latitude) : null,
        longitude: body.longitude != null ? Number(body.longitude) : null,
        yearBuilt: body.yearBuilt != null ? Number(body.yearBuilt) : null,
        furnishing: body.furnishing ?? "UNFURNISHED",
        parking: Number(body.parking ?? 0),
        images: Array.isArray(body.images) ? body.images : [],
        amenities: Array.isArray(body.amenities) ? body.amenities : [],
        features: Array.isArray(body.features) ? body.features : [],
        investmentScore: body.investmentScore ?? null,
        appreciation: body.appreciation ?? null,
        rentalYield: body.rentalYield ?? null,
        isFeatured: !!body.isFeatured,
        isTrending: !!body.isTrending,
        isVerified: !!body.isVerified,
        agentName: body.agentName ?? null,
        agentEmail: body.agentEmail ?? null,
        agentPhone: body.agentPhone ?? null,
      },
    });

    return NextResponse.json(property, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
