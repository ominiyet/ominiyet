export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: string;
  regionLabel: string;
  tag: string;
  sub: string;
  badge?: { text: string; icon: string };
  imageUrl: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  isLarge?: boolean;

  // Foreigner Travel Guidance
  overview?: string;
  bestMonths?: string;
  recommendedDuration?: string;
  distanceFromVilla?: string;
  ticketInfo?: string;
  dressCode?: string;
  packingTips?: string;
  highlights?: string;
  villaExperience?: string;

  // Geolocation
  locationName?: string;
  latitude?: number;
  longitude?: number;
  displayOrder?: number;
}

export function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export const DEFAULT_DESTINATIONS: DestinationItem[] = [
  {
    id: "sigiriya",
    slug: "sigiriya",
    name: "Sigiriya",
    region: "cultural",
    regionLabel: "Cultural Triangle",
    tag: "UNESCO Heritage · Cultural Triangle",
    sub: "5th century rock fortress rising 200m above the jungle",
    badge: { text: "#1 in 2026", icon: "🔥" },
    isLarge: true,
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80,https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp,https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    overview:
      "Often heralded as the Eighth Wonder of the World, Sigiriya is an ancient citadel built by King Kashyapa in the 5th century AD. Rising precipitously 200 meters from the central plains, the rock palace features breathtaking frescoes of heavenly maidens, a mirror-glazed wall etched with centuries of traveler poetry, and colossal lion paws guarding the final precipitous staircase.",
    bestMonths: "January – September (Early Morning Climbs)",
    recommendedDuration: "Full Day Excursion",
    distanceFromVilla: "210 km (~4.5 hrs via Expressway)",
    ticketInfo:
      "$36 USD (approx. LKR 11,500) per adult foreigner. Credit cards and foreign currency are accepted at the main entrance ticket building. Pre-purchasing or arriving before 7:00 AM avoids long summit staircase bottlenecks.",
    dressCode:
      "Lightweight, breathable sports attire with sturdy walking shoes (1,200 steep metal steps). While shoulders and knees need not be covered on the rock summit, modest temple attire is required if you also visit neighboring Dambulla cave temples.",
    packingTips:
      "High-SPF sun protection, wide-brim hat, minimum 1.5L drinking water, camera with neck strap, and light snacks. Avoid plastic bags as local macaques are inquisitive.",
    highlights:
      "Lion Paw Gateway, 5th-Century Frescoes of the Cloud Maidens, Polished Mirror Wall with Ancient Graffiti, Royal Water & Boulder Gardens, Sunset view of Pidurangala Rock.",
    villaExperience:
      "Ominiyet Villa arranges a private climate-controlled luxury vehicle with an English-speaking chauffeur-guide, an early 5:30 AM departure complete with a chef-packed breakfast hamper, express ticket assistance, and a peaceful evening return to our pool.",
    locationName: "Sigiriya Rock Fortress, Central Province",
    latitude: 7.957,
    longitude: 80.7603,
    displayOrder: 1,
  },
  {
    id: "ella",
    slug: "ella",
    name: "Ella",
    region: "hills",
    regionLabel: "Hill Country",
    tag: "Hill Country · Trains",
    sub: "Nine Arches Bridge & tea-scented mountain air",
    badge: { text: "Trending", icon: "⚡" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=80,https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM99bNUvWQ6ja5IHXhcB5qH3SWNTmh3l58_QYCuJX83mD4ZDpOoqyIjR0a&s=10,https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
    overview:
      "Tucked into the mist-shrouded green amphitheater of Sri Lanka's high country, Ella is a magnetic haven for hikers, photographers, and railway enthusiasts. Marvel at the colonial-era Nine Arches Bridge as vintage red diesel locomotives glide through lush tea slopes and emerald cloud forests.",
    bestMonths: "Year-Round (Crispest views: January – May)",
    recommendedDuration: "Full Day or Overnight Stay",
    distanceFromVilla: "195 km (~3.5 hrs via Wellawaya)",
    ticketInfo:
      "Access to the Nine Arches Bridge and Little Adam's Peak viewpoints is free. Reserved 1st Class observation train tickets cost $10 – $15 USD and should be booked weeks in advance.",
    dressCode:
      "Comfortable hiking clothing with layers. Temperatures are warm and sunny by day (24°C) but quickly drop to a refreshing 16°C in the evenings.",
    packingTips:
      "Hiking shoes with good traction for dirt tracks, rain poncho or umbrella, sunglasses, and camera with a wide lens.",
    highlights:
      "Nine Arches Demodara Viaduct Train Crossings (approx. 9:30 AM, 11:45 AM & 3:30 PM), Little Adam's Peak 360° summit panoramic view, Ravana Falls cascade, Ceylon tea factory tasting tours.",
    villaExperience:
      "We pre-book your scenic train observation car tickets, coordinate private pickup at the mountain platform, and prepare bespoke picnic hampers for a memorable highland excursion.",
    locationName: "Ella & Demodara, Badulla District",
    latitude: 6.8768,
    longitude: 81.0608,
    displayOrder: 2,
  },
  {
    id: "kandy",
    slug: "kandy",
    name: "Kandy",
    region: "cultural",
    regionLabel: "Cultural Triangle",
    tag: "Culture · Heritage",
    sub: "Temple of the Sacred Tooth Relic",
    badge: { text: "UNESCO", icon: "🏛️" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1200&q=80,https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=q6EwqWpWcRk",
    overview:
      "The last royal bastion of Sri Lankan monarchs, Kandy is anchored around an idyllic central lake encircled by rainforested peaks. It houses the sacred relic of the tooth of the Buddha within the venerated Sri Dalada Maligawa, serving as the epicentre of Buddhist culture and pageantry.",
    bestMonths: "December – April & July/August (Esala Perahera)",
    recommendedDuration: "Full Day Excursion",
    distanceFromVilla: "180 km (~3.5 hrs via Central Expressway)",
    ticketInfo:
      "Temple of the Tooth entry is $15 USD (~LKR 2,000). Royal Botanical Gardens entry is $10 USD (~LKR 3,000). Tickets available at on-site automated kiosks or ticketing counters.",
    dressCode:
      "Strict Temple Code: Shoulders and knees MUST be covered in white or respectful muted attire. Shoes must be deposited at the outer counter. Bring thick socks as stone flagstones get hot in midday sun.",
    packingTips:
      "Slip-on shoes for easy shoe-check, socks, lotus flower offering tokens, camera without flash inside inner shrines.",
    highlights:
      "Sri Dalada Maligawa Puja ceremony with ceremonial drumming, Peradeniya Royal Botanic Orchid House, Kandy Lake promenade, Traditional Kandyan cultural dance performances.",
    villaExperience:
      "Private cultural historian guides, VIP front-row seating during festive processions, and reserved dining at heritage hillside pavilions overlooking the Mahaweli River.",
    locationName: "Kandy Sacred City, Central Province",
    latitude: 7.2936,
    longitude: 80.6413,
    displayOrder: 3,
  },
  {
    id: "galle",
    slug: "galle",
    name: "Galle",
    region: "south",
    regionLabel: "Southern Coast",
    tag: "Dutch Fort · Southern Coast",
    sub: "Colonial fort walls meeting tropical ocean",
    badge: { text: "Villa Hub", icon: "💎" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=80,https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=V3sD1XlV7wQ",
    overview:
      "A living 17th-century UNESCO World Heritage bastion where Portuguese and Dutch colonial architecture blends with tropical seaside vibrancy. Cobblestone alleyways feature designer boutiques, historic spice courtyards, artisan jewellers, and sunset ramparts where waves crash against coral battlements.",
    bestMonths: "November – April (Glorious coastal sunshine)",
    recommendedDuration: "Half Day or Sunset Evening",
    distanceFromVilla: "8 km (~12 mins from Ominiyet Villa!)",
    ticketInfo:
      "Free entry to Galle Fort ramparts, streets, and lighthouse promenade. Small entry fee ($5 USD) for the National Maritime Museum and Dutch Reformed Church preservation.",
    dressCode:
      "Casual chic, linen shirts, sun dresses, comfortable walking sandals or sneakers for cobblestone streets.",
    packingTips:
      "Sunglasses, sunhat, credit cards for boutique shopping, camera for magical golden-hour rampart sunsets.",
    highlights:
      "Sunset stroll on the Dutch Ramparts & Flag Rock cliff diving, Iconic 1938 Galle Lighthouse, Pedlar Street cafes & artisan Ceylon gem boutiques, Dutch Hospital ocean-terrace dining.",
    villaExperience:
      "Located right on our doorstep! Ominiyet Villa provides complimentary luxury tuk-tuk and chauffeur drop-offs, curated walking guides, and VIP dinner reservations at the finest seaside tables.",
    locationName: "Galle Dutch Fort, Southern Province",
    latitude: 6.027,
    longitude: 80.217,
    displayOrder: 4,
  },
  {
    id: "mirissa",
    slug: "mirissa",
    name: "Mirissa",
    region: "south",
    regionLabel: "Southern Coast",
    tag: "Beach · Whale Watching",
    sub: "Blue whale sightings & golden sands",
    badge: { text: "Trending", icon: "⚡" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80,https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=1F8q2gGzB9o",
    overview:
      "World-renowned as one of the premier ocean frontiers for sighting the planet's largest living mammal—the mighty Blue Whale. Mirissa also boasts a crescent golden-sand beach, swaying palms atop Coconut Tree Hill, secret snorkeling coves, and lively beachside seafood grills.",
    bestMonths: "November – April (Peak Blue Whale Season)",
    recommendedDuration: "Morning Excursion (6:00 AM – 12:00 PM)",
    distanceFromVilla: "28 km (~30 mins along Southern Coast)",
    ticketInfo:
      "Eco-certified whale watching catamaran safaris range from $65 to $90 USD per person. Includes marine conservation permits and safety equipment.",
    dressCode: "Beachwear, swimsuits with light UV cover-ups, waterproof sandals.",
    packingTips:
      "Motion sickness prevention if susceptible, waterproof dry-bag for phones, polarized sunglasses to cut ocean glare, reef-safe sunscreen.",
    highlights:
      "Blue Whale & Sperm Whale oceanic encounters, Spinner dolphin pods jumping in boat wakes, Sunrise photography at Coconut Tree Hill, Sunset cocktails at Secret Beach.",
    villaExperience:
      "Early 5:45 AM private transfer, pre-booked premium upper-deck seating on reputable marine-biologist staffed yachts, and fresh breakfast boxes prepared by our villa chef.",
    locationName: "Mirissa Bay & Coastline, Matara",
    latitude: 5.9496,
    longitude: 80.455,
    displayOrder: 5,
  },
  {
    id: "yala",
    slug: "yala",
    name: "Yala National Park",
    region: "wildlife",
    regionLabel: "Wildlife & Safaris",
    tag: "Wildlife · Safari",
    sub: "World's highest leopard density",
    badge: { text: "Must-Visit", icon: "🐆" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=80,https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    overview:
      "Sri Lanka's flagship wildlife sanctuary encompasses nearly 1,000 square kilometers of thorny scrublands, lagoons, and granite monoliths touching the roaring Indian Ocean. Block 1 holds the highest documented density of leopards in the world, alongside wild elephants, sloth bears, and crocodiles.",
    bestMonths: "February – October (Waterholes draw high animal concentrations)",
    recommendedDuration: "Full Day (Early Dawn 5:30 AM or Sunset Safari)",
    distanceFromVilla: "140 km (~2 hrs via Southern Expressway)",
    ticketInfo:
      "Wildlife Conservation Department ticket fees: ~$45 – $75 USD per adult foreigner including entry permit, government tracker, and vehicle tax.",
    dressCode:
      "Neutral earthy tones (khaki, beige, olive; avoid bright red/neon colors). A lightweight windproof jacket is recommended for cool early morning open-top jeep drives.",
    packingTips:
      "Telephoto camera lens, high-power binoculars, dust scarf/bandana, sunglasses, and wet wipes.",
    highlights:
      "Panthera pardus kotiya (Sri Lankan Leopard) tracking, Elephant herds bathing in freshwater tanks, Sloth bears foraging in Palu season, Mugger and saltwater crocodiles.",
    villaExperience:
      "Private modified luxury 4x4 safari jeep with cushioned captain seats, veteran master tracker, chilled king coconut water, gourmet lunch hamper, and roundtrip villa transfer.",
    locationName: "Yala National Park (Block 1), Ruhuna",
    latitude: 6.3703,
    longitude: 81.5176,
    displayOrder: 6,
  },
  {
    id: "nuwara-eliya",
    slug: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "hills",
    regionLabel: "Hill Country",
    tag: "Tea Country · Cool Climate",
    sub: 'The "Little England" of Sri Lanka',
    badge: { text: "Highlands", icon: "☕" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80,https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=p4vA4Y0C-Jg",
    overview:
      "Perched at 1,868 meters elevation beneath Sri Lanka's tallest peak (Pidurutalagala), Nuwara Eliya is famed for its cool highland climate, manicured golf courses, colonial country manors, and miles of neat emerald tea estates producing the world's most prized Orange Pekoe Ceylon tea.",
    bestMonths: "February – May (Sunny, dry mountain weather)",
    recommendedDuration: "Full Day or 2 Days / 1 Night",
    distanceFromVilla: "215 km (~4.5 hrs scenic drive)",
    ticketInfo:
      "Pedro or Damro Ceylon Tea Factory tasting tour: $5 – $8 USD. Victoria Park entry: $2 USD. Hakgala Botanical Gardens: $10 USD.",
    dressCode:
      "Warm clothing! Temperatures typically hover between 12°C and 18°C. Bring a warm sweater, light down jacket, jeans, and closed shoes.",
    packingTips:
      "Fleece jacket, umbrella for mist showers, moisturizer/lip balm for crisp mountain air.",
    highlights:
      "Pedro Tea Estate factory processing & tea tasting, Grand Hotel Victorian High Tea, Lake Gregory paddle boats, Hakgala sub-tropical rose gardens.",
    villaExperience:
      "Private chauffeured mountain transport, high-tea table reservations at the historic Grand Hotel, and curated purchases of authentic single-estate artisan Ceylon teas.",
    locationName: "Nuwara Eliya Hill Station, Central Highlands",
    latitude: 6.9497,
    longitude: 80.7891,
    displayOrder: 7,
  },
  {
    id: "trincomalee",
    slug: "trincomalee",
    name: "Trincomalee",
    region: "east",
    regionLabel: "East Coast · Diving",
    tag: "East Coast · Diving",
    sub: "Crystal-clear bays & coral reefs",
    badge: { text: "Rising Star", icon: "★" },
    isLarge: false,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80,https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=5VjWl-p4Yc4",
    overview:
      "Home to one of the world's finest natural deepwater harbors, Trincomalee features powdery white sands, turquoise waters, and vibrant marine life at Pigeon Island National Park. Perched on a cliff 100 meters above the sea is the ancient Koneswaram Hindu temple overlooking Swami Rock.",
    bestMonths: "May – October (Prime season when east coast seas are crystal flat)",
    recommendedDuration: "2 Days / 1 Night or Multi-Day Package",
    distanceFromVilla: "360 km (Cross-island luxury expedition)",
    ticketInfo:
      "Pigeon Island National Park marine permit: ~$30 USD per foreigner. Boat hire for Pigeon Island: ~$35 USD per boat.",
    dressCode:
      "Beachwear and snorkeling gear for Pigeon Island. Conservative attire (shoulders and knees covered) for Koneswaram Kovil.",
    packingTips:
      "Snorkel and mask, reef-safe sunscreen, underwater camera or GoPro, light cotton clothing.",
    highlights:
      "Snorkeling with harmless blacktip reef sharks and sea turtles at Pigeon Island, Koneswaram Kovil clifftop temple, Nilaveli Beach relaxation, Marble Beach turquoise cove.",
    villaExperience:
      "Full-service cross-island private excursion package with private chauffeur, luxury boutique east coast partner stay, and certified PADI dive master guide.",
    locationName: "Trincomalee & Nilaveli, Eastern Province",
    latitude: 8.5874,
    longitude: 81.2152,
    displayOrder: 8,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveDestinations(): Promise<DestinationItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/destinations`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_DESTINATIONS;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((d: any) => ({
        id: d.id,
        slug: d.slug || d.id,
        name: d.name,
        region: d.region,
        regionLabel: d.regionLabel || d.region,
        tag: d.tag,
        sub: d.sub,
        badge: d.badgeText ? { text: d.badgeText, icon: d.badgeIcon || "★" } : undefined,
        imageUrl: d.imageUrl,
        galleryImages: d.galleryImages,
        youtubeVideoUrl: d.youtubeVideoUrl,
        isLarge: !!d.isLarge,
        overview: d.overview,
        bestMonths: d.bestMonths,
        recommendedDuration: d.recommendedDuration,
        distanceFromVilla: d.distanceFromVilla,
        ticketInfo: d.ticketInfo,
        dressCode: d.dressCode,
        packingTips: d.packingTips,
        highlights: d.highlights,
        villaExperience: d.villaExperience,
        locationName: d.locationName,
        latitude: d.latitude,
        longitude: d.longitude,
        displayOrder: d.displayOrder,
      }));
    }
    return DEFAULT_DESTINATIONS;
  } catch {
    return DEFAULT_DESTINATIONS;
  }
}

export async function fetchDestinationBySlug(slug: string): Promise<DestinationItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/destinations/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        return {
          id: d.id,
          slug: d.slug || d.id,
          name: d.name,
          region: d.region,
          regionLabel: d.regionLabel || d.region,
          tag: d.tag,
          sub: d.sub,
          badge: d.badgeText ? { text: d.badgeText, icon: d.badgeIcon || "★" } : undefined,
          imageUrl: d.imageUrl,
          galleryImages: d.galleryImages,
          youtubeVideoUrl: d.youtubeVideoUrl,
          isLarge: !!d.isLarge,
          overview: d.overview,
          bestMonths: d.bestMonths,
          recommendedDuration: d.recommendedDuration,
          distanceFromVilla: d.distanceFromVilla,
          ticketInfo: d.ticketInfo,
          dressCode: d.dressCode,
          packingTips: d.packingTips,
          highlights: d.highlights,
          villaExperience: d.villaExperience,
          locationName: d.locationName,
          latitude: d.latitude,
          longitude: d.longitude,
          displayOrder: d.displayOrder,
        };
      }
    }
  } catch {
    // fallback
  }

  // Fallback to local array
  const found = DEFAULT_DESTINATIONS.find(
    (d) => d.slug.toLowerCase() === slug.toLowerCase() || d.id.toLowerCase() === slug.toLowerCase()
  );
  return found || null;
}
