import { prisma } from "@/lib/prisma";
import { Hero } from "@/components/home/hero";
import { FeaturedProperties } from "@/components/home/featured-properties";
import { TrendingCities } from "@/components/home/trending-cities";
import { InvestmentOpportunities } from "@/components/home/investment-opportunities";
import { Testimonials } from "@/components/home/testimonials";
import { CTASection } from "@/components/home/cta-section";
import type { PropertyCardData } from "@/components/property-card";

async function getFeatured(): Promise<PropertyCardData[]> {
  try {
    const items = await prisma.property.findMany({
      where: { status: "ACTIVE", isFeatured: true },
      orderBy: [{ createdAt: "desc" }],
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
    });
    return items as PropertyCardData[];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeatured();
  return (
    <>
      <Hero />
      <FeaturedProperties properties={featured} />
      <TrendingCities />
      <InvestmentOpportunities />
      <Testimonials />
      <CTASection />
    </>
  );
}
