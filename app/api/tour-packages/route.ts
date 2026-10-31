import { NextResponse } from "next/server";
import {
  fetchActivePackages,
  fetchTourCategories,
  DEFAULT_PACKAGES,
  isOneDayTour,
  isOneDayCategory,
  sortPackagesAscending,
  sortCategoriesAscending,
} from "@/lib/packageData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.toLowerCase() || "";
  const q = searchParams.get("q")?.toLowerCase() || "";

  try {
    const [rawPackages, rawCategories] = await Promise.all([
      fetchActivePackages(),
      fetchTourCategories(),
    ]);

    const packages = sortPackagesAscending((rawPackages || []).filter((p) => !isOneDayTour(p)));
    const categories = sortCategoriesAscending((rawCategories || []).filter((c) => !isOneDayCategory(c)));

    let filtered = packages.length > 0 ? packages : sortPackagesAscending(DEFAULT_PACKAGES.filter((p) => !isOneDayTour(p)));

    if (category && category !== "all") {
      filtered = filtered.filter(
        (p) =>
          p.category.toLowerCase() === category ||
          (p.categoryLabel && p.categoryLabel.toLowerCase().includes(category))
      );
    }

    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.route && p.route.toLowerCase().includes(q)) ||
          (p.overview && p.overview.toLowerCase().includes(q)) ||
          (p.days && p.days.toLowerCase().includes(q))
      );
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      categories,
    });
  } catch (err) {
    return NextResponse.json({
      success: true,
      data: DEFAULT_PACKAGES,
      categories: [],
    });
  }
}
