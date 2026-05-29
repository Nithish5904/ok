import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const LUXURY_IMAGES = [
  // Luxury exteriors
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
  // Interiors
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80",
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80",
  "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=80",
  "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=1600&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80",
  // Penthouses
  "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=1600&q=80",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1600&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80",
];

function pickImages(seed: number, count = 4): string[] {
  const imgs: string[] = [];
  for (let i = 0; i < count; i++) {
    imgs.push(LUXURY_IMAGES[(seed + i * 3) % LUXURY_IMAGES.length]);
  }
  return imgs;
}

const COMMON_AMENITIES = [
  "Swimming Pool",
  "24x7 Security",
  "Power Backup",
  "Clubhouse",
  "Gym",
  "Children's Play Area",
  "Landscaped Gardens",
  "Concierge Service",
  "EV Charging",
  "Yoga Deck",
  "Rooftop Lounge",
  "Smart Home",
  "Private Elevator",
  "Wine Cellar",
  "Home Theater",
];

const FEATURES_LIST = [
  "Italian Marble Flooring",
  "Modular Kitchen",
  "Walk-in Wardrobes",
  "Floor-to-Ceiling Windows",
  "Private Balcony",
  "Servant Quarter",
  "Imported Fixtures",
  "Smart Lighting",
  "Underground Parking",
  "Rainwater Harvesting",
];

interface Seed {
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType:
    | "APARTMENT"
    | "VILLA"
    | "HOUSE"
    | "PENTHOUSE"
    | "PLOT"
    | "COMMERCIAL"
    | "OFFICE"
    | "STUDIO";
  listingType: "SALE" | "RENT";
  city: string;
  state: string;
  address: string;
  pincode: string;
  latitude: number;
  longitude: number;
  yearBuilt: number;
  floor?: number;
  totalFloors?: number;
  facing?: string;
  parking: number;
  furnishing: "FURNISHED" | "SEMI_FURNISHED" | "UNFURNISHED";
  isFeatured?: boolean;
  isTrending?: boolean;
  isVerified?: boolean;
  investmentScore: number;
  appreciation: number;
  rentalYield: number;
  agentName: string;
  agentEmail: string;
  agentPhone: string;
}

const SEED_PROPERTIES: Seed[] = [
  {
    title: "Sky Villa at Worli Sea-Face",
    description:
      "An iconic 4 BHK sky villa on the 42nd floor with uninterrupted Arabian Sea views. Designed by Hirsch Bedner Associates with hand-finished Italian marble, custom oak joinery, and a private infinity pool on the wraparound terrace. Two reserved parking bays in a temperature-controlled vault.\n\nResidents enjoy a private chef's table, sky lounge, screening room and 24x7 concierge curated by ex-Taj Hotels staff.",
    price: 280_000_000,
    bedrooms: 4,
    bathrooms: 5,
    area: 4800,
    propertyType: "PENTHOUSE",
    listingType: "SALE",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Lodha World Towers, Worli",
    pincode: "400018",
    latitude: 19.0176,
    longitude: 72.8118,
    yearBuilt: 2022,
    floor: 42,
    totalFloors: 78,
    facing: "West",
    parking: 2,
    furnishing: "FURNISHED",
    isFeatured: true,
    isTrending: true,
    isVerified: true,
    investmentScore: 92,
    appreciation: 9.2,
    rentalYield: 3.1,
    agentName: "Aditi Khanna",
    agentEmail: "aditi@infynest.com",
    agentPhone: "+91-98200-12345",
  },
  {
    title: "Whitefield Tech Bungalow",
    description:
      "A contemporary 4 BHK bungalow in a gated community of just 12 homes. Solar-integrated, smart-home enabled and finished in calacatta marble. The double-height living room opens onto a 800 sqft private garden with mature jacaranda trees.\n\nIdeal for senior tech executives at nearby ITPL and EPIP campuses.",
    price: 65_000_000,
    bedrooms: 4,
    bathrooms: 4,
    area: 3600,
    propertyType: "VILLA",
    listingType: "SALE",
    city: "Bangalore",
    state: "Karnataka",
    address: "Prestige Whitefield Estates, Whitefield",
    pincode: "560066",
    latitude: 12.9698,
    longitude: 77.7499,
    yearBuilt: 2023,
    floor: 0,
    totalFloors: 2,
    facing: "East",
    parking: 3,
    furnishing: "SEMI_FURNISHED",
    isFeatured: true,
    isVerified: true,
    investmentScore: 88,
    appreciation: 9.5,
    rentalYield: 3.6,
    agentName: "Rohan Iyer",
    agentEmail: "rohan@infynest.com",
    agentPhone: "+91-98450-22134",
  },
  {
    title: "Cyber City Glass Penthouse",
    description:
      "Floor-to-ceiling glass penthouse overlooking the DLF Cyber City skyline. 3 BHK with a private rooftop terrace fitted out for entertaining — built-in bar, fire pit and outdoor cinema setup. Comes with a dedicated home office pod.\n\nWalking distance to The Leela and 30 min from IGI airport.",
    price: 48_500_000,
    bedrooms: 3,
    bathrooms: 4,
    area: 2900,
    propertyType: "PENTHOUSE",
    listingType: "SALE",
    city: "Gurgaon",
    state: "Haryana",
    address: "DLF The Camellias, Sector 42",
    pincode: "122002",
    latitude: 28.4595,
    longitude: 77.0827,
    yearBuilt: 2021,
    floor: 38,
    totalFloors: 42,
    facing: "North",
    parking: 2,
    furnishing: "FURNISHED",
    isFeatured: true,
    isTrending: true,
    isVerified: true,
    investmentScore: 85,
    appreciation: 8.8,
    rentalYield: 3.3,
    agentName: "Vikram Kapoor",
    agentEmail: "vikram@infynest.com",
    agentPhone: "+91-98100-33456",
  },
  {
    title: "Banjara Hills Residence",
    description:
      "Heritage-style 5 BHK residence on a 4500 sqft plot in Banjara Hills. Restored teakwood ceilings, Athangudi tiles in the foyer and a sunken living room. Includes a 25-foot lap pool and full-size badminton court.\n\nA rare opportunity in Hyderabad's most coveted neighbourhood.",
    price: 95_000_000,
    bedrooms: 5,
    bathrooms: 5,
    area: 5200,
    propertyType: "HOUSE",
    listingType: "SALE",
    city: "Hyderabad",
    state: "Telangana",
    address: "Road No. 12, Banjara Hills",
    pincode: "500034",
    latitude: 17.4126,
    longitude: 78.4392,
    yearBuilt: 2020,
    parking: 4,
    furnishing: "SEMI_FURNISHED",
    isFeatured: true,
    isVerified: true,
    investmentScore: 89,
    appreciation: 9.8,
    rentalYield: 3.7,
    agentName: "Ananya Reddy",
    agentEmail: "ananya@infynest.com",
    agentPhone: "+91-98480-44567",
  },
  {
    title: "Koregaon Park Garden Apartment",
    description:
      "A 3 BHK garden apartment with a private 600 sqft lawn and outdoor jacuzzi. The kitchen features Liebherr and Miele appliances. Comes with two reserved parking bays and access to a residents-only Pilates studio.\n\nNext to Osho Garden, walking distance from the German Bakery and finest cafes.",
    price: 32_000_000,
    bedrooms: 3,
    bathrooms: 3,
    area: 2150,
    propertyType: "APARTMENT",
    listingType: "SALE",
    city: "Pune",
    state: "Maharashtra",
    address: "North Main Road, Koregaon Park",
    pincode: "411001",
    latitude: 18.5365,
    longitude: 73.8939,
    yearBuilt: 2022,
    floor: 1,
    totalFloors: 12,
    facing: "South",
    parking: 2,
    furnishing: "SEMI_FURNISHED",
    isTrending: true,
    isVerified: true,
    investmentScore: 81,
    appreciation: 8.2,
    rentalYield: 3.8,
    agentName: "Sneha Patel",
    agentEmail: "sneha@infynest.com",
    agentPhone: "+91-98220-55678",
  },
  {
    title: "Anjuna Beach House",
    description:
      "A modern Portuguese-style 4 BHK villa just 200m from Anjuna beach. Mediterranean architecture with Goan terracotta roofing, a saltwater pool and outdoor dining pavilion. Currently generating ₹35K/night on premium short-stay platforms.\n\nIdeal investment with strong rental yield and seasonal appreciation.",
    price: 41_500_000,
    bedrooms: 4,
    bathrooms: 4,
    area: 3200,
    propertyType: "VILLA",
    listingType: "SALE",
    city: "Goa",
    state: "Goa",
    address: "Vagator-Anjuna Road, Anjuna",
    pincode: "403509",
    latitude: 15.5751,
    longitude: 73.7415,
    yearBuilt: 2023,
    parking: 3,
    furnishing: "FURNISHED",
    isFeatured: true,
    isTrending: true,
    isVerified: true,
    investmentScore: 90,
    appreciation: 9.5,
    rentalYield: 4.4,
    agentName: "Carlos D'Souza",
    agentEmail: "carlos@infynest.com",
    agentPhone: "+91-98230-66789",
  },
  {
    title: "South Delhi Designer Duplex",
    description:
      "A 4 BHK duplex with double-height living spaces in the heart of GK-1. Designed by Studio Lotus with hand-painted Sabyasachi-collaborated wall murals. Walk-in closet larger than most master bedrooms.\n\nClose to MG Road metro and Khan Market for fine dining.",
    price: 58_000_000,
    bedrooms: 4,
    bathrooms: 4,
    area: 3400,
    propertyType: "APARTMENT",
    listingType: "SALE",
    city: "Delhi",
    state: "Delhi",
    address: "M-Block Market, Greater Kailash 1",
    pincode: "110048",
    latitude: 28.5417,
    longitude: 77.2425,
    yearBuilt: 2021,
    floor: 4,
    totalFloors: 6,
    facing: "East",
    parking: 2,
    furnishing: "FURNISHED",
    isVerified: true,
    investmentScore: 84,
    appreciation: 7.8,
    rentalYield: 2.9,
    agentName: "Priya Sharma",
    agentEmail: "priya@infynest.com",
    agentPhone: "+91-98180-77890",
  },
  {
    title: "Indiranagar Loft",
    description:
      "Industrial-style 2 BHK loft in 100ft Road, Indiranagar. Exposed concrete ceilings, 18-foot windows and a curated art collection included in the sale. Ideal for tech founders or designers.\n\nWithin walking distance of all the bars, cafes and boutiques on 12th Main.",
    price: 22_500_000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1450,
    propertyType: "APARTMENT",
    listingType: "SALE",
    city: "Bangalore",
    state: "Karnataka",
    address: "100 Feet Road, Indiranagar",
    pincode: "560038",
    latitude: 12.9784,
    longitude: 77.6408,
    yearBuilt: 2022,
    floor: 5,
    totalFloors: 8,
    facing: "North",
    parking: 1,
    furnishing: "FURNISHED",
    isVerified: true,
    investmentScore: 86,
    appreciation: 9.0,
    rentalYield: 3.5,
    agentName: "Rohan Iyer",
    agentEmail: "rohan@infynest.com",
    agentPhone: "+91-98450-22134",
  },
  {
    title: "Bandra West Sea-View 3 BHK",
    description:
      "A 3 BHK apartment with unobstructed Bandra-Worli Sealink and Arabian Sea views. Premium oak flooring, Bosch appliances and a wraparound balcony for sundowners. Walking distance to Carter Road promenade.\n\nOne of the most sought-after addresses in Mumbai's celebrity neighbourhood.",
    price: 75_000_000,
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    propertyType: "APARTMENT",
    listingType: "SALE",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Carter Road, Bandra West",
    pincode: "400050",
    latitude: 19.0596,
    longitude: 72.8295,
    yearBuilt: 2021,
    floor: 14,
    totalFloors: 22,
    facing: "West",
    parking: 1,
    furnishing: "SEMI_FURNISHED",
    isTrending: true,
    isVerified: true,
    investmentScore: 87,
    appreciation: 8.5,
    rentalYield: 2.8,
    agentName: "Aditi Khanna",
    agentEmail: "aditi@infynest.com",
    agentPhone: "+91-98200-12345",
  },
  {
    title: "Jubilee Hills Designer Villa",
    description:
      "A 4 BHK contemporary villa with a Japanese zen courtyard and infinity-edge pool. Custom designed by Khosla Associates. Floor-to-ceiling glass throughout, smart home ecosystem fully integrated.\n\nAmong the finest residences in Hyderabad's tech-forward Jubilee Hills.",
    price: 78_000_000,
    bedrooms: 4,
    bathrooms: 5,
    area: 4100,
    propertyType: "VILLA",
    listingType: "SALE",
    city: "Hyderabad",
    state: "Telangana",
    address: "Road No. 36, Jubilee Hills",
    pincode: "500033",
    latitude: 17.4239,
    longitude: 78.4067,
    yearBuilt: 2023,
    parking: 3,
    furnishing: "FURNISHED",
    isFeatured: true,
    isVerified: true,
    investmentScore: 91,
    appreciation: 9.6,
    rentalYield: 3.5,
    agentName: "Ananya Reddy",
    agentEmail: "ananya@infynest.com",
    agentPhone: "+91-98480-44567",
  },
  {
    title: "Powai Lake View 2 BHK",
    description:
      "A bright 2 BHK apartment overlooking Powai Lake with morning views of the IIT Bombay campus across the water. Premium fittings, modular kitchen and access to the Hiranandani clubhouse.\n\nIdeal for first-time home buyers or rental investors targeting the IIT-Bombay corridor.",
    price: 21_000_000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1180,
    propertyType: "APARTMENT",
    listingType: "SALE",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Hiranandani Gardens, Powai",
    pincode: "400076",
    latitude: 19.1197,
    longitude: 72.9089,
    yearBuilt: 2020,
    floor: 8,
    totalFloors: 18,
    facing: "East",
    parking: 1,
    furnishing: "SEMI_FURNISHED",
    isVerified: true,
    investmentScore: 79,
    appreciation: 8.0,
    rentalYield: 3.2,
    agentName: "Aditi Khanna",
    agentEmail: "aditi@infynest.com",
    agentPhone: "+91-98200-12345",
  },
  {
    title: "Furnished 3 BHK Rental, Indiranagar",
    description:
      "Fully-furnished, move-in-ready 3 BHK in a low-rise community. Includes a designated parking bay, daily housekeeping and dedicated power backup. 12-month minimum lease.\n\nPerfect for relocating tech executives.",
    price: 175000,
    bedrooms: 3,
    bathrooms: 3,
    area: 1850,
    propertyType: "APARTMENT",
    listingType: "RENT",
    city: "Bangalore",
    state: "Karnataka",
    address: "12th Main, Indiranagar",
    pincode: "560038",
    latitude: 12.9789,
    longitude: 77.6408,
    yearBuilt: 2022,
    floor: 3,
    totalFloors: 5,
    facing: "South",
    parking: 1,
    furnishing: "FURNISHED",
    isVerified: true,
    investmentScore: 80,
    appreciation: 8.5,
    rentalYield: 4.0,
    agentName: "Rohan Iyer",
    agentEmail: "rohan@infynest.com",
    agentPhone: "+91-98450-22134",
  },
];

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 80);
}

async function main() {
  console.log("🌱 Seeding InfyNest...");

  // Clear & seed properties
  await prisma.property.deleteMany();

  for (let i = 0; i < SEED_PROPERTIES.length; i++) {
    const p = SEED_PROPERTIES[i];
    const images = pickImages(i, 5);
    const amenities = COMMON_AMENITIES.slice(0, 6 + (i % 4)).sort(
      () => Math.random() - 0.5,
    );
    const features = FEATURES_LIST.slice(0, 4 + (i % 3));
    const slug = `${slugify(p.title)}-${i + 1}`;
    const pricePerSqft = Math.round(p.price / p.area);

    await prisma.property.create({
      data: {
        ...p,
        slug,
        images,
        amenities,
        features,
        pricePerSqft,
      },
    });
    console.log(`  ✓ ${p.title}`);
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
