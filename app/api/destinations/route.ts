import { NextResponse } from "next/server";

interface DestinationItem {
  id: string;
  name: string;
  desc: string;
  badge?: string;
  category?: string;
  imageUrl?: string;
}

// Curated high-priority Sri Lankan tourist attractions
const TOP_TOURIST_DESTINATIONS: DestinationItem[] = [
  {
    id: "all",
    name: "All Destinations",
    desc: "Explore entire Sri Lanka — beaches, culture & highlands",
    badge: "Island-wide",
    category: "all",
  },
  {
    id: "sigiriya",
    name: "Sigiriya Lion Rock & Cultural Triangle",
    desc: "5th-century ancient sky fortress, fresco galleries & water gardens",
    badge: "Most Popular",
    category: "cultural",
  },
  {
    id: "ella",
    name: "Ella & Demodara Highlands",
    desc: "Nine Arch Bridge, Little Adam's Peak & emerald tea gorges",
    badge: "Trending",
    category: "hills",
  },
  {
    id: "galle-fort",
    name: "Galle Dutch Fort & Southern Coast",
    desc: "400-year-old UNESCO sea ramparts, cobblestone lanes & lighthouses",
    badge: "UNESCO",
    category: "south",
  },
  {
    id: "kandy",
    name: "Kandy — Sacred Hill Capital",
    desc: "Temple of the Sacred Tooth Relic, Royal Botanical Gardens & lake",
    badge: "Heritage",
    category: "cultural",
  },
  {
    id: "mirissa",
    name: "Mirissa & Weligama Bay",
    desc: "Blue whale & dolphin watching, surf breaks & Coconut Tree Hill",
    badge: "Marine",
    category: "south",
  },
  {
    id: "yala",
    name: "Yala National Park",
    desc: "World's highest concentration of leopards, sloth bears & wild elephants",
    badge: "Safari",
    category: "wildlife",
  },
  {
    id: "horton-plains",
    name: "Horton Plains & World's End",
    desc: "Cloud forest plateau, 880m sheer drop abyss & Baker's Falls",
    badge: "Hiking",
    category: "hills",
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya (Little England)",
    desc: "Colonial manors, single-estate Ceylon tea factories & misty peaks",
    badge: "Highlands",
    category: "hills",
  },
  {
    id: "bentota",
    name: "Bentota & Madu River",
    desc: "Golden ocean beaches, jet skiing & mangrove river safari",
    badge: "Water Sports",
    category: "south",
  },
  {
    id: "trincomalee",
    name: "Trincomalee & Pigeon Island",
    desc: "Snorkeling with blacktip reef sharks, turtles & Swami Rock temple",
    badge: "Coral Reef",
    category: "east",
  },
  {
    id: "minneriya",
    name: "Minneriya National Park",
    desc: "The famous Elephant Gathering — hundreds of wild Asian elephants",
    badge: "Elephants",
    category: "wildlife",
  },
  {
    id: "sinharaja",
    name: "Sinharaja Virgin Rainforest",
    desc: "UNESCO primary tropical rainforest teeming with endemic wildlife",
    badge: "Biodiversity",
    category: "wildlife",
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay Surf Haven",
    desc: "World-class right-hand point breaks, bohemian cafes & lagoons",
    badge: "Surfing",
    category: "east",
  },
  {
    id: "dambulla",
    name: "Dambulla Royal Cave Temple",
    desc: "Five prehistoric cave shrines packed with gilded statues & murals",
    badge: "Ancient",
    category: "cultural",
  },
  {
    id: "adams-peak",
    name: "Adam's Peak (Sri Pada)",
    desc: "Sacred mountain pilgrimage hike culminating in a legendary sunrise",
    badge: "Pilgrimage",
    category: "hills",
  },
  {
    id: "anuradhapura",
    name: "Anuradhapura Sacred Kingdom",
    desc: "2,000-year-old stupas, Ruwanwelisaya & the sacred Jaya Sri Maha Bodhi",
    badge: "Sacred",
    category: "cultural",
  },
  {
    id: "polonnaruwa",
    name: "Polonnaruwa Medieval City",
    desc: "Royal palace ruins, monumental granite statues & Gal Vihara",
    badge: "Ruins",
    category: "cultural",
  },
  {
    id: "wilpattu",
    name: "Wilpattu National Park",
    desc: "Natural rainwater villus, dense dry zone forests & elusive leopards",
    badge: "Wilderness",
    category: "wildlife",
  },
  {
    id: "jaffna",
    name: "Jaffna & Northern Peninsula",
    desc: "Nallur Kandaswamy Kovil, historic fort & distinct Tamil culture",
    badge: "Culture",
    category: "north",
  },
  {
    id: "udawalawe",
    name: "Udawalawe National Park",
    desc: "Guaranteed wild elephant sightings & Elephant Transit Home rehabilitation",
    badge: "Wildlife",
    category: "wildlife",
  },
  {
    id: "kitulgala",
    name: "Kitulgala Adventure Hub",
    desc: "White-water rafting along the Kelani River gorge & jungle canyoning",
    badge: "Adventure",
    category: "hills",
  },
  {
    id: "colombo-airport",
    name: "Bandaranaike Intl Airport (CMB)",
    desc: "Primary international flight gateway in Katunayake / Negombo",
    badge: "Airport",
    category: "transfer",
  },
  {
    id: "colombo",
    name: "Colombo Capital Hub",
    desc: "Lotus Tower, colonial Pettah bazaars & oceanfront Galle Face Green",
    badge: "Capital",
    category: "city",
  },
];

export async function GET() {
  const result: DestinationItem[] = [...TOP_TOURIST_DESTINATIONS];
  const existingSlugs = new Set(result.map((d) => d.id.toLowerCase()));
  const existingNames = new Set(result.map((d) => d.name.toLowerCase()));

  // 1. Try to fetch dynamic destinations from local backend API (http://localhost:8082)
  try {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
    const res = await fetch(`${apiBase}/api/v1/public/destinations`, {
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });

    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.data)) {
        for (const item of json.data) {
          if (!item.name) continue;
          const slug = (item.slug || item.id || item.name)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-");

          // Skip if already in list
          if (existingSlugs.has(slug) || existingNames.has(item.name.toLowerCase())) {
            continue;
          }

          existingSlugs.add(slug);
          existingNames.add(item.name.toLowerCase());

          result.push({
            id: slug,
            name: item.name,
            desc: item.sub || item.tag || item.regionLabel || "Top Tourist Destination",
            badge: item.badgeText || item.tag?.split("·")[0]?.trim() || "Popular",
            imageUrl: item.imageUrl,
          });
        }
      }
    }
  } catch {
    // Backend API offline or timed out, continue to external free sources
  }

  // 2. Query free open Wikipedia API for additional famous tourist landmarks in Sri Lanka
  try {
    const wikiUrl =
      "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&list=categorymembers&cmtitle=Category:Tourist_attractions_in_Sri_Lanka&cmlimit=25";
    const wikiRes = await fetch(wikiUrl, {
      signal: AbortSignal.timeout(2000),
      headers: { "User-Agent": "OminiyetToursBot/1.0 (travel@ominiyet.com)" },
    });

    if (wikiRes.ok) {
      const wikiJson = await wikiRes.json();
      const members = wikiJson?.query?.categorymembers || [];

      for (const m of members) {
        // Exclude category pages (ns 14) and meta lists
        if (m.ns !== 0 || !m.title || m.title.startsWith("List of") || m.title.startsWith("Category:")) {
          continue;
        }

        const title = m.title.trim();
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

        if (existingSlugs.has(slug) || existingNames.has(title.toLowerCase())) {
          continue;
        }

        existingSlugs.add(slug);
        existingNames.add(title.toLowerCase());

        result.push({
          id: `wiki-${slug}`,
          name: title,
          desc: "Famous Tourist Attraction in Sri Lanka",
          badge: "Must Visit",
        });
      }
    }
  } catch {
    // Wikipedia API fallback
  }

  return NextResponse.json({
    success: true,
    count: result.length,
    data: result,
  });
}
