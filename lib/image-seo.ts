/**
 * Ominiyet Tours Image SEO Alt Text Helper
 * Ensures every <Image /> component has descriptive, keyword-rich alt text
 * containing location, tour type, and brand context without keyword stuffing.
 */

export interface ImageAltOptions {
  location?: string;
  tourType?: string;
  subject?: string;
  vehicleName?: string;
  vehicleType?: string;
  isChauffeur?: boolean;
}

export function generateImageAlt({
  location,
  tourType,
  subject,
  vehicleName,
  vehicleType,
  isChauffeur = true,
}: ImageAltOptions): string {
  const parts: string[] = [];

  if (subject) {
    parts.push(subject);
  }

  if (location) {
    parts.push(`in ${location}, Sri Lanka`);
  } else {
    parts.push("Sri Lanka");
  }

  if (tourType) {
    parts.push(`during ${tourType}`);
  }

  if (vehicleName) {
    parts.push(`with ${vehicleName} ${vehicleType || "luxury vehicle"}`);
  }

  if (isChauffeur) {
    parts.push("by Ominiyet Tours private chauffeur service");
  }

  return parts.join(" ");
}

export function getTourImageAlt(tourTitle: string, destination?: string): string {
  const dest = destination ? `in ${destination}, Sri Lanka` : "in Sri Lanka";
  return `${tourTitle} guided private tour ${dest} with Ominiyet Tours English-speaking chauffeur`;
}

export function getVehicleImageAlt(vehicleName: string, category?: string): string {
  const cat = category ? `${category} ` : "";
  return `Ominiyet Tours modern air-conditioned ${cat}${vehicleName} for private chauffeur tours and airport transfers in Sri Lanka`;
}

export function getDestinationImageAlt(destinationName: string, highlight?: string): string {
  const feat = highlight ? `${highlight} at ` : "Scenic view of ";
  return `${feat}${destinationName}, Sri Lanka - private day tour and sightseeing with Ominiyet Tours`;
}

export function getBlogImageAlt(postTitle: string, primaryKeyword?: string): string {
  const kw = primaryKeyword ? ` - ${primaryKeyword}` : "";
  return `${postTitle}${kw} | Ominiyet Tours Sri Lanka travel guide`;
}

export const LANDMARK_ALT_PRESETS: Record<string, string> = {
  sigiriya: "Sigiriya ancient Lion Rock fortress summit view in Cultural Triangle Sri Lanka with private tour guide",
  nineArches: "Nine Arches Bridge in Ella Sri Lanka with the famous scenic blue hill country train crossing",
  yalaLeopard: "Wild Sri Lankan leopard spotted during dawn 4x4 open-jeep safari in Yala National Park",
  kandyToothTemple: "Temple of the Sacred Tooth Relic Dalada Maligawa overlooking Kandy Lake Sri Lanka",
  galleFort: "Historic 17th-century Dutch Galle Fort lighthouse and ocean ramparts in Southern Sri Lanka",
  mirissaWhale: "Majestic blue whale tail fluke diving off the coast of Mirissa Southern Sri Lanka",
  dambullaCaves: "Ancient painted Buddhist cave murals and golden statues at Dambulla Cave Temple UNESCO site",
  colomboAirport: "Colombo Bandaranaike International Airport (CMB) VIP private meet and greet chauffeur transfer",
  teaPlantation: "Lush green Ceylon tea estate and colonial tea factory in Nuwara Eliya Sri Lanka",
  udawalaweElephants: "Wild Asian elephant herd and calves at Udawalawe National Park safari Sri Lanka",
};
