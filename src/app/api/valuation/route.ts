import { NextRequest, NextResponse } from "next/server";
import { valuate } from "@/lib/valuation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { city, area, bhk, age } = body ?? {};
    if (!city || !area || bhk == null || age == null) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    const result = valuate({
      city: String(city),
      area: Number(area),
      bhk: Number(bhk),
      age: Number(age),
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
