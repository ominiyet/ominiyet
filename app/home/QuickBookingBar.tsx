"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Compass,
  Palmtree,
  Plane,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Sparkles,
  Check,
  X,
  ArrowRight,
  ArrowRightLeft,
} from "lucide-react";

import {
  PackageItem,
  TourCategoryItem,
  DEFAULT_PACKAGES,
  fetchActivePackages,
  fetchTourCategories,
  fetchOneDayTours,
  formatCategoryBadge,
  parsePackageDuration,
  calculateAutoCheckOutDate,
  isOneDayCategory,
  isOneDayTour,
  sortPackagesAscending,
  sortCategoriesAscending,
} from "@/lib/packageData";
import TourRouteMapModal from "@/components/common/TourRouteMapModal";
import type { PlaceItem } from "@/app/api/places/route";

type TabType = "packages" | "activities" | "transfers";

const WHATSAPP_PHONE = "94706459413";


interface DestinationItem {
  id: string;
  name: string;
  desc: string;
  badge?: string;
}

const baseCuratedDestinations: DestinationItem[] = [
  { id: "all", name: "All Destinations", desc: "Explore entire Sri Lanka", badge: "Island-wide" },
  { id: "sigiriya", name: "Sigiriya & Cultural Triangle", desc: "Ancient rock fortress, Dambulla & ruins", badge: "Most Popular" },
  { id: "ella", name: "Ella & Highlands", desc: "Nine Arch Bridge, tea hills & hiking", badge: "Trending" },
  { id: "kandy", name: "Kandy — Hill Capital", desc: "Temple of the Tooth & royal botanical garden", badge: "UNESCO" },
  { id: "galle", name: "Galle & South Coast", desc: "Historic Dutch Fort, golden beaches & surf", badge: "Heritage" },
  { id: "nuwara-eliya", name: "Nuwara Eliya", desc: "Little England, tea estates & misty hills", badge: "Scenic" },
  { id: "mirissa", name: "Mirissa & Weligama", desc: "Whale watching, surfing & sunset beaches", badge: "Beaches" },
  { id: "yala", name: "Yala National Park", desc: "Leopard safaris, wild elephants & birds", badge: "Wildlife" },
  { id: "bentota", name: "Bentota & Beruwala", desc: "Golden sands, Madu River & water sports", badge: "Resort" },
  { id: "colombo-airport", name: "Bandaranaike Intl Airport (CMB)", desc: "Main gateway in Katunayake / Negombo", badge: "Airport" },
  { id: "colombo", name: "Colombo City Hub", desc: "Cosmopolitan capital, fine dining & shopping", badge: "Capital" },
  { id: "negombo", name: "Negombo Coastal Beach", desc: "Lagoon boat rides, seafood & beach stays", badge: "Coast" },
  { id: "trincomalee", name: "Trincomalee & Nilaveli", desc: "Pigeon Island marine park & whale season", badge: "East Coast" },
  { id: "arugam-bay", name: "Arugam Bay", desc: "World-class surfing & bohemian cafes", badge: "Surfing" },
  { id: "dambulla", name: "Dambulla Golden Cave Temple", desc: "UNESCO cave monastery and herbal garden", badge: "Cultural" },
  { id: "anuradhapura", name: "Anuradhapura Sacred City", desc: "Ancient stupas, Ruwanwelisaya & bo tree", badge: "Sacred" },
  { id: "polonnaruwa", name: "Polonnaruwa Ancient Kingdom", desc: "Medieval capital ruins & Gal Vihara", badge: "Ruins" },
  { id: "wilpattu", name: "Wilpattu National Park", desc: "Natural lakes, leopards & wildlife", badge: "Safari" },
  { id: "udawalawe", name: "Udawalawe National Park", desc: "Wild elephant herds & elephant transit home", badge: "Elephants" },
  { id: "jaffna", name: "Jaffna & Northern Peninsula", desc: "Nallur Kandaswamy Kovil & Jaffna Fort", badge: "North" },
  { id: "kitulgala", name: "Kitulgala Adventure Hub", desc: "White water rafting & rainforest canyoning", badge: "Adventure" },
];

const activityOptions = [
  { id: "yala-safari", name: "Wildlife Safari (Yala / Wilpattu)", desc: "4x4 private jeep safari tracking leopards & elephants", badge: "Wildlife" },
  { id: "whale-watching", name: "Blue Whale & Dolphin Watching (Mirissa)", desc: "Early morning cruise into the Indian Ocean", badge: "Marine" },
  { id: "sigiriya-climb", name: "Sigiriya Lion Rock & Pidurangala Climb", desc: "Ancient rock fortress and panoramic sunrise hike", badge: "Heritage" },
  { id: "scenic-train", name: "Kandy to Ella Scenic Blue Train", desc: "Iconic mountain railway through misty tea hills", badge: "Scenic" },
  { id: "surfing", name: "Surfing Lessons & Board Rental (Weligama)", desc: "Beginner and advanced wave riding with coaches", badge: "Water Sports" },
  { id: "madu-river", name: "Madu River Mangrove Boat Safari", desc: "Mangrove river tunnels, cinnamon peelers & fish spa", badge: "Eco Tour" },
  { id: "tea-factory", name: "Ceylon Tea Factory Tour & Tasting", desc: "Handpicked artisanal tea processing in Nuwara Eliya", badge: "Culinary" },
  { id: "galle-walk", name: "Galle Dutch Fort Guided Historical Walk", desc: "400-year-old UNESCO ramparts, lighthouse & cafes", badge: "Culture" },
  { id: "white-water", name: "White Water Rafting & Canyoning (Kitulgala)", desc: "Grade 3-4 rapids through lush jungle gorges", badge: "Adventure" },
  { id: "scuba-diving", name: "Scuba Diving & Coral Snorkeling (Hikkaduwa)", desc: "Shipwrecks, sea turtles & tropical fish", badge: "Ocean" },
  { id: "cooking-class", name: "Traditional Village Cooking Class", desc: "Cook authentic clay-pot curries with local chefs", badge: "Gastronomy" },
  { id: "ayurvedic-spa", name: "Ayurvedic Wellness & Herbal Body Massage", desc: "Full-body rejuvenation and herbal steam therapy", badge: "Wellness" },
  { id: "sinharaja-trek", name: "Sinharaja Rainforest Guided Nature Trek", desc: "UNESCO biodiversity hotspot and endemic birding", badge: "Nature" },
  { id: "hot-air-balloon", name: "Hot Air Balloon Sunrise Flight (Kandalama)", desc: "Float over ancient reservoirs and misty forests", badge: "Exclusive" },
  { id: "nine-arch-hike", name: "Nine Arch Bridge & Little Adam's Peak Hike", desc: "Spectacular bridge photos and mountain ridge trails", badge: "Hiking" },
];

export default function QuickBookingBar() {
  const [activeTab, setActiveTab] = useState<TabType>("packages");
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkTabScroll = () => {
    if (tabsContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.current;
      setCanScrollLeft(scrollLeft > 4);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
    }
  };

  useEffect(() => {
    const el = tabsContainerRef.current;
    if (el) {
      checkTabScroll();
      el.addEventListener("scroll", checkTabScroll, { passive: true });
      window.addEventListener("resize", checkTabScroll);
      return () => {
        el.removeEventListener("scroll", checkTabScroll);
        window.removeEventListener("resize", checkTabScroll);
      };
    }
  }, []);

  const scrollTabs = (direction: "left" | "right") => {
    if (tabsContainerRef.current) {
      const scrollAmount = 180;
      tabsContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkTabScroll, 350);
    }
  };

  // Sri Lanka tourist destinations fetched from free open API
  const [allDestinations, setAllDestinations] = useState<DestinationItem[]>(baseCuratedDestinations);

  useEffect(() => {
    async function loadTouristDestinations() {
      try {
        const res = await fetch("/api/destinations");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data) && json.data.length > 0) {
            setAllDestinations(json.data);
            return;
          }
        }
      } catch (err) {
        console.warn("Could not load destinations from /api/destinations, using curated fallback.", err);
      }
    }
    loadTouristDestinations();
  }, []);

  // ── Tab 1: Tour packages state ──
  const [tourPackages, setTourPackages] = useState<PackageItem[]>(DEFAULT_PACKAGES);
  const [tourCategories, setTourCategories] = useState<TourCategoryItem[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(() => {
    return DEFAULT_PACKAGES.find((p) => !isOneDayTour(p)) || DEFAULT_PACKAGES[0] || null;
  });
  const [selectedPkgCategoryFilter, setSelectedPkgCategoryFilter] = useState<string>("all");

  const [destination, setDestination] = useState<string>(() => {
    const initial = DEFAULT_PACKAGES.find((p) => !isOneDayTour(p)) || DEFAULT_PACKAGES[0] || null;
    return initial?.title || "The Golden Triangle of Ceylon";
  });
  const [isDestOpen, setIsDestOpen] = useState(false);
  const [destSearch, setDestSearch] = useState("");

  // Interactive Route Map Modal state
  const [selectedMapPackage, setSelectedMapPackage] = useState<PackageItem | null>(null);

  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [isDateRangeOpen, setIsDateRangeOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());

  const [packagePickup, setPackagePickup] = useState("Bandaranaike Intl Airport (CMB)");
  const [packagePickupSearch, setPackagePickupSearch] = useState("");
  const [isPackagePickupOpen, setIsPackagePickupOpen] = useState(false);
  const [packagePickupPlaces, setPackagePickupPlaces] = useState<PlaceItem[]>([]);
  const [isPackagePickupLoading, setIsPackagePickupLoading] = useState(false);
  const packagePickupRef = useRef<HTMLDivElement>(null);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);

  useEffect(() => {
    async function loadTourData() {
      try {
        const [cats, pkgs] = await Promise.all([
          fetchTourCategories(),
          fetchActivePackages(),
        ]);
        if (cats && cats.length > 0) {
          const nonOneDayCats = cats.filter((c) => !isOneDayCategory(c));
          setTourCategories(sortCategoriesAscending(nonOneDayCats));
        }
        if (pkgs && pkgs.length > 0) {
          const nonOneDayPkgs = pkgs.filter((p) => !isOneDayTour(p));
          const sorted = sortPackagesAscending(nonOneDayPkgs);
          setTourPackages(sorted);
          setSelectedPackage((prev) => (prev && !isOneDayTour(prev) ? prev : sorted[0]));
          setDestination((prev) => (prev && prev !== "All Destinations" ? prev : sorted[0]?.title || ""));
        }
      } catch (err) {
        console.warn("Could not load tour packages or categories:", err);
      }
    }
    loadTourData();
  }, []);

  const handleSelectPackage = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    setDestination(pkg.title);
    setIsDestOpen(false);

    // If check-in date is already selected, auto-calculate and update check-out date based on package duration!
    if (checkInDate) {
      const autoEnd = calculateAutoCheckOutDate(checkInDate, pkg);
      setCheckOutDate(autoEnd);
    }
  };

  const handleSelectCalendarDate = (d: string) => {
    if (!checkInDate) {
      // Step 1: select check-in date AND auto-select check-out date based on the selected package duration!
      setCheckInDate(d);
      const targetPkg = selectedPackage || tourPackages[0] || null;
      const autoEnd = calculateAutoCheckOutDate(d, targetPkg);
      setCheckOutDate(autoEnd);
      setHoverDate(null);
    } else if (checkInDate && !checkOutDate) {
      if (d < checkInDate) {
        setCheckInDate(d);
        const targetPkg = selectedPackage || tourPackages[0] || null;
        setCheckOutDate(calculateAutoCheckOutDate(d, targetPkg));
      } else {
        setCheckOutDate(d);
        setIsDateRangeOpen(false);
      }
    } else {
      // Both already set
      if (d > checkInDate) {
        // User is manually adjusting check-out date
        setCheckOutDate(d);
        setIsDateRangeOpen(false);
      } else {
        // User clicks a new check-in date
        setCheckInDate(d);
        const targetPkg = selectedPackage || tourPackages[0] || null;
        setCheckOutDate(calculateAutoCheckOutDate(d, targetPkg));
        setHoverDate(null);
      }
    }
  };

  // ── Tab 2: One day tours state ──
  const [oneDayTours, setOneDayTours] = useState<PackageItem[]>([]);
  const [selectedOneDayTour, setSelectedOneDayTour] = useState<PackageItem | null>(null);
  const [oneDayDestination, setOneDayDestination] = useState<string>("");
  const [isOneDayDestOpen, setIsOneDayDestOpen] = useState(false);
  const [isOneDayLoading, setIsOneDayLoading] = useState(true);
  const [oneDayDestSearch, setOneDayDestSearch] = useState("");
  const oneDayDestRef = useRef<HTMLDivElement>(null);

  const [oneDayDate, setOneDayDate] = useState("");
  const [isOneDayDateOpen, setIsOneDayDateOpen] = useState(false);
  const [oneDayCalendarMonth, setOneDayCalendarMonth] = useState(() => new Date());
  const oneDayDateRef = useRef<HTMLDivElement>(null);

  const [oneDayPickup, setOneDayPickup] = useState("Bandaranaike Intl Airport (CMB)");
  const [oneDayPickupSearch, setOneDayPickupSearch] = useState("");
  const [isOneDayPickupOpen, setIsOneDayPickupOpen] = useState(false);
  const [oneDayPickupPlaces, setOneDayPickupPlaces] = useState<PlaceItem[]>([]);
  const [isOneDayPickupLoading, setIsOneDayPickupLoading] = useState(false);
  const oneDayPickupRef = useRef<HTMLDivElement>(null);

  const [oneDayDropoff, setOneDayDropoff] = useState("Bandaranaike Intl Airport (CMB)");
  const [oneDayDropoffSearch, setOneDayDropoffSearch] = useState("");
  const [isOneDayDropoffOpen, setIsOneDayDropoffOpen] = useState(false);
  const [oneDayDropoffPlaces, setOneDayDropoffPlaces] = useState<PlaceItem[]>([]);
  const [isOneDayDropoffLoading, setIsOneDayDropoffLoading] = useState(false);
  const oneDayDropoffRef = useRef<HTMLDivElement>(null);

  const [oneDayAdults, setOneDayAdults] = useState(2);
  const [oneDayChildren, setOneDayChildren] = useState(0);
  const [isOneDayGuestsOpen, setIsOneDayGuestsOpen] = useState(false);
  const oneDayGuestsRef = useRef<HTMLDivElement>(null);

  // When pick-up location is selected, auto-set drop-off to the same location (user can edit drop-off anytime)
  const handleSelectOneDayPickup = (loc: string) => {
    setOneDayPickup(loc);
    setOneDayDropoff(loc);
    setIsOneDayPickupOpen(false);
  };

  // Load 1-day tours strictly from real database (under category "1 Day" / "1 day tours")
  useEffect(() => {
    let isMounted = true;
    async function loadOneDayData() {
      try {
        setIsOneDayLoading(true);
        const dayTours = await fetchOneDayTours();
        if (isMounted) {
          if (dayTours && dayTours.length > 0) {
            setOneDayTours(dayTours);
            setSelectedOneDayTour((prev) => prev || dayTours[0]);
            setOneDayDestination((prev) => prev || dayTours[0]?.title || "");
          } else {
            setOneDayTours([]);
            setSelectedOneDayTour(null);
            setOneDayDestination("");
          }
        }
      } catch (err) {
        console.warn("Could not load 1-day tours from database:", err);
        if (isMounted) {
          setOneDayTours([]);
          setSelectedOneDayTour(null);
          setOneDayDestination("");
        }
      } finally {
        if (isMounted) setIsOneDayLoading(false);
      }
    }
    loadOneDayData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Free API search for 1-Day Tour Pick-up location in Sri Lanka
  useEffect(() => {
    let active = true;
    const delay = oneDayPickupSearch ? 250 : 0;
    const timer = setTimeout(async () => {
      try {
        setIsOneDayPickupLoading(true);
        const res = await fetch(`/api/places?q=${encodeURIComponent(oneDayPickupSearch)}`);
        if (res.ok) {
          const json = await res.json();
          if (active && json.success && Array.isArray(json.data)) {
            setOneDayPickupPlaces(json.data);
          }
        }
      } catch (err) {
        console.warn("Could not fetch 1-day pickup places from /api/places", err);
      } finally {
        if (active) setIsOneDayPickupLoading(false);
      }
    }, delay);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [oneDayPickupSearch, isOneDayPickupOpen]);

  // Free API search for 1-Day Tour Drop-off location in Sri Lanka
  useEffect(() => {
    let active = true;
    const delay = oneDayDropoffSearch ? 250 : 0;
    const timer = setTimeout(async () => {
      try {
        setIsOneDayDropoffLoading(true);
        const res = await fetch(`/api/places?q=${encodeURIComponent(oneDayDropoffSearch)}`);
        if (res.ok) {
          const json = await res.json();
          if (active && json.success && Array.isArray(json.data)) {
            setOneDayDropoffPlaces(json.data);
          }
        }
      } catch (err) {
        console.warn("Could not fetch 1-day dropoff places from /api/places", err);
      } finally {
        if (active) setIsOneDayDropoffLoading(false);
      }
    }, delay);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [oneDayDropoffSearch, isOneDayDropoffOpen]);

  // ── Tab 3: Airport transfer state (2 Autofill Location Inputs via Free Places API) ──
  const [transferPickup, setTransferPickup] = useState("Bandaranaike Intl Airport (CMB)");
  const [transferPickupSearch, setTransferPickupSearch] = useState("");
  const [isTransferPickupOpen, setIsTransferPickupOpen] = useState(false);
  const [transferPickupPlaces, setTransferPickupPlaces] = useState<PlaceItem[]>([]);
  const [isTransferPickupLoading, setIsTransferPickupLoading] = useState(false);
  const transferPickupRef = useRef<HTMLDivElement>(null);

  const [transferDropoff, setTransferDropoff] = useState("Bentota & Aluthgama Hub");
  const [transferDropoffSearch, setTransferDropoffSearch] = useState("");
  const [isTransferDropoffOpen, setIsTransferDropoffOpen] = useState(false);
  const [transferDropoffPlaces, setTransferDropoffPlaces] = useState<PlaceItem[]>([]);
  const [isTransferDropoffLoading, setIsTransferDropoffLoading] = useState(false);
  const transferDropoffRef = useRef<HTMLDivElement>(null);

  const [flightDate, setFlightDate] = useState("");
  const [isFlightDateOpen, setIsFlightDateOpen] = useState(false);
  const [flightCalendarMonth, setFlightCalendarMonth] = useState(() => new Date());
  const [passengers, setPassengers] = useState(2);

  const handleSwapTransferLocations = () => {
    const tempPickup = transferPickup;
    const tempDropoff = transferDropoff;
    setTransferPickup(tempDropoff);
    setTransferDropoff(tempPickup);
  };

  // Free API search for Tour Package Pick-up location in Sri Lanka
  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        setIsPackagePickupLoading(true);
        const res = await fetch(`/api/places?q=${encodeURIComponent(packagePickupSearch)}`);
        if (res.ok) {
          const json = await res.json();
          if (active && json.success && Array.isArray(json.data)) {
            setPackagePickupPlaces(json.data);
          }
        }
      } catch (err) {
        console.warn("Could not fetch package pickup places from /api/places", err);
      } finally {
        if (active) setIsPackagePickupLoading(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [packagePickupSearch, isPackagePickupOpen]);

  // Free API search for Transfer Pick-up location anywhere in Sri Lanka
  useEffect(() => {
    let active = true;
    const delay = transferPickupSearch ? 250 : 0;
    const timer = setTimeout(async () => {
      try {
        setIsTransferPickupLoading(true);
        const res = await fetch(`/api/places?q=${encodeURIComponent(transferPickupSearch)}`);
        if (res.ok) {
          const json = await res.json();
          if (active && json.success && Array.isArray(json.data)) {
            setTransferPickupPlaces(json.data);
          }
        }
      } catch (err) {
        console.warn("Could not fetch transfer pickup places from /api/places", err);
      } finally {
        if (active) setIsTransferPickupLoading(false);
      }
    }, delay);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [transferPickupSearch, isTransferPickupOpen]);

  // Free API search for Transfer Drop-off location anywhere in Sri Lanka
  useEffect(() => {
    let active = true;
    const delay = transferDropoffSearch ? 250 : 0;
    const timer = setTimeout(async () => {
      try {
        setIsTransferDropoffLoading(true);
        const res = await fetch(`/api/places?q=${encodeURIComponent(transferDropoffSearch)}`);
        if (res.ok) {
          const json = await res.json();
          if (active && json.success && Array.isArray(json.data)) {
            setTransferDropoffPlaces(json.data);
          }
        }
      } catch (err) {
        console.warn("Could not fetch transfer dropoff places from /api/places", err);
      } finally {
        if (active) setIsTransferDropoffLoading(false);
      }
    }, delay);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [transferDropoffSearch, isTransferDropoffOpen]);

  // Refs for click outside
  const destRef = useRef<HTMLDivElement>(null);
  const dateRangeRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);

  const transferDateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (packagePickupRef.current && !packagePickupRef.current.contains(target)) setIsPackagePickupOpen(false);
      if (destRef.current && !destRef.current.contains(target)) setIsDestOpen(false);
      if (dateRangeRef.current && !dateRangeRef.current.contains(target)) setIsDateRangeOpen(false);
      if (guestsRef.current && !guestsRef.current.contains(target)) setIsGuestsOpen(false);

      if (oneDayDestRef.current && !oneDayDestRef.current.contains(target)) setIsOneDayDestOpen(false);
      if (oneDayDateRef.current && !oneDayDateRef.current.contains(target)) setIsOneDayDateOpen(false);
      if (oneDayPickupRef.current && !oneDayPickupRef.current.contains(target)) setIsOneDayPickupOpen(false);
      if (oneDayDropoffRef.current && !oneDayDropoffRef.current.contains(target)) setIsOneDayDropoffOpen(false);
      if (oneDayGuestsRef.current && !oneDayGuestsRef.current.contains(target)) setIsOneDayGuestsOpen(false);

      if (transferPickupRef.current && !transferPickupRef.current.contains(target)) setIsTransferPickupOpen(false);
      if (transferDropoffRef.current && !transferDropoffRef.current.contains(target)) setIsTransferDropoffOpen(false);
      if (transferDateRef.current && !transferDateRef.current.contains(target)) setIsFlightDateOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered tour packages list (Search + Category Filter), sorted ascending by duration
  const filteredTourPackages = sortPackagesAscending(
    tourPackages.filter((pkg) => {
      if (isOneDayTour(pkg)) return false;
      const badge = formatCategoryBadge(pkg.category, pkg.categoryLabel, pkg.days);

      // Category filter matching
      if (selectedPkgCategoryFilter !== "all") {
        const targetCat = tourCategories.find((c) => c.slug === selectedPkgCategoryFilter);
        const targetBadge = targetCat ? formatCategoryBadge(targetCat.slug, targetCat.name) : selectedPkgCategoryFilter;
        const matchesCategory =
          badge.toLowerCase() === targetBadge.toLowerCase() ||
          (pkg.category && pkg.category.toLowerCase() === selectedPkgCategoryFilter.toLowerCase());
        if (!matchesCategory) return false;
      }

      if (!destSearch.trim()) return true;
      const q = destSearch.toLowerCase();
      return (
        pkg.title.toLowerCase().includes(q) ||
        (pkg.days && pkg.days.toLowerCase().includes(q)) ||
        (pkg.route && pkg.route.toLowerCase().includes(q)) ||
        (pkg.overview && pkg.overview.toLowerCase().includes(q)) ||
        badge.toLowerCase().includes(q)
      );
    })
  );

  const availableTourCategories = sortCategoriesAscending(
    tourCategories.filter((c) => c.slug !== "all" && !isOneDayCategory(c))
  );

  // Active tour package resolution for Interactive Route Map
  const currentPackage =
    selectedPackage ||
    tourPackages.find((p) => p.title.toLowerCase() === destination.toLowerCase()) ||
    DEFAULT_PACKAGES.find((p) => p.title.toLowerCase() === destination.toLowerCase()) ||
    null;

  const currentOneDayPackage =
    selectedOneDayTour ||
    oneDayTours.find((p) => p.title.toLowerCase() === oneDayDestination.toLowerCase()) ||
    null;

  // Filtered destination lists
  const filteredDestinations = allDestinations.filter(
    (d) =>
      d.name.toLowerCase().includes(destSearch.toLowerCase()) ||
      d.desc.toLowerCase().includes(destSearch.toLowerCase())
  );

  // Filtered 1-day tours list (Search filter only, no other categories)
  const filteredOneDayTours = oneDayTours.filter((pkg) => {
    if (!oneDayDestSearch.trim()) return true;
    const q = oneDayDestSearch.toLowerCase();
    return (
      pkg.title.toLowerCase().includes(q) ||
      (pkg.route && pkg.route.toLowerCase().includes(q)) ||
      (pkg.overview && pkg.overview.toLowerCase().includes(q)) ||
      (pkg.description && pkg.description.toLowerCase().includes(q))
    );
  });

  // ── Date utilities ──
  const formatDateKey = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const calculateDays = (start: string, end: string) => {
    if (!start || !end) return 0;
    const [y1, m1, d1] = start.split("-").map(Number);
    const [y2, m2, d2] = end.split("-").map(Number);
    const diff = (new Date(y2, m2 - 1, d2).getTime() - new Date(y1, m1 - 1, d1).getTime()) / (1000 * 60 * 60 * 24);
    return Math.max(0, Math.round(diff));
  };

  // WhatsApp Sender
  const sendWhatsAppInquiry = (text: string) => {
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  // ── Submit Handlers for WhatsApp Dispatch ──
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === "packages") {
      const nights = calculateDays(checkInDate, checkOutDate);
      const pkgBadge = selectedPackage
        ? formatCategoryBadge(selectedPackage.category, selectedPackage.categoryLabel, selectedPackage.days)
        : "";
      const datesText = checkInDate && checkOutDate
        ? `${formatDisplayDate(checkInDate)} to ${formatDisplayDate(checkOutDate)} (${nights} Nights)`
        : checkInDate
        ? `From ${formatDisplayDate(checkInDate)}`
        : "Flexible travel dates";

      const message = `*Tour Package Inquiry — Ominiyet Tours*\n\n` +
        `📍 *Destination / Tour Package:* ${destination}${pkgBadge ? ` [${pkgBadge}]` : ""}\n` +
        `📅 *Dates:* ${datesText}\n` +
        `🚗 *Pick-up Location:* ${packagePickup || "Anywhere in Sri Lanka"}\n` +
        `👥 *Travellers:* ${adults} ${adults === 1 ? "Adult" : "Adults"}${children > 0 ? `, ${children} Children` : ""}\n\n` +
        `Hello Ominiyet Tours Team! Please provide curated package itinerary options, private chauffeur details, and pricing. Thank you!`;

      sendWhatsAppInquiry(message);
    } else if (activeTab === "activities") {
      const dateText = oneDayDate ? formatDisplayDate(oneDayDate) : "Flexible date";
      const selectedTourTitle = selectedOneDayTour?.title || oneDayDestination || "Sri Lanka 1 Day Tour";

      const message = `*One Day Tour Inquiry — Ominiyet Tours*\n\n` +
        `📍 *1 Day Tour / Destination:* ${selectedTourTitle} [1 Day]\n` +
        `📅 *Check-in Date:* ${dateText}\n` +
        `🚗 *Pick-up Location:* ${oneDayPickup || "Anywhere in Sri Lanka"}\n` +
        `📍 *Drop-off Location:* ${oneDayDropoff || "Same as Pick-up / Anywhere in Sri Lanka"}\n` +
        `👥 *Travellers:* ${oneDayAdults} ${oneDayAdults === 1 ? "Adult" : "Adults"}${oneDayChildren > 0 ? `, ${oneDayChildren} Children` : ""}\n\n` +
        `Hello Ominiyet Tours Team! I would like to book/inquire about this 1 day tour. Please provide private chauffeur vehicle details, itinerary, and pricing. Thank you!`;

      sendWhatsAppInquiry(message);
    } else if (activeTab === "transfers") {
      const dateText = flightDate ? formatDisplayDate(flightDate) : "Flexible date";

      const message = `*Airport Transfer Inquiry — Ominiyet Tours*\n\n` +
        `🚗 *Pick-up Location:* ${transferPickup || "Bandaranaike Intl Airport (CMB)"}\n` +
        `📍 *Drop-off Location:* ${transferDropoff || "Bentota & Aluthgama Hub"}\n` +
        `📅 *Transfer Date:* ${dateText}\n` +
        `👥 *Passengers:* ${passengers} ${passengers === 1 ? "Person" : "Persons"}\n\n` +
        `Hello Ominiyet Tours Team! Please confirm private transfer rates, vehicle assignment, and schedule. Thank you!`;

      sendWhatsAppInquiry(message);
    }
  };

  // ── Render 2-Month Date Range Calendar ──
  const renderRangeCalendar = (
    baseDate: Date,
    start: string,
    end: string,
    hover: string | null,
    onSelectDay: (d: string) => void,
    onHoverDay: (d: string | null) => void
  ) => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const monthName = baseDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = formatDateKey(new Date());

    const days = [];
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(<div key={`pad-${i}`} className="h-9 w-9" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month, day);
      const dateStr = formatDateKey(dayDate);
      const isPast = dateStr < todayStr;
      const isStart = dateStr === start;
      const isEnd = dateStr === end;

      const effectiveEnd = end || (start && hover && hover > start ? hover : null);
      const isInRange = Boolean(start && effectiveEnd && dateStr > start && dateStr < effectiveEnd);

      days.push(
        <button
          key={dateStr}
          type="button"
          disabled={isPast}
          onClick={() => onSelectDay(dateStr)}
          onMouseEnter={() => {
            if (start && !end) onHoverDay(dateStr);
          }}
          className={`
            relative h-9 w-9 text-xs font-semibold flex items-center justify-center transition-all
            ${isPast ? "text-gray-300 opacity-40 cursor-not-allowed" : "cursor-pointer"}
            ${isStart ? "bg-[#FF6500] text-white rounded-l-full font-bold shadow-sm z-10" : ""}
            ${isEnd ? "bg-[#FF6500] text-white rounded-r-full font-bold shadow-sm z-10" : ""}
            ${isStart && !end ? "rounded-full" : ""}
            ${isInRange ? "bg-orange-100/70 text-[#FF6500] font-semibold" : ""}
            ${!isStart && !isEnd && !isInRange && !isPast ? "hover:bg-orange-50 text-gray-800 rounded-full" : ""}
          `}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-gray-900 text-center tracking-wide">{monthName}</h4>
        <div className="grid grid-cols-7 gap-1 text-center">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="h-7 w-9 flex items-center justify-center text-[10px] font-bold text-gray-400 uppercase">
              {d}
            </span>
          ))}
          {days}
        </div>
      </div>
    );
  };

  // ── Render Single Month Calendar (For Activities & Transfers) ──
  const renderSingleCalendar = (
    baseDate: Date,
    selectedDate: string,
    onSelectDay: (d: string) => void
  ) => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const monthName = baseDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = formatDateKey(new Date());

    const days = [];
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(<div key={`pad-${i}`} className="h-9 w-9" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month, day);
      const dateStr = formatDateKey(dayDate);
      const isPast = dateStr < todayStr;
      const isSelected = dateStr === selectedDate;

      days.push(
        <button
          key={dateStr}
          type="button"
          disabled={isPast}
          onClick={() => onSelectDay(dateStr)}
          className={`
            relative h-9 w-9 text-xs font-semibold flex items-center justify-center transition-all rounded-full
            ${isPast ? "text-gray-300 opacity-40 cursor-not-allowed" : "cursor-pointer"}
            ${isSelected ? "bg-[#FF6500] text-white font-bold shadow-md z-10" : ""}
            ${!isSelected && !isPast ? "hover:bg-orange-50 text-gray-800" : ""}
          `}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-gray-900 text-center tracking-wide">{monthName}</h4>
        <div className="grid grid-cols-7 gap-1 text-center">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="h-7 w-9 flex items-center justify-center text-[10px] font-bold text-gray-400 uppercase">
              {d}
            </span>
          ))}
          {days}
        </div>
      </div>
    );
  };

  // Date range labels
  const packageNights = calculateDays(checkInDate, checkOutDate);
  const packageDateLabel = checkInDate && checkOutDate
    ? `${formatDisplayDate(checkInDate)} — ${formatDisplayDate(checkOutDate)}`
    : checkInDate
    ? `${formatDisplayDate(checkInDate)} — Check-out`
    : "Check-in — Check-out";

  return (
    <section className="relative w-full z-30 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-18 lg:-mt-22 pb-8 sm:pb-12 font-sans">
      <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.22)] border border-gray-100 p-2 sm:p-3">
          {/* Tab Selector Buttons with Mobile Scroll Arrows */}
          <div className="relative flex items-center border-b border-gray-100 pb-2 sm:pb-2.5">
            {/* Left Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll tabs left"
              className={`md:hidden flex items-center justify-center w-7 h-7 shrink-0 rounded-full bg-gray-100 hover:bg-[#FF6500] hover:text-white text-gray-700 transition-all mr-1 cursor-pointer disabled:opacity-20 disabled:pointer-events-none active:scale-95`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrollable Tabs Container */}
            <div
              ref={tabsContainerRef}
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide scroll-smooth flex-1 py-0.5"
            >
              <button
                type="button"
                onClick={(e) => {
                  setActiveTab("packages");
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === "packages"
                    ? "bg-[#1A1A2E] text-white shadow-md rounded-full"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                <Compass className={`w-4 h-4 ${activeTab === "packages" ? "text-[#FF6500]" : "text-gray-400"}`} />
                <span>Tour Packages</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  setActiveTab("activities");
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === "activities"
                    ? "bg-[#1A1A2E] text-white shadow-md rounded-full"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                <Compass className={`w-4 h-4 ${activeTab === "activities" ? "text-[#FF6500]" : "text-gray-400"}`} />
                <span>One day tours</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  setActiveTab("transfers");
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === "transfers"
                    ? "bg-[#1A1A2E] text-white shadow-md rounded-full"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                <Plane className={`w-4 h-4 ${activeTab === "transfers" ? "text-[#FF6500]" : "text-gray-400"}`} />
                <span>Airport Transfers</span>
              </button>
            </div>

            {/* Right Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs("right")}
              disabled={!canScrollRight}
              aria-label="Scroll tabs right"
              className={`md:hidden flex items-center justify-center w-7 h-7 shrink-0 rounded-full bg-gray-100 hover:bg-[#FF6500] hover:text-white text-gray-700 transition-all ml-1 cursor-pointer disabled:opacity-20 disabled:pointer-events-none active:scale-95`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Form container */}
          <form onSubmit={handleInquirySubmit} className="pt-2 sm:pt-3">
            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {/* 1. TOUR PACKAGES FORM */}
            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {activeTab === "packages" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  {/* Field 1: Destination / Tour Package Selection */}
                  <div
                    ref={destRef}
                    className="relative flex-[1.3] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsDestOpen(!isDestOpen)}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        if (currentPackage) {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedMapPackage(currentPackage);
                        }
                      }}
                      className={`w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-all ${
                        currentPackage ? "hover:bg-teal-50 hover:text-[#1A7A6E] cursor-pointer" : ""
                      }`}
                      title={currentPackage ? "Click to view route on interactive map" : undefined}
                    >
                      <Compass className="w-5 h-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1.5 mb-0.5">
                        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Destination
                        </span>
                        {currentPackage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setSelectedMapPackage(currentPackage);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#1A7A6E] bg-teal-50 hover:bg-[#1A7A6E] hover:text-white border border-teal-200/80 transition-all cursor-pointer shadow-2xs group/map active:scale-95"
                            title="View tour route on interactive map"
                          >
                            <MapPin className="w-2.5 h-2.5 text-[#1A7A6E] group-hover/map:text-white transition-colors" />
                            <span className="underline decoration-teal-300 decoration-1 underline-offset-2 group-hover/map:no-underline font-semibold">
                              View on map
                            </span>
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {destination || "Select Tour Package"}
                        </p>
                        {currentPackage && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500] font-bold text-[10px] tracking-wide">
                            {formatCategoryBadge(currentPackage.category, currentPackage.categoryLabel, currentPackage.days)}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isDestOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Searchable & Filterable Tour Packages Dropdown Popover */}
                    {isDestOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-[500px] bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3.5 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Search Input */}
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Search tour packages, routes, duration..."
                            value={destSearch}
                            onChange={(e) => setDestSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {destSearch && (
                            <button
                              type="button"
                              onClick={() => setDestSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Category Filter Pills (matching user's categories) */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2 border-b border-gray-100 no-scrollbar scrollbar-none">
                          <button
                            type="button"
                            onClick={() => setSelectedPkgCategoryFilter("all")}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                              selectedPkgCategoryFilter === "all"
                                ? "bg-[#FF6500] text-white shadow-xs"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            All Tours ({tourPackages.filter((p) => !isOneDayTour(p)).length})
                          </button>
                          {availableTourCategories.map((cat) => {
                            const catBadge = formatCategoryBadge(cat.slug, cat.name);
                            const count = tourPackages.filter((p) => {
                              const b = formatCategoryBadge(p.category, p.categoryLabel, p.days);
                              return (
                                b.toLowerCase() === catBadge.toLowerCase() ||
                                (p.category && p.category.toLowerCase() === cat.slug.toLowerCase())
                              );
                            }).length;
                            return (
                              <button
                                key={cat.id || cat.slug}
                                type="button"
                                onClick={() => setSelectedPkgCategoryFilter(cat.slug)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                                  selectedPkgCategoryFilter === cat.slug
                                    ? "bg-[#FF6500] text-white shadow-xs"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                              >
                                <span>{catBadge}</span>
                                {count > 0 && <span className="text-[10px] opacity-75">({count})</span>}
                              </button>
                            );
                          })}
                        </div>

                        {/* Tour Packages List with prominent category autofill labels */}
                        <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                          {filteredTourPackages.length === 0 ? (
                            <p className="text-center py-5 text-xs text-gray-400">
                              No tour packages found matching &quot;{destSearch}&quot;.
                            </p>
                          ) : (
                            filteredTourPackages.map((pkg, idx) => {
                              const badge = formatCategoryBadge(pkg.category, pkg.categoryLabel, pkg.days);
                              const isSelected = destination === pkg.title;
                              return (
                                <button
                                  key={`${pkg.id || idx}-${pkg.title}`}
                                  type="button"
                                  onClick={() => handleSelectPackage(pkg)}
                                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                    isSelected
                                      ? "bg-orange-50 text-[#FF6500] font-semibold ring-1 ring-[#FF6500]/30"
                                      : "hover:bg-gray-50 text-gray-800"
                                  }`}
                                >
                                  <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                    <Compass className={`w-4 h-4 mt-0.5 shrink-0 ${isSelected ? "text-[#FF6500]" : "text-gray-400"}`} />
                                    <div className="min-w-0">
                                      <span className="font-semibold block truncate text-xs text-gray-900">{pkg.title}</span>
                                      <span className="text-[11px] text-gray-500 font-normal truncate block mt-0.5">
                                        {pkg.days ? `${pkg.days} • ` : ""}{pkg.route || pkg.overview || "Private Chauffeured Journey"}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="shrink-0 flex items-center gap-1.5 ml-2">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setSelectedMapPackage(pkg);
                                      }}
                                      className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-[#1A7A6E] hover:text-white bg-teal-50 hover:bg-[#1A7A6E] border border-teal-200/80 transition-all cursor-pointer shadow-2xs"
                                      title="Preview route on map"
                                    >
                                      <MapPin className="w-2.5 h-2.5" />
                                      <span>View on map</span>
                                    </button>
                                    {/* Autofill Element Label: Tour Package Category like "1 - 2 Days" */}
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-100/90 text-[#FF6500] border border-orange-200/80 whitespace-nowrap shadow-2xs">
                                      {badge}
                                    </span>
                                    {isSelected && <Check className="w-3.5 h-3.5 text-[#FF6500]" />}
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 2: Check-in — Check-out Date Picker (with Auto Check-out Date Calculation) */}
                  <div
                    ref={dateRangeRef}
                    className="relative flex-[1.3] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsDateRangeOpen(!isDateRangeOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Check-in — Check-out
                      </span>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <p className={`text-xs sm:text-sm font-semibold truncate ${checkInDate ? "text-gray-900" : "text-gray-400"}`}>
                          {packageDateLabel}
                        </p>
                        {packageNights > 0 ? (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500] font-bold text-[10px]">
                            {packageNights} {packageNights === 1 ? "night" : "nights"}
                          </span>
                        ) : checkInDate && checkInDate === checkOutDate ? (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500] font-bold text-[10px]">
                            1 Day Tour
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isDateRangeOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Booking.com Interactive Date Range Popover */}
                    {isDateRangeOpen && (
                      <div
                        className="absolute left-0 sm:-left-12 lg:left-0 top-[calc(100%+8px)] w-[calc(100vw-32px)] sm:w-[620px] bg-white rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-4 sm:p-5 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-100">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#FF6500]" />
                            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                              Select Travel Dates
                            </span>
                            {selectedPackage && (
                              <span className="hidden sm:inline-block text-[11px] text-gray-500 font-medium truncate max-w-xs">
                                (Auto check-out: <strong>{formatCategoryBadge(selectedPackage.category, selectedPackage.categoryLabel, selectedPackage.days)}</strong>)
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {renderRangeCalendar(
                            calendarMonth,
                            checkInDate,
                            checkOutDate,
                            hoverDate,
                            handleSelectCalendarDate,
                            setHoverDate
                          )}
                          <div className="hidden md:block">
                            {renderRangeCalendar(
                              new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1),
                              checkInDate,
                              checkOutDate,
                              hoverDate,
                              handleSelectCalendarDate,
                              setHoverDate
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 border-t border-gray-100 mt-3 text-xs">
                          <div className="text-[11px] text-gray-600">
                            {checkInDate && checkOutDate ? (
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span>
                                  <strong className="text-gray-900">{formatDisplayDate(checkInDate)}</strong> to{" "}
                                  <strong className="text-gray-900">{formatDisplayDate(checkOutDate)}</strong>
                                  {packageNights > 0 ? ` (${packageNights} ${packageNights === 1 ? "Night" : "Nights"})` : " (1 Day Tour)"}
                                </span>
                                {selectedPackage && (
                                  <span className="px-1.5 py-0.5 rounded bg-orange-100 text-[#FF6500] font-semibold text-[10px]">
                                    Auto: {formatCategoryBadge(selectedPackage.category, selectedPackage.categoryLabel, selectedPackage.days)}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-[#FF6500] font-medium">Click check-in date (Check-out date will be auto-selected)</span>
                            )}
                          </div>
                          <div className="flex items-center justify-end gap-2">
                            {(checkInDate || checkOutDate) && (
                              <button
                                type="button"
                                onClick={() => {
                                  setCheckInDate("");
                                  setCheckOutDate("");
                                  setHoverDate(null);
                                }}
                                className="px-2.5 py-1.5 text-gray-500 hover:text-gray-800 text-xs font-semibold"
                              >
                                Clear
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setIsDateRangeOpen(false)}
                              className="px-4 py-1.5 rounded-lg bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-semibold shadow-xs"
                            >
                              Done
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 3: Pick-up Location (Searchable Free Places API) */}
                  <div
                    ref={packagePickupRef}
                    className="relative flex-[1.2] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsPackagePickupOpen(!isPackagePickupOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Car className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Pick-up Location
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {packagePickup || "Search city, airport, hotel..."}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isPackagePickupOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Searchable Sri Lanka Places Popover */}
                    {isPackagePickupOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Type airport, hotel, or city in Sri Lanka..."
                            value={packagePickupSearch}
                            onChange={(e) => setPackagePickupSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {isPackagePickupLoading && (
                            <span className="w-3.5 h-3.5 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin shrink-0" />
                          )}
                          {packagePickupSearch && !isPackagePickupLoading && (
                            <button
                              type="button"
                              onClick={() => setPackagePickupSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Custom typed option if user entered specific address/hotel */}
                        {packagePickupSearch.trim().length > 1 && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                setPackagePickup(packagePickupSearch.trim());
                                setIsPackagePickupOpen(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500] text-xs font-semibold flex items-center gap-2 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">Use &quot;{packagePickupSearch.trim()}&quot;</span>
                            </button>
                          </div>
                        )}

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {packagePickupPlaces.length === 0 && !isPackagePickupLoading ? (
                            <p className="text-center py-4 text-xs text-gray-400">
                              No locations found. You can type and use your custom location above.
                            </p>
                          ) : (
                            packagePickupPlaces.map((p, idx) => (
                              <button
                                key={`${p.id || idx}-${p.name}`}
                                type="button"
                                onClick={() => {
                                  setPackagePickup(p.name);
                                  setIsPackagePickupOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                  packagePickup === p.name
                                    ? "bg-orange-50 text-[#FF6500] font-semibold"
                                    : "hover:bg-gray-50 text-gray-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                  <MapPin className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${packagePickup === p.name ? "text-[#FF6500]" : "text-gray-400"}`} />
                                  <div className="min-w-0">
                                    <span className="font-semibold block truncate">{p.name}</span>
                                    <span className="text-[11px] text-gray-500 font-normal truncate block">{p.fullName || p.city}</span>
                                  </div>
                                </div>
                                {p.badge && (
                                  <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                    {p.badge}
                                  </span>
                                )}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 4: Travellers */}
                  <div
                    ref={guestsRef}
                    className="relative flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsGuestsOpen(!isGuestsOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Travellers
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                        {adults} {adults === 1 ? "adult" : "adults"}
                        {children > 0 ? `, ${children} ${children === 1 ? "child" : "children"}` : ""}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isGuestsOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {isGuestsOpen && (
                      <div
                        className="absolute right-0 top-[calc(100%+8px)] w-full sm:w-80 bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-100 p-4 z-50 text-gray-900 space-y-4 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Guests & Travellers
                        </p>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Adults</p>
                            <p className="text-[11px] text-gray-500">Ages 18 or above</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setAdults(Math.max(1, adults - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={adults <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">{adults}</span>
                            <button
                              type="button"
                              onClick={() => setAdults(adults + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Children</p>
                            <p className="text-[11px] text-gray-500">Ages 0 – 17</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setChildren(Math.max(0, children - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={children <= 0}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">{children}</span>
                            <button
                              type="button"
                              onClick={() => setChildren(children + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsGuestsOpen(false)}
                          className="w-full mt-2 py-2 rounded-lg bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-semibold shadow-md transition-all active:scale-95"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Field 5: Inquire WhatsApp Action Button */}
                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2.5 bg-[#FF6500] hover:bg-[#E05500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md shadow-[#FF6500]/25 active:scale-95 group"
                    >
                      <i className="fa-brands fa-whatsapp text-lg" />
                      <span>Inquire</span>
                    </button>
                  </div>
                </div>
              </div>
            )}



            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {/* 2. ONE DAY TOURS FORM (1-Day Tours, Date, Pick-up, Drop-off, Guests)       */}
            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {activeTab === "activities" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  {/* Field 1: Destination (1-Day Tours ONLY, NO other categories) */}
                  <div
                    ref={oneDayDestRef}
                    className="relative flex-[1.2] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsOneDayDestOpen(!isOneDayDestOpen);
                      setIsOneDayDateOpen(false);
                      setIsOneDayPickupOpen(false);
                      setIsOneDayDropoffOpen(false);
                      setIsOneDayGuestsOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        if (currentOneDayPackage) {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedMapPackage(currentOneDayPackage);
                        }
                      }}
                      className={`w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-all ${
                        currentOneDayPackage ? "hover:bg-teal-50 hover:text-[#1A7A6E] cursor-pointer" : ""
                      }`}
                      title={currentOneDayPackage ? "Click to view route on interactive map" : undefined}
                    >
                      <Compass className="w-5 h-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1.5 mb-0.5">
                        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Destination
                        </span>
                        {currentOneDayPackage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setSelectedMapPackage(currentOneDayPackage);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#1A7A6E] bg-teal-50 hover:bg-[#1A7A6E] hover:text-white border border-teal-200/80 transition-all cursor-pointer shadow-2xs group/map active:scale-95"
                            title="View tour route on interactive map"
                          >
                            <MapPin className="w-2.5 h-2.5 text-[#1A7A6E] group-hover/map:text-white transition-colors" />
                            <span className="underline decoration-teal-300 decoration-1 underline-offset-2 group-hover/map:no-underline font-semibold">
                              View on map
                            </span>
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {isOneDayLoading
                            ? "Loading 1-Day Tours..."
                            : selectedOneDayTour?.title || oneDayDestination || (oneDayTours.length > 0 ? "Select 1 Day Tour" : "Select 1 Day Tour")}
                        </p>
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500] font-bold text-[10px] tracking-wide">
                          1 Day
                        </span>
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isOneDayDestOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* 1 Day Tours Dropdown Popover (No Other Categories) */}
                    {isOneDayDestOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-[500px] bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3.5 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Search Input */}
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Search 1-day tours: Sigiriya, Galle, Kandy, Safari..."
                            value={oneDayDestSearch}
                            onChange={(e) => setOneDayDestSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {oneDayDestSearch && (
                            <button
                              type="button"
                              onClick={() => setOneDayDestSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Category Label: Only 1 Day Tours (No other categories) */}
                        <div className="flex items-center justify-between px-1 mb-2">
                          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                            1 Day Tours ({filteredOneDayTours.length})
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500]">
                            Category: 1 Day
                          </span>
                        </div>

                        {/* 1 Day Tours List */}
                        <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                          {isOneDayLoading ? (
                            <div className="text-center py-8">
                              <Compass className="w-6 h-6 text-[#FF6500] animate-spin mx-auto mb-2" />
                              <p className="text-xs text-gray-400">Loading 1-day tours from database...</p>
                            </div>
                          ) : filteredOneDayTours.length === 0 ? (
                            <div className="text-center py-6 px-3">
                              <Compass className="w-8 h-8 text-orange-200 mx-auto mb-2" />
                              <p className="text-xs font-semibold text-gray-700">
                                {oneDayTours.length === 0
                                  ? "No 1-day tours in database"
                                  : "No 1-day tours match your search."}
                              </p>
                              {oneDayTours.length === 0 && (
                                <p className="text-[11px] text-gray-400 mt-1 max-w-xs mx-auto">
                                  Tours created under the &quot;1 Day&quot; category in the database will appear here.
                                </p>
                              )}
                            </div>
                          ) : (
                            filteredOneDayTours.map((pkg) => {
                              const isSelected = selectedOneDayTour?.id === pkg.id || oneDayDestination === pkg.title;
                              return (
                                <button
                                  key={pkg.id || pkg.slug}
                                  type="button"
                                  onClick={() => {
                                    setSelectedOneDayTour(pkg);
                                    setOneDayDestination(pkg.title);
                                    setIsOneDayDestOpen(false);
                                  }}
                                  className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between gap-3 transition-all ${
                                    isSelected
                                      ? "bg-orange-50 border border-orange-200 shadow-xs"
                                      : "hover:bg-gray-50 border border-transparent"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-100 border border-gray-200">
                                      <img
                                        src={pkg.image}
                                        alt={pkg.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                          (e.target as HTMLImageElement).src =
                                            "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=200&q=80";
                                        }}
                                      />
                                      <span className="absolute bottom-1 left-1 px-1 py-0.2 rounded bg-black/70 text-white font-bold text-[9px]">
                                        1 Day
                                      </span>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <h4 className={`font-bold text-xs truncate ${isSelected ? "text-[#FF6500]" : "text-gray-900"}`}>
                                        {pkg.title}
                                      </h4>
                                      <p className="text-[11px] text-gray-500 font-normal truncate mt-0.5">
                                        {pkg.route || pkg.description || pkg.overview}
                                      </p>
                                      <div className="flex items-center gap-2 mt-1">
                                        <span className="font-bold text-[#FF6500] text-xs">
                                          {pkg.price}
                                        </span>
                                        <span className="text-[10px] text-gray-400">
                                          {pkg.pricePer || "per person"}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setSelectedMapPackage(pkg);
                                      }}
                                      className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-[#1A7A6E] hover:text-white bg-teal-50 hover:bg-[#1A7A6E] border border-teal-200/80 transition-all cursor-pointer shadow-2xs"
                                      title="Preview route on map"
                                    >
                                      <MapPin className="w-2.5 h-2.5" />
                                      <span>View on map</span>
                                    </button>
                                    {isSelected && (
                                      <div className="w-5 h-5 rounded-full bg-[#FF6500] text-white flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 stroke-[3]" />
                                      </div>
                                    )}
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 2: Check-in Date (Single Date, NO check-out date) */}
                  <div
                    ref={oneDayDateRef}
                    className="relative flex-[0.95] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsOneDayDateOpen(!isOneDayDateOpen);
                      setIsOneDayDestOpen(false);
                      setIsOneDayPickupOpen(false);
                      setIsOneDayDropoffOpen(false);
                      setIsOneDayGuestsOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Check-in Date
                      </span>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <p className={`text-xs sm:text-sm font-semibold truncate ${oneDayDate ? "text-gray-900" : "text-gray-400"}`}>
                          {oneDayDate ? formatDisplayDate(oneDayDate) : "Select Date"}
                        </p>
                        {oneDayDate && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6500] font-bold text-[10px]">
                            1 Day Tour
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isOneDayDateOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Single Month Date Popover (No Checkout Date) */}
                    {isOneDayDateOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-[320px] bg-white rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-4 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-100">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#FF6500]" />
                            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                              Select Check-in Date
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setOneDayCalendarMonth(new Date(oneDayCalendarMonth.getFullYear(), oneDayCalendarMonth.getMonth() - 1, 1))}
                              className="p-1 rounded-lg hover:bg-gray-100 text-gray-600"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setOneDayCalendarMonth(new Date(oneDayCalendarMonth.getFullYear(), oneDayCalendarMonth.getMonth() + 1, 1))}
                              className="p-1 rounded-lg hover:bg-gray-100 text-gray-600"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {renderSingleCalendar(oneDayCalendarMonth, oneDayDate, (d) => {
                          setOneDayDate(d);
                          setIsOneDayDateOpen(false);
                        })}

                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2 text-xs">
                          {oneDayDate && (
                            <button
                              type="button"
                              onClick={() => setOneDayDate("")}
                              className="text-gray-500 hover:text-gray-800 font-semibold"
                            >
                              Clear
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setIsOneDayDateOpen(false)}
                            className="ml-auto px-3.5 py-1 rounded-lg bg-[#FF6500] text-white font-semibold"
                          >
                            Done
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 3: Pick-up Location */}
                  <div
                    ref={oneDayPickupRef}
                    className="relative flex-[1.1] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsOneDayPickupOpen(!isOneDayPickupOpen);
                      setIsOneDayDestOpen(false);
                      setIsOneDayDateOpen(false);
                      setIsOneDayDropoffOpen(false);
                      setIsOneDayGuestsOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Car className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Pick-up Location
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {oneDayPickup || "Search city, airport, hotel..."}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isOneDayPickupOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Searchable Sri Lanka Places Popover */}
                    {isOneDayPickupOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Type airport, hotel, or city in Sri Lanka..."
                            value={oneDayPickupSearch}
                            onChange={(e) => setOneDayPickupSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {isOneDayPickupLoading && (
                            <span className="w-3.5 h-3.5 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin shrink-0" />
                          )}
                          {oneDayPickupSearch && !isOneDayPickupLoading && (
                            <button
                              type="button"
                              onClick={() => setOneDayPickupSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Custom typed option if user entered specific address/hotel */}
                        {oneDayPickupSearch.trim().length > 1 && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                handleSelectOneDayPickup(oneDayPickupSearch.trim());
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500] text-xs font-semibold flex items-center gap-2 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">Use &quot;{oneDayPickupSearch.trim()}&quot;</span>
                            </button>
                          </div>
                        )}

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {oneDayPickupPlaces.length === 0 && !isOneDayPickupLoading ? (
                            <p className="text-center py-4 text-xs text-gray-400">
                              No locations found. You can type and use your custom location above.
                            </p>
                          ) : (
                            oneDayPickupPlaces.map((p, idx) => (
                              <button
                                key={`${p.id || idx}-${p.name}`}
                                type="button"
                                onClick={() => {
                                  handleSelectOneDayPickup(p.name);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                  oneDayPickup === p.name
                                    ? "bg-orange-50 text-[#FF6500] font-semibold"
                                    : "hover:bg-gray-50 text-gray-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                  <MapPin className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${oneDayPickup === p.name ? "text-[#FF6500]" : "text-gray-400"}`} />
                                  <div className="min-w-0">
                                    <span className="font-semibold block truncate">{p.name}</span>
                                    <span className="text-[11px] text-gray-500 font-normal truncate block">{p.fullName || p.city}</span>
                                  </div>
                                </div>
                                {p.badge && (
                                  <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                    {p.badge}
                                  </span>
                                )}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 4: Drop-off Location */}
                  <div
                    ref={oneDayDropoffRef}
                    className="relative flex-[1.1] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsOneDayDropoffOpen(!isOneDayDropoffOpen);
                      setIsOneDayDestOpen(false);
                      setIsOneDayDateOpen(false);
                      setIsOneDayPickupOpen(false);
                      setIsOneDayGuestsOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Drop-off Location
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {oneDayDropoff || "Search city, airport, hotel..."}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isOneDayDropoffOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Searchable Sri Lanka Places Popover */}
                    {isOneDayDropoffOpen && (
                      <div
                        className="absolute left-0 sm:left-auto sm:right-0 md:left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Type drop-off hotel, airport, or city..."
                            value={oneDayDropoffSearch}
                            onChange={(e) => setOneDayDropoffSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {isOneDayDropoffLoading && (
                            <span className="w-3.5 h-3.5 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin shrink-0" />
                          )}
                          {oneDayDropoffSearch && !isOneDayDropoffLoading && (
                            <button
                              type="button"
                              onClick={() => setOneDayDropoffSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Quick 1-click option: Same as Pick-up location */}
                        {oneDayPickup && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                setOneDayDropoff(oneDayPickup);
                                setIsOneDayDropoffOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                                oneDayDropoff === oneDayPickup
                                  ? "bg-orange-100 text-[#FF6500]"
                                  : "bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500]"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0 pr-2">
                                <Car className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">Same as Pick-up: <span className="font-bold">{oneDayPickup}</span></span>
                              </div>
                              {oneDayDropoff === oneDayPickup && (
                                <Check className="w-3.5 h-3.5 shrink-0 stroke-[3]" />
                              )}
                            </button>
                          </div>
                        )}

                        {/* Custom typed option if user entered specific address/hotel */}
                        {oneDayDropoffSearch.trim().length > 1 && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                setOneDayDropoff(oneDayDropoffSearch.trim());
                                setIsOneDayDropoffOpen(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500] text-xs font-semibold flex items-center gap-2 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">Use &quot;{oneDayDropoffSearch.trim()}&quot;</span>
                            </button>
                          </div>
                        )}

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {oneDayDropoffPlaces.length === 0 && !isOneDayDropoffLoading ? (
                            <p className="text-center py-4 text-xs text-gray-400">
                              No locations found. You can type and use your custom location above.
                            </p>
                          ) : (
                            oneDayDropoffPlaces.map((p, idx) => (
                              <button
                                key={`${p.id || idx}-${p.name}`}
                                type="button"
                                onClick={() => {
                                  setOneDayDropoff(p.name);
                                  setIsOneDayDropoffOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                  oneDayDropoff === p.name
                                    ? "bg-orange-50 text-[#FF6500] font-semibold"
                                    : "hover:bg-gray-50 text-gray-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                  <MapPin className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${oneDayDropoff === p.name ? "text-[#FF6500]" : "text-gray-400"}`} />
                                  <div className="min-w-0">
                                    <span className="font-semibold block truncate">{p.name}</span>
                                    <span className="text-[11px] text-gray-500 font-normal truncate block">{p.fullName || p.city}</span>
                                  </div>
                                </div>
                                {p.badge && (
                                  <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                    {p.badge}
                                  </span>
                                )}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 5: Travellers (Adults + Children Stepper) */}
                  <div
                    ref={oneDayGuestsRef}
                    className="relative flex-[0.95] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsOneDayGuestsOpen(!isOneDayGuestsOpen);
                      setIsOneDayDestOpen(false);
                      setIsOneDayDateOpen(false);
                      setIsOneDayPickupOpen(false);
                      setIsOneDayDropoffOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Travellers
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                        {oneDayAdults} {oneDayAdults === 1 ? "adult" : "adults"}
                        {oneDayChildren > 0 ? `, ${oneDayChildren} ${oneDayChildren === 1 ? "child" : "children"}` : ""}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isOneDayGuestsOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {isOneDayGuestsOpen && (
                      <div
                        className="absolute right-0 top-[calc(100%+8px)] w-full sm:w-80 bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-100 p-4 z-50 text-gray-900 space-y-4 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Guests & Travellers
                        </p>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Adults</p>
                            <p className="text-[11px] text-gray-500">Ages 18 or above</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setOneDayAdults(Math.max(1, oneDayAdults - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={oneDayAdults <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">{oneDayAdults}</span>
                            <button
                              type="button"
                              onClick={() => setOneDayAdults(oneDayAdults + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Children</p>
                            <p className="text-[11px] text-gray-500">Ages 0 – 17</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setOneDayChildren(Math.max(0, oneDayChildren - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={oneDayChildren <= 0}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">{oneDayChildren}</span>
                            <button
                              type="button"
                              onClick={() => setOneDayChildren(oneDayChildren + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsOneDayGuestsOpen(false)}
                          className="w-full mt-2 py-2 rounded-lg bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-semibold shadow-md transition-all active:scale-95"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Field 6: Inquire WhatsApp Action Button */}
                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-7 flex items-center justify-center gap-2.5 bg-[#FF6500] hover:bg-[#E05500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md shadow-[#FF6500]/25 active:scale-95 group"
                    >
                      <i className="fa-brands fa-whatsapp text-lg" />
                      <span>Inquire</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {/* 4. AIRPORT TRANSFERS FORM (Hotel removed + Look & feel single calendar) */}
            {/* ══════════════════════════════════════════════════════════════════════════ */}
            {activeTab === "transfers" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  {/* Field 1: Pick-up Location / Airport (Searchable Free Places API) */}
                  <div
                    ref={transferPickupRef}
                    className="relative flex-[1.4] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsTransferPickupOpen(!isTransferPickupOpen);
                      setIsTransferDropoffOpen(false);
                      setIsFlightDateOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Plane className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Pick-up Location
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {transferPickup || "Search airport, hotel, or city..."}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${
                        isTransferPickupOpen ? "rotate-180 text-[#FF6500]" : ""
                      }`}
                    />

                    {/* Searchable Sri Lanka Places Popover */}
                    {isTransferPickupOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Type airport, hotel, or city in Sri Lanka..."
                            value={transferPickupSearch}
                            onChange={(e) => setTransferPickupSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {isTransferPickupLoading && (
                            <span className="w-3.5 h-3.5 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin shrink-0" />
                          )}
                          {transferPickupSearch && !isTransferPickupLoading && (
                            <button
                              type="button"
                              onClick={() => setTransferPickupSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Quick Airport & City Presets */}
                        <div className="flex flex-wrap gap-1 mb-2 px-1">
                          {[
                            "Bandaranaike Intl Airport (CMB)",
                            "Mattala Rajapaksa Intl Airport (HRI)",
                            "Colombo City Center / Fort",
                          ].map((airportName) => (
                            <button
                              key={airportName}
                              type="button"
                              onClick={() => {
                                setTransferPickup(airportName);
                                setIsTransferPickupOpen(false);
                                setTransferPickupSearch("");
                              }}
                              className={`text-[10px] font-semibold px-2 py-1 rounded-md transition-all ${
                                transferPickup === airportName
                                  ? "bg-orange-100 text-[#FF6500] font-bold"
                                  : "bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-[#FF6500]"
                              }`}
                            >
                              {airportName.includes("(CMB)")
                                ? "✈️ CMB Airport"
                                : airportName.includes("(HRI)")
                                ? "✈️ Mattala (HRI)"
                                : "🏙️ Colombo"}
                            </button>
                          ))}
                        </div>

                        {/* Custom typed option if user entered specific address/hotel */}
                        {transferPickupSearch.trim().length > 1 && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                setTransferPickup(transferPickupSearch.trim());
                                setIsTransferPickupOpen(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500] text-xs font-semibold flex items-center gap-2 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">Use &quot;{transferPickupSearch.trim()}&quot;</span>
                            </button>
                          </div>
                        )}

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {transferPickupPlaces.length === 0 && !isTransferPickupLoading ? (
                            <p className="text-center py-4 text-xs text-gray-400">
                              No locations found. You can type and use your custom location above.
                            </p>
                          ) : (
                            transferPickupPlaces.map((p, idx) => (
                              <button
                                key={`${p.id || idx}-${p.name}`}
                                type="button"
                                onClick={() => {
                                  setTransferPickup(p.name);
                                  setIsTransferPickupOpen(false);
                                  setTransferPickupSearch("");
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                  transferPickup === p.name
                                    ? "bg-orange-50 text-[#FF6500] font-semibold"
                                    : "hover:bg-gray-50 text-gray-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                  {p.badge === "Airport" || p.name.toLowerCase().includes("airport") ? (
                                    <Plane
                                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                        transferPickup === p.name ? "text-[#FF6500]" : "text-gray-400"
                                      }`}
                                    />
                                  ) : (
                                    <MapPin
                                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                        transferPickup === p.name ? "text-[#FF6500]" : "text-gray-400"
                                      }`}
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <span className="font-semibold block truncate">{p.name}</span>
                                    <span className="text-[11px] text-gray-500 font-normal truncate block">
                                      {p.fullName || p.city}
                                    </span>
                                  </div>
                                </div>
                                {p.badge && (
                                  <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                    {p.badge}
                                  </span>
                                )}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Swap Button: Desktop Floating Center Button & Mobile Row */}
                  <div className="hidden lg:flex items-center justify-center -mx-3.5 z-20 shrink-0 self-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSwapTransferLocations();
                      }}
                      title="Swap Pick-up and Drop-off locations"
                      aria-label="Swap Pick-up and Drop-off locations"
                      className="w-7 h-7 rounded-full bg-white border border-gray-200 hover:border-[#FF6500] hover:text-[#FF6500] text-gray-500 shadow-sm flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5 text-[#FF6500]" />
                    </button>
                  </div>

                  <div className="flex lg:hidden items-center justify-center py-1.5 bg-gray-50/70 border-b border-gray-200">
                    <button
                      type="button"
                      onClick={handleSwapTransferLocations}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700 hover:text-[#FF6500] hover:border-[#FF6500] text-xs font-semibold shadow-xs active:scale-95 transition-all"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5 text-[#FF6500]" />
                      <span>Swap Pick-up & Drop-off</span>
                    </button>
                  </div>

                  {/* Field 2: Drop-off Hotel / Destination / City (Searchable Free Places API) */}
                  <div
                    ref={transferDropoffRef}
                    className="relative flex-[1.4] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => {
                      setIsTransferDropoffOpen(!isTransferDropoffOpen);
                      setIsTransferPickupOpen(false);
                      setIsFlightDateOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Drop-off Hotel / Destination / City
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {transferDropoff || "Search hotel, resort, or city..."}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${
                        isTransferDropoffOpen ? "rotate-180 text-[#FF6500]" : ""
                      }`}
                    />

                    {/* Searchable Sri Lanka Places Popover */}
                    {isTransferDropoffOpen && (
                      <div
                        className="absolute left-0 sm:left-auto sm:right-0 md:left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2.5 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Type any hotel, resort, town, or city in Sri Lanka..."
                            value={transferDropoffSearch}
                            onChange={(e) => setTransferDropoffSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {isTransferDropoffLoading && (
                            <span className="w-3.5 h-3.5 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin shrink-0" />
                          )}
                          {transferDropoffSearch && !isTransferDropoffLoading && (
                            <button
                              type="button"
                              onClick={() => setTransferDropoffSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Quick Destination Presets */}
                        <div className="flex flex-wrap gap-1 mb-2 px-1">
                          {[
                            "Bentota & Aluthgama Hub",
                            "Galle Dutch Fort & City",
                            "Kandy — Sacred Hill Capital",
                            "Bandaranaike Intl Airport (CMB)",
                          ].map((destName) => (
                            <button
                              key={destName}
                              type="button"
                              onClick={() => {
                                setTransferDropoff(destName);
                                setIsTransferDropoffOpen(false);
                                setTransferDropoffSearch("");
                              }}
                              className={`text-[10px] font-semibold px-2 py-1 rounded-md transition-all ${
                                transferDropoff === destName
                                  ? "bg-orange-100 text-[#FF6500] font-bold"
                                  : "bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-[#FF6500]"
                              }`}
                            >
                              {destName.includes("Bentota")
                                ? "🏖️ Bentota"
                                : destName.includes("Galle")
                                ? "🏰 Galle"
                                : destName.includes("Kandy")
                                ? "🌿 Kandy"
                                : "✈️ Airport (CMB)"}
                            </button>
                          ))}
                        </div>

                        {/* Custom typed option if user entered specific address/hotel */}
                        {transferDropoffSearch.trim().length > 1 && (
                          <div className="mb-1.5 px-1">
                            <button
                              type="button"
                              onClick={() => {
                                setTransferDropoff(transferDropoffSearch.trim());
                                setIsTransferDropoffOpen(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-orange-50/70 hover:bg-orange-100/70 text-[#FF6500] text-xs font-semibold flex items-center gap-2 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">Use &quot;{transferDropoffSearch.trim()}&quot;</span>
                            </button>
                          </div>
                        )}

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {transferDropoffPlaces.length === 0 && !isTransferDropoffLoading ? (
                            <p className="text-center py-4 text-xs text-gray-400">
                              No places found. You can type and use your custom location above.
                            </p>
                          ) : (
                            transferDropoffPlaces.map((p, idx) => (
                              <button
                                key={`${p.id || idx}-${p.name}`}
                                type="button"
                                onClick={() => {
                                  setTransferDropoff(p.name);
                                  setIsTransferDropoffOpen(false);
                                  setTransferDropoffSearch("");
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                  transferDropoff === p.name
                                    ? "bg-orange-50 text-[#FF6500] font-semibold"
                                    : "hover:bg-gray-50 text-gray-700"
                                }`}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                  {p.badge === "Airport" || p.name.toLowerCase().includes("airport") ? (
                                    <Plane
                                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                        transferDropoff === p.name ? "text-[#FF6500]" : "text-gray-400"
                                      }`}
                                    />
                                  ) : (
                                    <MapPin
                                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                        transferDropoff === p.name ? "text-[#FF6500]" : "text-gray-400"
                                      }`}
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <span className="font-semibold block truncate">{p.name}</span>
                                    <span className="text-[11px] text-gray-500 font-normal truncate block">
                                      {p.fullName || p.city}
                                    </span>
                                  </div>
                                </div>
                                {p.badge && (
                                  <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                    {p.badge}
                                  </span>
                                )}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Transfer Date (Custom look & feel single date calendar) */}
                  <div
                    ref={transferDateRef}
                    className="relative flex-[1.4] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsFlightDateOpen(!isFlightDateOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Transfer Date
                      </span>
                      <p className={`text-xs sm:text-sm font-semibold truncate ${flightDate ? "text-gray-900" : "text-gray-400"}`}>
                        {flightDate ? formatDisplayDate(flightDate) : "Select Transfer Date"}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isFlightDateOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {isFlightDateOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-[320px] bg-white rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-4 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-100">
                          <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                            Select Transfer Date
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setFlightCalendarMonth(new Date(flightCalendarMonth.getFullYear(), flightCalendarMonth.getMonth() - 1, 1))}
                              className="p-1 rounded-lg hover:bg-gray-100 text-gray-600"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setFlightCalendarMonth(new Date(flightCalendarMonth.getFullYear(), flightCalendarMonth.getMonth() + 1, 1))}
                              className="p-1 rounded-lg hover:bg-gray-100 text-gray-600"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {renderSingleCalendar(flightCalendarMonth, flightDate, (d) => {
                          setFlightDate(d);
                          setIsFlightDateOpen(false);
                        })}

                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2 text-xs">
                          {flightDate && (
                            <button
                              type="button"
                              onClick={() => setFlightDate("")}
                              className="text-gray-500 hover:text-gray-800 font-semibold"
                            >
                              Clear
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setIsFlightDateOpen(false)}
                            className="ml-auto px-3.5 py-1 rounded-lg bg-[#FF6500] text-white font-semibold"
                          >
                            Done
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Passengers */}
                  <div className="flex-[1.1] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Passengers
                      </span>
                      <select
                        value={passengers}
                        onChange={(e) => setPassengers(Number(e.target.value))}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="1">1 Passenger</option>
                        <option value="2">2 Passengers</option>
                        <option value="3">3 - 4 Passengers</option>
                        <option value="5">5 - 8 Passengers (Van)</option>
                        <option value="10">9+ Passengers (Coach)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button: Book Transfer (Sends WhatsApp inquiry) */}
                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2.5 bg-[#FF6500] hover:bg-[#E05500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md shadow-[#FF6500]/25 active:scale-95 group"
                    >
                      <i className="fa-brands fa-whatsapp text-lg" />
                      <span>Book Transfer</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Interactive Tour Route Map Modal */}
        <TourRouteMapModal
          isOpen={!!selectedMapPackage}
          onClose={() => setSelectedMapPackage(null)}
          pkg={selectedMapPackage}
        />
    </section>
  );
}
