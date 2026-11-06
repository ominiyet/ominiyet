import { NextResponse } from "next/server";

export interface PlaceItem {
  id: string;
  name: string;
  fullName: string;
  city?: string;
  badge?: string;
  keywords?: string[];
}

const DEFAULT_POPULAR_PLACES: PlaceItem[] = [
  {
    id: "cmb-airport",
    name: "Bandaranaike Intl Airport (CMB)",
    fullName: "Katunayake, Colombo, Western Province, Sri Lanka",
    city: "Katunayake",
    badge: "Airport",
    keywords: ["cmb", "airport", "colombo airport", "katunayake", "bia", "bandaranaike", "international airport"],
  },
  {
    id: "hri-airport",
    name: "Mattala Rajapaksa Intl Airport (HRI)",
    fullName: "Mattala, Hambantota District, Southern Province, Sri Lanka",
    city: "Mattala",
    badge: "Airport",
    keywords: ["hri", "airport", "mattala", "hambantota airport", "mria"],
  },
  {
    id: "rml-airport",
    name: "Ratmalana Airport (RML)",
    fullName: "Ratmalana, Colombo, Western Province, Sri Lanka",
    city: "Ratmalana",
    badge: "Airport",
    keywords: ["rml", "ratmalana", "airport", "colombo domestic airport"],
  },
  {
    id: "colombo-city",
    name: "Colombo City Center / Fort",
    fullName: "Colombo, Western Province, Sri Lanka",
    city: "Colombo",
    badge: "Capital",
    keywords: ["colombo", "fort", "galle face", "pettah", "kollupitiya", "city"],
  },
  {
    id: "bentota-aluthgama",
    name: "Bentota & Aluthgama Hub",
    fullName: "Bentota & Aluthgama, Galle District, Southern Province, Sri Lanka",
    city: "Bentota",
    badge: "Popular",
    keywords: ["bentota", "aluthgama", "beruwala", "beach", "resort"],
  },
  {
    id: "negombo-beach",
    name: "Negombo Coastal Beach",
    fullName: "Negombo, Gampaha District, Western Province, Sri Lanka",
    city: "Negombo",
    badge: "Beach",
    keywords: ["negombo", "beach", "lagoon", "porutota"],
  },
  {
    id: "kandy",
    name: "Kandy — Sacred Hill Capital",
    fullName: "Kandy, Central Province, Sri Lanka",
    city: "Kandy",
    badge: "Heritage",
    keywords: ["kandy", "temple of the tooth", "peradeniya", "hill country"],
  },
  {
    id: "galle-fort",
    name: "Galle Dutch Fort & City",
    fullName: "Galle, Southern Province, Sri Lanka",
    city: "Galle",
    badge: "Heritage",
    keywords: ["galle", "fort", "dutch fort", "lighthouse", "rampats"],
  },
  {
    id: "mirissa",
    name: "Mirissa & Weligama Bay",
    fullName: "Mirissa, Matara District, Southern Province, Sri Lanka",
    city: "Mirissa",
    badge: "Beach",
    keywords: ["mirissa", "weligama", "whale watching", "surf", "coconut tree hill"],
  },
  {
    id: "ella",
    name: "Ella & Demodara Highlands",
    fullName: "Ella, Badulla District, Uva Province, Sri Lanka",
    city: "Ella",
    badge: "Highlands",
    keywords: ["ella", "nine arch bridge", "little adams peak", "ravana falls"],
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya (Little England)",
    fullName: "Nuwara Eliya, Central Province, Sri Lanka",
    city: "Nuwara Eliya",
    badge: "Scenic",
    keywords: ["nuwara eliya", "little england", "gregory lake", "tea hills"],
  },
  {
    id: "sigiriya",
    name: "Sigiriya Lion Rock & Dambulla",
    fullName: "Sigiriya, Matale District, Central Province, Sri Lanka",
    city: "Sigiriya",
    badge: "UNESCO",
    keywords: ["sigiriya", "lion rock", "pidurangala", "dambulla", "cave temple"],
  },
  {
    id: "yala",
    name: "Yala National Park Safari",
    fullName: "Tissamaharama, Southern Province, Sri Lanka",
    city: "Tissamaharama",
    badge: "Safari",
    keywords: ["yala", "safari", "tissamaharama", "leopard", "wildlife"],
  },
  {
    id: "unawatuna",
    name: "Unawatuna & Thalpe",
    fullName: "Unawatuna, Galle District, Southern Province, Sri Lanka",
    city: "Unawatuna",
    badge: "Beach",
    keywords: ["unawatuna", "thalpe", "jungle beach"],
  },
  {
    id: "hikkaduwa",
    name: "Hikkaduwa & Coral Sanctuary",
    fullName: "Hikkaduwa, Galle District, Southern Province, Sri Lanka",
    city: "Hikkaduwa",
    badge: "Beach",
    keywords: ["hikkaduwa", "coral sanctuary", "turtle beach"],
  },
  {
    id: "ahangama",
    name: "Ahangama & Midigama Surf Hub",
    fullName: "Ahangama, Galle District, Southern Province, Sri Lanka",
    city: "Ahangama",
    badge: "Surf",
    keywords: ["ahangama", "midigama", "kaballana", "surf"],
  },
  {
    id: "tangalle",
    name: "Tangalle & Goyambokka",
    fullName: "Tangalle, Hambantota District, Southern Province, Sri Lanka",
    city: "Tangalle",
    badge: "Coast",
    keywords: ["tangalle", "goyambokka", "silent beach"],
  },
  {
    id: "trincomalee",
    name: "Trincomalee & Nilaveli",
    fullName: "Trincomalee, Eastern Province, Sri Lanka",
    city: "Trincomalee",
    badge: "East Coast",
    keywords: ["trincomalee", "nilaveli", "pigeon island", "uppuveli"],
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay Surf Haven",
    fullName: "Arugam Bay, Ampara District, Eastern Province, Sri Lanka",
    city: "Arugam Bay",
    badge: "Surf",
    keywords: ["arugam bay", "surf point", "whiskey point", "panama"],
  },
  {
    id: "jaffna",
    name: "Jaffna Peninsula & City",
    fullName: "Jaffna, Northern Province, Sri Lanka",
    city: "Jaffna",
    badge: "North",
    keywords: ["jaffna", "nallur", "jaffna fort", "point pedro"],
  },
  {
    id: "udawalawe",
    name: "Udawalawe National Park",
    fullName: "Udawalawe, Sabaragamuwa / Southern Province, Sri Lanka",
    city: "Udawalawe",
    badge: "Wildlife",
    keywords: ["udawalawe", "elephant transit home", "safari"],
  },
  {
    id: "wilpattu",
    name: "Wilpattu National Park",
    fullName: "Wilpattu, North Western / North Central Province, Sri Lanka",
    city: "Wilpattu",
    badge: "Safari",
    keywords: ["wilpattu", "safari", "leopards", "lakes"],
  },
];

interface PhotonFeature {
  properties?: {
    osm_id?: number | string;
    name?: string;
    street?: string;
    district?: string;
    county?: string;
    city?: string;
    state?: string;
    country?: string;
    countrycode?: string;
    type?: string;
    osm_key?: string;
    osm_value?: string;
  };
}

interface NominatimItem {
  place_id?: number | string;
  name?: string;
  display_name: string;
  type?: string;
  class?: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    suburb?: string;
    state_district?: string;
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  // If query is empty or 1 character, return curated popular Sri Lankan hubs
  if (q.length < 2) {
    return NextResponse.json({
      success: true,
      data: DEFAULT_POPULAR_PLACES,
    });
  }

  // Filter curated defaults that match locally
  const qLower = q.toLowerCase();
  const localMatches = DEFAULT_POPULAR_PLACES.filter((p) => {
    if (p.name.toLowerCase().includes(qLower) || p.fullName.toLowerCase().includes(qLower)) {
      return true;
    }
    if (p.keywords && p.keywords.some((k) => k.toLowerCase().includes(qLower) || qLower.includes(k.toLowerCase()))) {
      return true;
    }
    return false;
  });

  // 1. Try Photon Geocoding API with Sri Lanka bounding box and center coordinate bias
  try {
    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      q
    )}&bbox=79.5,5.8,82.0,9.9&lat=7.8731&lon=80.7718&limit=10`;

    const photonRes = await fetch(photonUrl, {
      signal: AbortSignal.timeout(2800),
      headers: { "Accept-Language": "en" },
    });

    if (photonRes.ok) {
      const photonData = await photonRes.json();
      const features = photonData?.features || [];

      // Prioritize Sri Lanka results (countrycode === "LK" or within bounding box)
      const lkFeatures = features.filter(
        (f: PhotonFeature) =>
          f.properties?.countrycode === "LK" ||
          (f.properties?.country && f.properties.country.toLowerCase().includes("lanka"))
      );
      const chosenFeatures = lkFeatures.length > 0 ? lkFeatures : features.slice(0, 6);

      if (chosenFeatures.length > 0) {
        const photonPlaces: PlaceItem[] = chosenFeatures.map((f: PhotonFeature, idx: number) => {
          const p = f.properties || {};
          const name = p.name || p.street || p.city || "Sri Lanka Location";
          const parts = [
            p.name,
            p.street,
            p.district || p.county,
            p.city || p.state,
            "Sri Lanka",
          ].filter(Boolean);
          const fullName = parts.join(", ");
          const badge =
            p.osm_key === "aeroway" || (p.name && p.name.toLowerCase().includes("airport"))
              ? "Airport"
              : p.osm_key === "tourism" && (p.osm_value === "hotel" || p.osm_value === "resort")
              ? "Hotel"
              : p.osm_key === "tourism" || p.osm_key === "amenity"
              ? "Attraction"
              : p.type === "city" || p.osm_value === "city"
              ? "City"
              : p.type === "town" || p.osm_value === "town"
              ? "Town"
              : undefined;

          return {
            id: `photon-${p.osm_id || idx}`,
            name,
            fullName,
            city: p.city || p.district || p.state,
            badge,
          };
        });

        // Merge: localMatches first if relevant (e.g. airport keyword match), then photonPlaces
        const seen = new Set<string>();
        const combined: PlaceItem[] = [];

        // If local matches exist and strongly match (like "airport" or "colombo"), prioritize them
        for (const item of [...localMatches, ...photonPlaces]) {
          const key = item.name.toLowerCase().trim();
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
        const osmPlaces: PlaceItem[] = osmData.map((item: NominatimItem) => {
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
            badge:
              item.type === "aeroway" || mainName.toLowerCase().includes("airport")
                ? "Airport"
                : item.type === "city" || item.type === "town"
                ? "Town"
                : item.class === "tourism"
                ? "Hotel / Tourism"
                : undefined,
          };
        });

        // Merge results: deduplicate by lowercase name
        const seen = new Set<string>();
        const combined: PlaceItem[] = [];

        for (const item of [...localMatches, ...osmPlaces]) {
          const key = item.name.toLowerCase().trim();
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
    // Graceful fallback to local matches
  }

  return NextResponse.json({
    success: true,
    data: localMatches.length > 0 ? localMatches : DEFAULT_POPULAR_PLACES,
  });
}
