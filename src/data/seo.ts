import type { Metadata } from "next";
import { SITE } from "./contact";

export const DEFAULT_DESCRIPTION =
    "Future Vision is a full-service event management company in Dubai, UAE, with over 20 years of experience in corporate events, exhibitions, weddings and live entertainment.";

export const SHARE_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Future Vision Events & Weddings" };

export function pageMetadata({
    title,
    description,
    path = "/",
}: {
    title: string;
    description: string;
    path?: string;
}): Metadata {
    return {
        title,
        description,
        alternates: {
            canonical: path === "/" ? SITE.url : `${SITE.url}${path}`,
        },
        openGraph: {
            title,
            description,
            url: path === "/" ? SITE.url : `${SITE.url}${path}`,
            siteName: SITE.name,
            locale: "en_AE",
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
