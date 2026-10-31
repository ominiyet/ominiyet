import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ominiyet.com";
  const now = new Date();

  const routes = [
    "",
    "/packages",
    "/activities",
    "/vehicles",
    "/for-kids",
    "/events",
    "/gallery",
    "/about",
    "/products",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/packages" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/packages" ? 0.9 : 0.7,
  }));
}
