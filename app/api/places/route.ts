import { NextResponse } from "next/server";

export interface PlaceItem {
  id: string;
  name: string;
  fullName: string;
  city?: string;
  badge?: string;
}

const DEFAULT_POPULAR_PLACES: PlaceItem[] = [
  { id: "cmb-airport", name: "Bandaranaike Intl Airport (CMB)", fullName: "Katunayake, Colombo, Sri Lanka", badge: "Airport" },
  { id: "hri-airport", name: "Mattala Rajapaksa Intl Airport (HRI)", fullName: "Mattala, Hambantota, Sri Lanka", badge: "Airport" },
  { id: "colombo-city", name: "Colombo City Center / Fort", fullName: "Colombo, Western Province, Sri Lanka", badge: "Capital" },
  { id: "bentota-aluthgama", name: "Bentota & Aluthgama Hub", fullName: "Bentota & Aluthgama, Southern Province, Sri Lanka", badge: "Popular" },
  { id: "negombo-beach", name: "Negombo Coastal Beach", fullName: "Negombo, Gampaha District, Sri Lanka", badge: "Beach" },
  { id: "kandy", name: "Kandy — Sacred Hill Capital", fullName: "Kandy, Central Province, Sri Lanka", badge: "Heritage" },
  { id: "galle-fort", name: "Galle Dutch Fort & City", fullName: "Galle, Southern Province, Sri Lanka", badge: "Heritage" },
  { id: "mirissa", name: "Mirissa & Weligama Bay", fullName: "Mirissa, Matara District, Sri Lanka", badge: "Beach" },
  { id: "ella", name: "Ella & Demodara Highlands", fullName: "Ella, Badulla District, Sri Lanka", badge: "Highlands" },
  { id: "nuwara-eliya", name: "Nuwara Eliya (Little England)", fullName: "Nuwara Eliya, Central Province, Sri Lanka", badge: "Scenic" },
  { id: "sigiriya", name: "Sigiriya Lion Rock & Dambulla", fullName: "Sigiriya, Matale District, Sri Lanka", badge: "UNESCO" },
  { id: "yala", name: "Yala National Park Safari", fullName: "Tissamaharama, Southern Province, Sri Lanka", badge: "Safari" },
  { id: "unawatuna", name: "Unawatuna & Thalpe", fullName: "Unawatuna, Galle District, Sri Lanka", badge: "Beach" },
  { id: "hikkaduwa", name: "Hikkaduwa & Coral Sanctuary", fullName: "Hikkaduwa, Southern Province, Sri Lanka", badge: "Beach" },
  { id: "ahangama", name: "Ahangama & Midigama Surf Hub", fullName: "Ahangama, Galle District, Sri Lanka", badge: "Surf" },
  { id: "tangalle", name: "Tangalle & Goyambokka", fullName: "Tangalle, Hambantota District, Sri Lanka", badge: "Coast" },
  { id: "trincomalee", name: "Trincomalee & Nilaveli", fullName: "Trincomalee, Eastern Province, Sri Lanka", badge: "East Coast" },
  { id: "arugam-bay", name: "Arugam Bay Surf Haven", fullName: "Arugam Bay, Ampara District, Sri Lanka", badge: "Surf" },
  { id: "jaffna", name: "Jaffna Peninsula & City", fullName: "Jaffna, Northern Province, Sri Lanka", badge: "North" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  // If query is empty or short, return curated popular Sri Lankan hubs
  if (q.length < 2) {
    return NextResponse.json({
      success: true,
      data: DEFAULT_POPULAR_PLACES,
    });
  }

  // Filter curated defaults that match locally
  const qLower = q.toLowerCase();
  const localMatches = DEFAULT_POPULAR_PLACES.filter(
    (p) =>
      p.name.toLowerCase().includes(qLower) ||
      p.fullName.toLowerCase().includes(qLower)
  );

  // 1. Try Photon Geocoding API (OpenStreetMap data, fast and no strict rate limits)
  try {
    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8`;
    const photonRes = await fetch(photonUrl, {
      signal: AbortSignal.timeout(2500),
      headers: { "Accept-Language": "en" },
    });

    if (photonRes.ok) {
      const photonData = await photonRes.json();
      const features = photonData?.features || [];

      // Prioritize Sri Lanka results (countrycode === "LK")
      const lkFeatures = features.filter((f: any) => f.properties?.countrycode === "LK");
      const chosenFeatures = lkFeatures.length > 0 ? lkFeatures : features.slice(0, 5);

      if (chosenFeatures.length > 0) {
        const photonPlaces: PlaceItem[] = chosenFeatures.map((f: any, idx: number) => {
          const p = f.properties || {};
          const name = p.name || p.street || p.city || "Sri Lanka Location";
          const parts = [p.name, p.district || p.county, p.city || p.state, p.country].filter(Boolean);
          const fullName = parts.join(", ");
          const badge =
            p.type === "city" || p.osm_value === "city"
              ? "City"
              : p.type === "town" || p.osm_value === "town"
              ? "Town"
              : p.osm_key === "tourism" || p.osm_key === "amenity"
              ? "Attraction"
              : p.osm_key === "aeroway"
              ? "Airport"
              : undefined;

          return {
            id: `photon-${p.osm_id || idx}`,
            name,
            fullName,
            city: p.city || p.district || p.state,
            badge,
          };
        });

        // Merge with local matches
        const seen = new Set<string>();
        const combined: PlaceItem[] = [];
        for (const item of [...photonPlaces, ...localMatches]) {
          const key = item.name.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            combined.push(item);
          }
        }

        return NextResponse.json({
          success: true,
          data: combined.slice(0, 10),
        });
      }
    }
  } catch {
    // Continue to Nominatim fallback
  }

  // 2. Free OpenStreetMap Nominatim search for any town, street, hotel, or village in Sri Lanka
  try {
    const osmUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      q
    )}&countrycodes=lk&limit=8&addressdetails=1`;

    const osmRes = await fetch(osmUrl, {
      signal: AbortSignal.timeout(3000),
      headers: {
        "User-Agent": "OminiyetToursTravel/1.0 (contact@ominiyet.com)",
        "Accept-Language": "en",
      },
    });

    if (osmRes.ok) {
      const osmData = await osmRes.json();
      if (Array.isArray(osmData) && osmData.length > 0) {
        const osmPlaces: PlaceItem[] = osmData.map((item: any) => {
          const mainName = item.name || item.display_name.split(",")[0].trim();
          const city =
            item.address?.city ||
            item.address?.town ||
            item.address?.village ||
            item.address?.suburb ||
            item.address?.state_district;

          return {
            id: `osm-${item.place_id}`,
            name: mainName,
            fullName: item.display_name,
            city,
            badge: item.type === "city" || item.type === "town" ? "Town" : item.class === "tourism" ? "Tourism" : undefined,
          };
        });

        // Merge results: deduplicate by lowercase name
        const seen = new Set<string>();
        const combined: PlaceItem[] = [];

        for (const item of [...osmPlaces, ...localMatches]) {
          const key = item.name.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            combined.push(item);
          }
        }

        return NextResponse.json({
          success: true,
          data: combined.slice(0, 10),
        });
      }
    }
  } catch (err) {
    // Graceful fallback to local matches
  }

  return NextResponse.json({
    success: true,
    data: localMatches.length > 0 ? localMatches : DEFAULT_POPULAR_PLACES,
  });
}
