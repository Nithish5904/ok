import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Eye,
  Layers,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentDbUser } from "@/lib/auth";
import { formatPrice, formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/property/image-gallery";
import { EMICalculator } from "@/components/property/emi-calculator";
import { InvestmentScoreCard } from "@/components/property/investment-score-card";
import { ContactAgent } from "@/components/property/contact-agent";
import { PropertyMap } from "@/components/property/property-map";
import { SaveButton } from "@/components/property/save-button";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await prisma.property.findUnique({ where: { slug } });
  if (!property) return { title: "Property" };
  return {
    title: property.title,
    description: property.description.slice(0, 160),
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await prisma.property.findUnique({ where: { slug } });
  if (!property) notFound();

  // Increment view counter
  prisma.property
    .update({ where: { id: property.id }, data: { views: { increment: 1 } } })
    .catch(() => {});

  // Check if saved by current user
  const me = await getCurrentDbUser();
  const isSaved = me
    ? !!(await prisma.savedProperty.findUnique({
        where: {
          userId_propertyId: { userId: me.id, propertyId: property.id },
        },
      }))
    : false;

  // Similar properties
  const similar = await prisma.property.findMany({
    where: {
      id: { not: property.id },
      city: property.city,
      status: "ACTIVE",
    },
    take: 3,
    orderBy: { isFeatured: "desc" },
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
      investmentScore: true,
    },
  });

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <Link
        href="/properties"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to properties
      </Link>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {property.isFeatured && (
              <Badge variant="gold">
                <Sparkles className="h-3 w-3 mr-1" /> Featured
              </Badge>
            )}
            {property.isVerified && (
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3 mr-1" /> Verified
              </Badge>
            )}
            <Badge variant="outline" className="capitalize">
              {property.propertyType.toLowerCase()}
            </Badge>
            <Badge variant="outline" className="capitalize">
              For {property.listingType.toLowerCase()}
            </Badge>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {property.title}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {property.address}, {property.city}, {property.state}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <SaveButton propertyId={property.id} initiallySaved={isSaved} />
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              {property.listingType === "RENT" ? "Monthly rent" : "Listed price"}
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
              {formatPrice(property.price, { compact: true })}
            </div>
            {property.pricePerSqft && (
              <div className="text-xs text-muted-foreground">
                ₹{formatNumber(property.pricePerSqft)}/sqft
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <ImageGallery images={property.images} title={property.title} />

      <div className="mt-10 grid lg:grid-cols-[1fr_400px] gap-8">
        {/* Main column */}
        <div className="space-y-8">
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
              { icon: Bath, label: "Bathrooms", value: property.bathrooms },
              { icon: Maximize2, label: "Area", value: `${property.area} sqft` },
              {
                icon: Car,
                label: "Parking",
                value: `${property.parking} spots`,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border/60 bg-card p-4"
              >
                <s.icon className="h-5 w-5 text-gold-500 mb-2" />
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <div className="font-semibold mt-0.5">{s.value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-display text-2xl font-semibold mb-4">
              About this property
            </h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          <Separator />

          {/* Specs */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">
              Property details
            </h3>
            <dl className="grid sm:grid-cols-2 gap-4">
              {[
                { l: "Property Type", v: property.propertyType, icon: Building2 },
                {
                  l: "Furnishing",
                  v: property.furnishing.replace("_", " "),
                  icon: Layers,
                },
                {
                  l: "Year Built",
                  v: property.yearBuilt ?? "—",
                  icon: Calendar,
                },
                {
                  l: "Floor",
                  v:
                    property.floor != null
                      ? `${property.floor}${property.totalFloors ? ` of ${property.totalFloors}` : ""}`
                      : "—",
                  icon: Layers,
                },
                { l: "Facing", v: property.facing ?? "—", icon: Compass },
                { l: "Views", v: formatNumber(property.views), icon: Eye },
              ].map((d) => (
                <div
                  key={d.l}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3"
                >
                  <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
                    <d.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {d.l}
                    </div>
                    <div className="text-sm font-medium capitalize">
                      {String(d.v).toLowerCase()}
                    </div>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Amenities */}
          {property.amenities.length > 0 && (
            <div>
              <h3 className="font-display text-xl font-semibold mb-4">
                Amenities
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {property.amenities.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    {a}
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Location/map */}
          <PropertyMap
            latitude={property.latitude}
            longitude={property.longitude}
            address={property.address}
            city={property.city}
          />

          {/* EMI calc */}
          {property.listingType === "SALE" && (
            <EMICalculator price={property.price} />
          )}

          {/* Similar */}
          {similar.length > 0 && (
            <div>
              <h3 className="font-display text-2xl font-semibold mb-4">
                Similar properties in {property.city}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {similar.map((p, i) => (
                  // Lightweight inline link to avoid a save round-trip
                  <Link
                    key={p.id}
                    href={`/properties/${p.slug}`}
                    className="group rounded-2xl border border-border/60 bg-card overflow-hidden hover:shadow-xl hover:shadow-gold-500/10 hover:border-gold-500/30 transition-all"
                  >
                    <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                      {p.images[0] && (
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <div className="font-semibold line-clamp-1">{p.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {p.city} · {p.bedrooms} BHK · {p.area} sqft
                      </div>
                      <div className="mt-2 font-display font-bold gradient-text">
                        {formatPrice(p.price, { compact: true })}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {property.investmentScore != null && (
            <InvestmentScoreCard
              score={property.investmentScore}
              appreciation={property.appreciation}
              rentalYield={property.rentalYield}
            />
          )}
          <ContactAgent
            propertyId={property.id}
            propertyTitle={property.title}
            agentName={property.agentName}
            agentEmail={property.agentEmail}
            agentPhone={property.agentPhone}
          />
        </aside>
      </div>
    </div>
  );
}
