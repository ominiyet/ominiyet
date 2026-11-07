import { MetadataRoute } from "next";
import { fetchActivePackages, fetchOneDayTours } from "@/lib/packageData";
import { fetchActiveDestinations } from "@/lib/destinationData";
import { fetchActiveVehicles } from "@/lib/vehicleData";
import { fetchActiveRooms } from "@/lib/roomData";
import { fetchActiveKidActivities } from "@/lib/kidActivityData";
import { fetchActiveEvents } from "@/lib/eventData";
import { getAllBlogPosts } from "@/lib/blogData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ominiyet.com";
  const now = new Date();

  // Core high-priority landing & category pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/packages`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tours`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/airport-transfers`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/private-chauffeur`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sri-lanka-travel-guide`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/destinations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/vehicles`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/rooms`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/activities`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/for-kids`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Fetch all dynamic content in parallel
  const [packages, oneDayTours, destinations, vehicles, rooms, kidActivities, events] =
    await Promise.allSettled([
      fetchActivePackages(),
      fetchOneDayTours(),
      fetchActiveDestinations(),
      fetchActiveVehicles(),
      fetchActiveRooms(),
      fetchActiveKidActivities(),
      fetchActiveEvents(),
    ]);

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  // All Tour Packages (/packages/[id] and /tours/[slug])
  const allTours = [
    ...(packages.status === "fulfilled" && Array.isArray(packages.value) ? packages.value : []),
    ...(oneDayTours.status === "fulfilled" && Array.isArray(oneDayTours.value)
      ? oneDayTours.value
      : []),
  ];

  const seenTourSlugs = new Set<string>();
  for (const tour of allTours) {
    const slug = tour.slug || tour.id;
    if (slug && !seenTourSlugs.has(slug)) {
      seenTourSlugs.add(slug);
      dynamicRoutes.push({
        url: `${baseUrl}/packages/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
      dynamicRoutes.push({
        url: `${baseUrl}/tours/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.88,
      });
    }
  }

  // Destinations (/destinations/[id])
  if (destinations.status === "fulfilled" && Array.isArray(destinations.value)) {
    for (const dest of destinations.value) {
      const slug = dest.slug || dest.id;
      if (slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/destinations/${slug}`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.85,
        });
      }
    }
  }

  // Vehicles (/vehicles/[slug])
  if (vehicles.status === "fulfilled" && Array.isArray(vehicles.value)) {
    for (const v of vehicles.value) {
      if (v.slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/vehicles/${v.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  }

  // Rooms (/rooms/[slug])
  if (rooms.status === "fulfilled" && Array.isArray(rooms.value)) {
    for (const r of rooms.value) {
      if (r.slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/rooms/${r.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  }

  // Kid Activities (/for-kids/[slug])
  if (kidActivities.status === "fulfilled" && Array.isArray(kidActivities.value)) {
    for (const k of kidActivities.value) {
      if (k.slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/for-kids/${k.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  // Events (/events/[slug])
  if (events.status === "fulfilled" && Array.isArray(events.value)) {
    for (const e of events.value) {
      if (e.slug) {
        dynamicRoutes.push({
          url: `${baseUrl}/events/${e.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  // Blog Posts (/blog/[slug])
  const blogPosts = getAllBlogPosts();
  for (const post of blogPosts) {
    if (post.slug) {
      dynamicRoutes.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt || now),
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }
    if (post.aliases) {
      for (const alias of post.aliases) {
        dynamicRoutes.push({
          url: `${baseUrl}/blog/${alias}`,
          lastModified: new Date(post.publishedAt || now),
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  }

  return [...staticRoutes, ...dynamicRoutes];
}
