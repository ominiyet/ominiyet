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

export const DEFAULT_SEASONS: MonthWeatherData[] = [];
