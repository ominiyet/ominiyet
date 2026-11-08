import React from "react";

export interface TourOperatorSchemaProps {
  name?: string;
  url?: string;
  logo?: string;
  telephone?: string;
  email?: string;
  description?: string;
  priceRange?: string;
  sameAs?: string[];
}

export function TourOperatorSchema({
  name = "Ominiyet Tours & Chauffeur Services",
  url = "https://ominiyet.com",
  logo = "https://ominiyet.com/logo.png",
  telephone = "+94706459413",
  email = "hello@ominiyet.lk",
  description = "Best tour operator and private chauffeur service in Sri Lanka offering tailor-made multi-day tour packages, 1-day tours, wildlife safaris, and Colombo airport transfers.",
  priceRange = "$$",
  sameAs = [
    "https://www.google.com/maps/search/?api=1&query=Ominiyet+Tours+Unawatuna+Sri+Lanka",
    "https://www.tripadvisor.com/Attraction_Review-Ominiyet_Tours_Sri_Lanka.html",
    "https://www.facebook.com/ominiyettours",
    "https://www.instagram.com/ominiyettours",
    "https://www.youtube.com/@ominiyettours",
  ],
}: TourOperatorSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["TouristInformationCenter", "TravelAgency"],
    name,
    alternateName: "Ominiyet Tours Sri Lanka",
    url,
    logo,
    image: logo,
    telephone,
    email,
    priceRange,
    description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "222/2A Matara Rd, Yaddehimulla",
      addressLocality: "Unawatuna, Galle",
      addressRegion: "Southern Province",
      postalCode: "80600",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.0112,
      longitude: 80.2492,
    },
    currenciesAccepted: "USD, EUR, GBP, AUD, LKR",
    paymentAccepted: "Cash, Bank Transfer, Visa, MasterCard",
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United States" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "3",
      reviewCount: "3",
    },
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export interface TouristTripDay {
  dayNumber: number;
  title: string;
  description: string;
  location?: string;
}

export interface TouristTripSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  touristType?: string[];
  price?: string | number;
  priceCurrency?: string;
  itinerary?: TouristTripDay[];
}

export function TouristTripSchema({
  name,
  description,
  url,
  image = "https://ominiyet.com/logo.png",
  touristType = ["International Tourists", "Couples", "Families", "Adventure Travelers"],
  price = "490.00",
  priceCurrency = "USD",
  itinerary = [],
}: TouristTripSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description,
    url,
    image,
    touristType,
    provider: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      url: "https://ominiyet.com",
      telephone: "+94706459413",
    },
    offers: {
      "@type": "Offer",
      price: price.toString(),
      priceCurrency,
      availability: "https://schema.org/InStock",
      url,
    },
    ...(itinerary.length > 0 && {
      itinerary: itinerary.map((item) => ({
        "@type": "Day",
        name: `Day ${item.dayNumber}: ${item.title}`,
        description: item.description,
        ...(item.location && {
          itinerary: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "TouristAttraction",
                name: item.location,
              },
            ],
          },
        }),
      })),
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQPageSchemaProps {
  faqs: FAQItem[];
}

export function FAQPageSchema({ faqs }: FAQPageSchemaProps) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export const DEFAULT_TOURIST_FAQS: FAQItem[] = [
  {
    question: "What is the best tour operator in Sri Lanka?",
    answer: "Ominiyet Tours is widely recommended by international travelers for private chauffeur journeys, custom multi-day tours, wildlife safaris, and 24/7 airport transfers with verified 4.7★ guest ratings.",
  },
  {
    question: "How much does a private driver cost in Sri Lanka?",
    answer: "A licensed, English-speaking private driver with an air-conditioned vehicle in Sri Lanka typically costs $55 to $75 USD per day for sedans (1–3 guests) and $80 to $110 USD per day for luxury family vans, all-inclusive of fuel, tolls, and driver lodging.",
  },
  {
    question: "Is Sri Lanka safe for tourists in 2025 and 2026?",
    answer: "Yes, Sri Lanka is very peaceful, welcoming, and safe for solo travelers, couples, and families. Hiring an experienced local chauffeur provides 24/7 security and seamless navigation.",
  },
  {
    question: "What is the best time of year to visit Sri Lanka?",
    answer: "Sri Lanka has a dual monsoon climate. The south and west coasts (Galle, Unawatuna, Mirissa, Colombo) are best from December to April. The east coast (Trincomalee, Arugam Bay) is best from May to September.",
  },
  {
    question: "How many days do you need in Sri Lanka?",
    answer: "A 7 to 10-day itinerary allows you to comfortably explore the Cultural Triangle (Sigiriya, Dambulla), Kandy, scenic Ella tea hills, Yala leopard safari, and Galle Fort with a private driver.",
  },
  {
    question: "Can we ride the scenic Kandy to Ella train if we have a private driver?",
    answer: "Yes! Ominiyet Tours drops you off at the departure station, transports your heavy suitcases ahead safely by car, and greets you on the arrival platform in Ella with chilled bottled water.",
  },
  {
    question: "What to wear when visiting Buddhist temples in Sri Lanka?",
    answer: "Shoulders and knees must be covered for both men and women. White or light-colored clothing is traditional, and shoes must be removed at temple entrances.",
  },
  {
    question: "Are child car safety seats available for family tours?",
    answer: "Yes, certified baby and toddler safety seats are available upon advance request for all our private passenger vans.",
  },
  {
    question: "How do airport pickups work at Colombo CMB Airport?",
    answer: "We track your flight in real time and greet you inside the arrival lobby holding a personalized nameboard, assist with bags, and provide direct expressway transfers.",
  },
  {
    question: "Do you take tourists to forced commission shopping shops?",
    answer: "Never. Ominiyet Tours operates on 100% transparent friendship and honest hospitality. We never force tourist-trap stops—your itinerary is entirely yours.",
  },
];
