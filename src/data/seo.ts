import type { Metadata } from "next";
import { SITE } from "./contact";

export const DEFAULT_DESCRIPTION =
    "Future Vision is a full-service event management company in Dubai, UAE, with over 20 years of experience in corporate events, exhibitions, weddings and live entertainment.";

export const SHARE_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Future Vision Events & Weddings" };

/** English paths that also exist in Arabic, under /ar. */
export const ARABIC_PATHS = ["/", "/corporate-events", "/weddings", "/entertainment", "/dubai", "/sharjah", "/abu-dhabi"];

export const arabicPath = (path: string) => (path === "/" ? "/ar" : `/ar${path}`);

export const pageUrl = (path: string) => (path === "/" ? SITE.url : `${SITE.url}${path}`);

/** hreflang links for an English path; the same set goes on both language versions. */
export function languageUrls(path: string) {
    return {
        "en-AE": pageUrl(path),
        ...(ARABIC_PATHS.includes(path) ? { ar: pageUrl(arabicPath(path)) } : {}),
        "x-default": pageUrl(path),
    };
}

export function pageMetadata({
    title,
    description,
    path = "/",
    lang = "en",
}: {
    title: string;
    description: string;
    /** The English path, also for the Arabic version. */
    path?: string;
    lang?: "en" | "ar";
}): Metadata {
    const url = pageUrl(lang === "ar" ? arabicPath(path) : path);
    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: languageUrls(path),
        },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE.name,
            locale: lang === "ar" ? "ar_AE" : "en_AE",
            type: "website",
            images: [SHARE_IMAGE],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [SHARE_IMAGE],
        },
    };
}
