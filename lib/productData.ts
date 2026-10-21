export interface ProductCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  displayOrder?: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName?: string;
  tag?: string;
  badge?: string;
  origin?: string;
  description: string;
  image: string;
  galleryImages?: string;
  inquiryMessage?: string;
  displayOrder?: number;
}

export const DEFAULT_PRODUCT_CATEGORIES: ProductCategoryItem[] = [];

export const DEFAULT_PRODUCTS: ProductItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

/**
 * Fetch all active product categories from backend API.
 */
export async function fetchActiveProductCategories(): Promise<ProductCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/product-categories`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((c: any) => ({
        id: c.id,
        slug: c.slug || c.id,
        name: c.name,
        description: c.description,
        icon: c.icon || "📦",
        displayOrder: c.displayOrder || 1,
      }));
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Fetch active products from backend API.
 */
export async function fetchActiveProducts(categorySlug?: string): Promise<ProductItem[]> {
  try {
    const url = categorySlug && categorySlug !== "all"
      ? `${API_BASE}/api/v1/public/products?category=${encodeURIComponent(categorySlug)}`
      : `${API_BASE}/api/v1/public/products`;

    const res = await fetch(url, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((p: any) => ({
        id: p.id,
        slug: p.slug || p.id,
        name: p.name,
        categorySlug: p.categorySlug,
        categoryName: p.categoryName,
        tag: p.tag,
        badge: p.badge,
        origin: p.origin,
        description: p.description,
        image: p.imageUrl,
        galleryImages: p.galleryImages,
        inquiryMessage: p.inquiryMessage,
        displayOrder: p.displayOrder,
      }));
    }
    return [];
  } catch {
    return [];
  }
}
