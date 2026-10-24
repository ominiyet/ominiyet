import { NextResponse } from "next/server";

export interface GeocodeResult {
  query: string;
  name: string;
  displayName: string;
  lat: number;
  lng: number;
  source: "cache" | "photon" | "nominatim" | "curated" | "fallback";
}

// In-memory cache to store resolved locations during server lifetime
const geocodeCache = new Map<string, { lat: number; lng: number; displayName: string; name: string }>();

// Curated high-accuracy baseline coordinates for Sri Lankan landmarks and towns
const CURATED_SRI_LANKA_COORDS: Record<string, { lat: number; lng: number; name: string }> = {
  hambantota: { lat: 6.1246, lng: 81.1185, name: "Hambantota" },
  "palatupana gate": { lat: 6.2815, lng: 81.4126, name: "Palatupana Gate" },
  palatupana: { lat: 6.2764, lng: 81.403, name: "Palatupana" },
  "yala national park": { lat: 6.3686, lng: 81.4727, name: "Yala National Park" },
  "yala block 1": { lat: 6.3486, lng: 81.4505, name: "Yala Block 1" },
  "yala block i": { lat: 6.3486, lng: 81.4505, name: "Yala Block 1" },
  yala: { lat: 6.3686, lng: 81.4727, name: "Yala" },
  kataragama: { lat: 6.4136, lng: 81.3324, name: "Kataragama" },
  tissamaharama: { lat: 6.2804, lng: 81.2871, name: "Tissamaharama" },
  tissa: { lat: 6.2804, lng: 81.2871, name: "Tissamaharama" },
  bundala: { lat: 6.1833, lng: 81.2333, name: "Bundala" },
  tangalle: { lat: 6.0242, lng: 80.7941, name: "Tangalle" },
  dikwella: { lat: 5.9667, lng: 80.6833, name: "Dickwella" },
  mirissa: { lat: 5.9483, lng: 80.4716, name: "Mirissa" },
  weligama: { lat: 5.9736, lng: 80.4294, name: "Weligama" },
  galle: { lat: 6.0535, lng: 80.221, name: "Galle" },
  unawatuna: { lat: 6.0108, lng: 80.2489, name: "Unawatuna" },
  hikkaduwa: { lat: 6.1395, lng: 80.1063, name: "Hikkaduwa" },
  bentota: { lat: 6.4259, lng: 79.9984, name: "Bentota" },
  colombo: { lat: 6.9271, lng: 79.8612, name: "Colombo" },
  negombo: { lat: 7.2008, lng: 79.8737, name: "Negombo" },
  kandy: { lat: 7.2906, lng: 80.6337, name: "Kandy" },
  sigiriya: { lat: 7.957, lng: 80.7603, name: "Sigiriya" },
  dambulla: { lat: 7.8731, lng: 80.6517, name: "Dambulla" },
  ella: { lat: 6.8667, lng: 81.0466, name: "Ella" },
  "nuwara eliya": { lat: 6.9497, lng: 80.7891, name: "Nuwara Eliya" },
  nuwaraeliya: { lat: 6.9497, lng: 80.7891, name: "Nuwara Eliya" },
  anuradhapura: { lat: 8.3114, lng: 80.4037, name: "Anuradhapura" },
  polonnaruwa: { lat: 7.9403, lng: 81.0188, name: "Polonnaruwa" },
  trincomalee: { lat: 8.5874, lng: 81.2152, name: "Trincomalee" },
  "arugam bay": { lat: 6.8419, lng: 81.8344, name: "Arugam Bay" },
  jaffna: { lat: 9.6615, lng: 80.0255, name: "Jaffna" },
  udawalawe: { lat: 6.4744, lng: 80.8986, name: "Udawalawe" },
  sinharaja: { lat: 6.4069, lng: 80.4603, name: "Sinharaja" },
  aminiyet: { lat: 6.0329, lng: 80.2168, name: "Ominiyet Villa" },
};

async function geocodeSingleLocation(rawQuery: string): Promise<GeocodeResult> {
  const query = rawQuery.trim();
  const cacheKey = query.toLowerCase();

  // 1. Check in-memory server cache
  if (geocodeCache.has(cacheKey)) {
    const cached = geocodeCache.get(cacheKey)!;
    return {
      query,
      name: cached.name,
      displayName: cached.displayName,
      lat: cached.lat,
      lng: cached.lng,
      source: "cache",
    };
  }

  // 2. Check curated dictionary
  const normalized = cacheKey.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  if (CURATED_SRI_LANKA_COORDS[normalized]) {
    const item = CURATED_SRI_LANKA_COORDS[normalized];
    geocodeCache.set(cacheKey, { lat: item.lat, lng: item.lng, displayName: `${item.name}, Sri Lanka`, name: item.name });
    return {
      query,
      name: item.name,
      displayName: `${item.name}, Sri Lanka`,
      lat: item.lat,
      lng: item.lng,
      source: "curated",
    };
  }

  // 3. Free Photon API (Komoot / OpenStreetMap database, fast & CORS friendly)
  try {
    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(query + " Sri Lanka")}&limit=1`;
    const photonRes = await fetch(photonUrl, {
      signal: AbortSignal.timeout(3500),
      headers: { "Accept-Language": "en" },
    });

    if (photonRes.ok) {
      const photonData = await photonRes.json();
      if (photonData?.features?.[0]?.geometry?.coordinates) {
        const [lng, lat] = photonData.features[0].geometry.coordinates;
        const props = photonData.features[0].properties || {};
        const name = props.name || query;
        const displayName = [props.name, props.city, props.state, "Sri Lanka"].filter(Boolean).join(", ");

        const result = { lat, lng, displayName, name };
        geocodeCache.set(cacheKey, result);
        return {
          query,
          name,
          displayName,
          lat,
          lng,
          source: "photon",
        };
      }
    }
  } catch (err) {
    console.warn(`Photon geocoding error for "${query}":`, err);
  }

  // 4. Free OpenStreetMap Nominatim Fallback
  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      query + ", Sri Lanka"
    )}&countrycodes=lk&limit=1`;
    const nomRes = await fetch(nominatimUrl, {
      signal: AbortSignal.timeout(3500),
      headers: {
        "User-Agent": "OminiyetVillaTourApp/1.0 (info@ominiyet.com)",
        "Accept-Language": "en",
      },
    });

    if (nomRes.ok) {
      const nomData = await nomRes.json();
      if (Array.isArray(nomData) && nomData.length > 0) {
        const item = nomData[0];
        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lon);
        const name = item.name || query;
        const displayName = item.display_name || `${name}, Sri Lanka`;

        const result = { lat, lng, displayName, name };
        geocodeCache.set(cacheKey, result);
        return {
          query,
          name,
          displayName,
          lat,
          lng,
          source: "nominatim",
        };
      }
    }
  } catch (err) {
    console.warn(`Nominatim geocoding error for "${query}":`, err);
  }

  // 5. Try stripping qualifiers like "Gate", "Block 1", "Park", "National Park", "Entrance" and retry Photon
  const stripped = query
    .replace(/\b(gate|entrance|block\s*\d+|national park|park|safari|zone|station|stop)\b/gi, "")
    .trim();

  if (stripped && stripped.length > 2 && stripped.toLowerCase() !== query.toLowerCase()) {
    try {
      const strippedRes = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(stripped + " Sri Lanka")}&limit=1`,
        { signal: AbortSignal.timeout(3000) }
      );
      if (strippedRes.ok) {
        const data = await strippedRes.json();
        if (data?.features?.[0]?.geometry?.coordinates) {
          const [lng, lat] = data.features[0].geometry.coordinates;
          const result = { lat, lng, displayName: `${query}, Sri Lanka`, name: query };
          geocodeCache.set(cacheKey, result);
          return {
            query,
            name: query,
            displayName: `${query}, Sri Lanka`,
            lat,
            lng,
            source: "photon",
          };
        }
      }
    } catch {
      // ignore
    }
  }

  // 6. Fuzzy match in curated list
  for (const [key, item] of Object.entries(CURATED_SRI_LANKA_COORDS)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      const result = { lat: item.lat, lng: item.lng, displayName: `${query}, Sri Lanka`, name: query };
      geocodeCache.set(cacheKey, result);
      return {
        query,
        name: query,
        displayName: `${query}, Sri Lanka`,
        lat: item.lat,
        lng: item.lng,
        source: "curated",
      };
    }
  }

  // 7. Last resort fallback in Southern Sri Lanka
  const fallback = { lat: 6.2804, lng: 81.2871, name: query, displayName: `${query}, Sri Lanka` };
  geocodeCache.set(cacheKey, fallback);
  return {
    query,
    name: query,
    displayName: `${query}, Sri Lanka`,
    lat: fallback.lat,
    lng: fallback.lng,
    source: "fallback",
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  if (!q) {
    return NextResponse.json({ success: false, message: "Missing location query 'q'" }, { status: 400 });
  }

  const result = await geocodeSingleLocation(q);
  return NextResponse.json({ success: true, data: result });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const queries: string[] = Array.isArray(body?.queries) ? body.queries : [];

    if (queries.length === 0) {
      return NextResponse.json({ success: false, message: "Missing queries array" }, { status: 400 });
    }

    // Resolve all queries concurrently
    const results = await Promise.all(queries.map((q) => geocodeSingleLocation(q)));

    return NextResponse.json({
      success: true,
      data: results,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || "Geocoding error" }, { status: 500 });
  }
}
