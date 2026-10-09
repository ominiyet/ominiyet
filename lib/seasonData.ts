export interface MonthWeatherData {
  id: string;
  month: string;
  monthName: string;
  iconType: string;
  temp: string;
  rain: string;
  status: "best" | "good" | "average" | "east";
  badge?: string;
  climateGuide?: string;
}

export const DEFAULT_SEASONS: MonthWeatherData[] = [
  {
    id: "jan",
    month: "JAN",
    monthName: "January",
    iconType: "sun",
    temp: "28°C",
    rain: "Low rain",
    status: "best",
    badge: "BEST",
    climateGuide: "Peak beach & safari season! Calm turquoise waters on the South & West coasts (Mirissa, Galle, Bentota) and clear skies in the Cultural Triangle.",
  },
  {
    id: "feb",
    month: "FEB",
    monthName: "February",
    iconType: "sun",
    temp: "29°C",
    rain: "Low rain",
    status: "best",
    badge: "BEST",
    climateGuide: "Dry and sunny across the island. Superb whale watching in Mirissa and ideal hiking conditions in Ella and Adam's Peak.",
  },
  {
    id: "mar",
    month: "MAR",
    monthName: "March",
    iconType: "sun",
    temp: "30°C",
    rain: "Light rain",
    status: "good",
    badge: "GOOD",
    climateGuide: "Warm tropical sunshine with minimal rainfall. High leopard sighting probability in Yala and Wilpattu waterholes.",
  },
  {
    id: "apr",
    month: "APR",
    monthName: "April",
    iconType: "sun-cloud",
    temp: "31°C",
    rain: "Some rain",
    status: "average",
    climateGuide: "Warmest month of the year with New Year celebrations island-wide. Occasional refreshing late afternoon tropical showers.",
  },
  {
    id: "may",
    month: "MAY",
    monthName: "May",
    iconType: "cloud-rain",
    temp: "29°C",
    rain: "Wet season",
    status: "average",
    climateGuide: "Southwest monsoon begins. Perfect time to travel to the North and East coast (Trincomalee, Passikudah, Jaffna) where weather is dry and sunny.",
  },
  {
    id: "jun",
    month: "JUN",
    monthName: "June",
    iconType: "cloud-rain",
    temp: "28°C",
    rain: "Wet season",
    status: "average",
    climateGuide: "East Coast is in prime sunshine! World-class surfing in Arugam Bay and snorkeling with turtles in Pigeon Island National Park.",
  },
  {
    id: "jul",
    month: "JUL",
    monthName: "July",
    iconType: "sun-cloud",
    temp: "28°C",
    rain: "East coast dry",
    status: "east",
    badge: "EAST",
    climateGuide: "Fantastic time for the East Coast beaches. In the central plains, the Minneriya Elephant Gathering begins.",
  },
  {
    id: "aug",
    month: "AUG",
    monthName: "August",
    iconType: "sun-cloud",
    temp: "28°C",
    rain: "East coast dry",
    status: "east",
    badge: "EAST",
    climateGuide: "Spectacular Kandy Esala Perahera festival month. East coast beaches are pristine and calm, ideal for diving and family retreats.",
  },
  {
    id: "sep",
    month: "SEP",
    monthName: "September",
    iconType: "sun-cloud",
    temp: "28°C",
    rain: "Easing off",
    status: "good",
    badge: "GOOD",
    climateGuide: "Peak of the Elephant Gathering in Minneriya tank. Great shoulder season value with fewer crowds before high season.",
  },
  {
    id: "oct",
    month: "OCT",
    monthName: "October",
    iconType: "cloud-rain",
    temp: "28°C",
    rain: "Inter-monsoon",
    status: "average",
    climateGuide: "Inter-monsoonal showers across the island. Lush greenery, vibrant waterfalls, and luxury villa retreats at attractive rates.",
  },
  {
    id: "nov",
    month: "NOV",
    monthName: "November",
    iconType: "sun",
    temp: "28°C",
    rain: "South dry",
    status: "best",
    badge: "BEST",
    climateGuide: "South Coast high season kicks off! Migrating blue whales arrive off the coast of Mirissa, and seas turn flat and crystal clear.",
  },
  {
    id: "dec",
    month: "DEC",
    monthName: "December",
    iconType: "sun",
    temp: "27°C",
    rain: "Low rain",
    status: "best",
    badge: "BEST",
    climateGuide: "Peak winter holiday getaway. Glorious sunshine across southern beaches and festive celebrations at luxury coastal villas.",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveSeasons(): Promise<MonthWeatherData[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/seasons`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_SEASONS;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((s: any) => {
        let st: "best" | "good" | "average" | "east" = "average";
        const stLower = (s.status || "").toLowerCase();
        if (["best", "good", "average", "east"].includes(stLower)) {
          st = stLower as any;
        }

        return {
          id: s.id,
          month: s.monthCode,
          monthName: s.monthName,
          iconType: s.iconType,
          temp: s.temp,
          rain: s.rain,
          status: st,
          badge: s.badge || (st === "best" ? "BEST" : st === "east" ? "EAST" : st === "good" ? "GOOD" : undefined),
          climateGuide: s.climateGuide,
        };
      });
    }
    return DEFAULT_SEASONS;
  } catch {
    return DEFAULT_SEASONS;
  }
}
