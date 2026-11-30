
import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const BASE_URL = "https://www.dealzz.in";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [
        "",
        "/about",
        "/help",
        "/sell",
        "/news",
        "/deals",
    ];

    const staticRoutes: MetadataRoute.Sitemap = staticPages.map((page) => ({
        url: `${BASE_URL}${page}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: page === "" ? 1 : 0.7,
    }));

    const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
        url: `${BASE_URL}/product/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
}
