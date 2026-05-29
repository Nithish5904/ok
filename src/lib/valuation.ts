/**
 * Heuristic AI-style property valuation engine.
 * Pure deterministic function - no external API needed.
 * Real production would call an ML model; the math here mimics common
 * Indian real estate appreciation curves and rental yield ranges.
 */

export interface ValuationInput {
  city: string;
  area: number; // sqft
  bhk: number;
  age: number; // years
}

export interface ValuationResult {
  estimatedValue: number;
  appreciationForecast: number; // % per year
  rentalYield: number; // % per year
  investmentScore: number; // 0-100
  pricePerSqft: number;
  monthlyRent: number;
  fiveYearValue: number;
  tenYearValue: number;
  breakdown: {
    base: number;
    cityFactor: number;
    bhkFactor: number;
    ageDepreciation: number;
  };
}

const CITY_RATES: Record<string, { base: number; growth: number; yield: number }> = {
  mumbai: { base: 28000, growth: 8.5, yield: 2.8 },
  bangalore: { base: 9500, growth: 9.2, yield: 3.4 },
  bengaluru: { base: 9500, growth: 9.2, yield: 3.4 },
  delhi: { base: 18500, growth: 7.0, yield: 2.5 },
  "new delhi": { base: 18500, growth: 7.0, yield: 2.5 },
  gurgaon: { base: 12000, growth: 8.8, yield: 3.2 },
  gurugram: { base: 12000, growth: 8.8, yield: 3.2 },
  noida: { base: 8500, growth: 8.0, yield: 3.5 },
  pune: { base: 9000, growth: 8.2, yield: 3.6 },
  hyderabad: { base: 7800, growth: 9.5, yield: 3.8 },
  chennai: { base: 7500, growth: 7.5, yield: 3.3 },
  kolkata: { base: 6500, growth: 6.5, yield: 3.0 },
  ahmedabad: { base: 5800, growth: 7.8, yield: 3.5 },
  jaipur: { base: 5200, growth: 7.0, yield: 3.4 },
  kochi: { base: 6000, growth: 7.2, yield: 3.6 },
  goa: { base: 11000, growth: 9.0, yield: 4.2 },
  chandigarh: { base: 7800, growth: 7.0, yield: 3.2 },
  lucknow: { base: 5000, growth: 7.5, yield: 3.5 },
};

export function valuate(input: ValuationInput): ValuationResult {
  const cityKey = input.city.trim().toLowerCase();
  const cityData = CITY_RATES[cityKey] ?? { base: 6500, growth: 7.5, yield: 3.4 };

  // BHK premium curve - bigger BHK has slight premium per sqft
  const bhkFactor = 1 + Math.max(0, input.bhk - 1) * 0.04;

  // Age depreciation: ~1.2% per year, capped at 30%
  const ageDepreciation = Math.min(0.3, Math.max(0, input.age) * 0.012);

  const pricePerSqft = Math.round(cityData.base * bhkFactor * (1 - ageDepreciation));
  const estimatedValue = Math.round(pricePerSqft * Math.max(100, input.area));

  // Appreciation: city base growth, slightly reduced for older properties
  const appreciationForecast = +(
    cityData.growth - Math.min(2, input.age * 0.05)
  ).toFixed(2);

  // Rental yield: city base, modest premium for newer + 2/3 BHK sweet spot
  const sweetSpot = input.bhk >= 2 && input.bhk <= 3 ? 0.3 : 0;
  const rentalYield = +(
    cityData.yield + sweetSpot - Math.min(0.8, input.age * 0.04)
  ).toFixed(2);

  const monthlyRent = Math.round((estimatedValue * (rentalYield / 100)) / 12);

  // Compound appreciation
  const fiveYearValue = Math.round(
    estimatedValue * Math.pow(1 + appreciationForecast / 100, 5),
  );
  const tenYearValue = Math.round(
    estimatedValue * Math.pow(1 + appreciationForecast / 100, 10),
  );

  // Investment score: weighted combination
  const growthScore = Math.min(100, (appreciationForecast / 10) * 100);
  const yieldScore = Math.min(100, (rentalYield / 5) * 100);
  const ageScore = Math.max(0, 100 - input.age * 3);
  const investmentScore = Math.round(
    growthScore * 0.45 + yieldScore * 0.35 + ageScore * 0.2,
  );

  return {
    estimatedValue,
    appreciationForecast,
    rentalYield,
    investmentScore: Math.min(100, Math.max(35, investmentScore)),
    pricePerSqft,
    monthlyRent,
    fiveYearValue,
    tenYearValue,
    breakdown: {
      base: cityData.base,
      cityFactor: cityData.base / 6500,
      bhkFactor,
      ageDepreciation,
    },
  };
}
