import type { MetadataRoute } from "next";
import { OFFICES } from "@/data/contact";
import { PORTFOLIO_ITEMS, eventHref } from "@/data/portfolio";
import { ARABIC_PATHS, arabicPath, languageUrls, pageUrl } from "@/data/seo";

const ROUTES = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/corporate-events", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/weddings", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/entertainment", priority: 0.9, changeFrequency: "monthly" as const },
    ...OFFICES.map(({ slug }) => ({ path: `/${slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" as const },
    ...PORTFOLIO_ITEMS.flatMap((item) => {
        const path = eventHref(item);
        return path ? [{ path, priority: 0.6, changeFrequency: "yearly" as const }] : [];
    }),
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return ROUTES.flatMap(({ path, priority, changeFrequency }) => {
        const entry = { lastModified, changeFrequency, priority, alternates: { languages: languageUrls(path) } };
        return [
            { url: pageUrl(path), ...entry },
            ...(ARABIC_PATHS.includes(path) ? [{ url: pageUrl(arabicPath(path)), ...entry }] : []),
        ];
    });
}
