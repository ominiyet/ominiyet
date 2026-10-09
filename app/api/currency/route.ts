import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`Upstream currency API responded with status ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json({
      success: true,
      base: data.base_code || "USD",
      rates: data.rates || {},
      lastUpdated: data.time_last_update_utc || new Date().toUTCString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to load live rates",
        base: "USD",
        rates: {
          USD: 1,
          EUR: 0.926,
          GBP: 0.791,
          AED: 3.673,
          AUD: 1.525,
          CAD: 1.365,
          SGD: 1.327,
          LKR: 321.1,
        },
      },
      { status: 200 }
    );
  }
}
