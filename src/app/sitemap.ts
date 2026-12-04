import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/lib/data";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    ...NAV.map((n) => ({
      url: `${SITE.url}${n.href === "/" ? "" : n.href}`,
      changeFrequency: "monthly" as const,
      priority: n.href === "/" ? 1 : 0.7,
    })),
    ...products.map((p) => ({
      url: `${SITE.url}/producto/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
