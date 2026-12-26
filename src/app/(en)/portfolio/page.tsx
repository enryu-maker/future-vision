import type { Metadata } from "next";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { PageSchema } from "@/components/structured-data";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
    title: "Event & Wedding Portfolio in the UAE",
    description:
        "See recent corporate conferences, gala dinners, weddings and live entertainment produced by Future Vision Events in Dubai, Sharjah and Abu Dhabi.",
    path: "/portfolio",
});

export default function PortfolioPage() {
    return (
        <>
            <PageSchema name="Portfolio" path="/portfolio" />
            <PortfolioGallery />
        </>
    );
}
