import type { MetadataRoute } from "next";
import { business } from "@/lib/business";
import { listedInventory } from "@/lib/listing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vehicles = await listedInventory();
  const pages = [
    { path: "", priority: 1 },
    { path: "/inventory", priority: 0.9 },
    { path: "/services", priority: 0.6 },
    { path: "/about", priority: 0.6 },
    { path: "/financing", priority: 0.5 },
    { path: "/faq", priority: 0.5 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
  ];

  return [
    ...pages.map(({ path, priority }) => ({
      url: `${business.url}${path}`,
      changeFrequency: "weekly" as const,
      priority,
    })),
    ...vehicles.map((vehicle) => ({
      url: `${business.url}/inventory/${vehicle.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
