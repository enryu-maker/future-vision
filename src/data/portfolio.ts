import type { StaticImageData } from "next/image";
import corpGalaBallroom from "@/assets/portfolio/portfolio-corporate-gala-ballroom.png";
import corpConferenceAida from "@/assets/portfolio/portfolio-corporate-conference-aida.png";
import corpGalaAwards from "@/assets/portfolio/portfolio-corporate-gala-awards.png";
import corpEmiratesNbd from "@/assets/portfolio/portfolio-corporate-emirates-nbd.png";
import corpWionSummit from "@/assets/portfolio/portfolio-corporate-wion-summit.png";
import corpOrchestra from "@/assets/portfolio/portfolio-corporate-orchestra.png";
import wedMandap from "@/assets/portfolio/portfolio-wedding-mandap.png";
import wedMarbleAisle from "@/assets/portfolio/portfolio-wedding-marble-aisle.png";
import wedBlushStage from "@/assets/portfolio/portfolio-wedding-blush-stage.png";
import wedBallroom from "@/assets/portfolio/portfolio-wedding-ballroom.png";
import entShowgirls from "@/assets/portfolio/portfolio-entertainment-showgirls.png";
import entDancers from "@/assets/portfolio/portfolio-entertainment-dancers.png";
import entMagician from "@/assets/portfolio/portfolio-entertainment-magician.png";

export type PortfolioCategory = "Corporate" | "Weddings" | "Entertainment";

export type PortfolioItem = {
    t: string;
    /** Set when the event has its own page, with copy in events.ts. */
    slug?: string;
    alt: string;
    place: "Dubai" | "Sharjah" | "Abu Dhabi";
    cat: PortfolioCategory;
    image: StaticImageData;
};

export const eventHref = (item: PortfolioItem) => (item.slug ? `/portfolio/${item.slug}` : undefined);

export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
    { t: "Corporate Gala Ballroom", slug: "corporate-gala-dinner-dubai", alt: "Ballroom gala dinner with a lit stage, LED screens and set tables", place: "Dubai", cat: "Corporate", image: corpGalaBallroom },
    { t: "Floral Wedding Mandap", slug: "floral-wedding-mandap-dubai", alt: "Round outdoor wedding mandap topped with pink, white and blue flowers", place: "Dubai", cat: "Weddings", image: wedMandap },
    { t: "International Conference", slug: "aida-dermatology-conference-abu-dhabi", alt: "Conference delegates facing a wide LED screen in a purple-lit hall", place: "Abu Dhabi", cat: "Corporate", image: corpConferenceAida },
    { t: "Marble Aisle Wedding", slug: "marble-aisle-wedding-dubai", alt: "White wedding aisle lined with flowers leading to a floral stage", place: "Dubai", cat: "Weddings", image: wedMarbleAisle },
    { t: "Carnival Showgirls", alt: "Four showgirls in red feathered costumes and silver headdresses", place: "Dubai", cat: "Entertainment", image: entShowgirls },
    { t: "Corporate Awards Gala", slug: "corporate-awards-gala-dubai", alt: "Awards gala ballroom with gold light beams over the stage", place: "Dubai", cat: "Corporate", image: corpGalaAwards },
    { t: "Blush Floral Stage", slug: "blush-floral-wedding-stage-dubai", alt: "Blush wedding stage with arched panels, pink flowers and a cream sofa", place: "Dubai", cat: "Weddings", image: wedBlushStage },
    { t: "Silver Dance Performers", alt: "Four dancers in silver costumes at an event entrance", place: "Dubai", cat: "Entertainment", image: entDancers },
    { t: "Grand Ballroom Wedding", slug: "grand-ballroom-wedding-dubai", alt: "Ballroom wedding stage with shell-shaped panels and a white walkway", place: "Dubai", cat: "Weddings", image: wedBallroom },
    { t: "Emirates NBD Summit", slug: "emirates-nbd-summit-dubai", alt: "Emirates NBD branded stage with a Dubai skyline screen and rows of chairs", place: "Dubai", cat: "Corporate", image: corpEmiratesNbd },
    { t: "WION Global Summit", slug: "wion-global-summit-2020-dubai", alt: "WION Global Summit 2020 stage with panel chairs and a curved screen", place: "Dubai", cat: "Corporate", image: corpWionSummit },
    { t: "Live Orchestra Gala", slug: "live-orchestra-sharjah", alt: "Orchestra performing on stage in front of a wide LED screen", place: "Sharjah", cat: "Corporate", image: corpOrchestra },
];

export const PORTFOLIO_FILTERS = ["All", "Corporate", "Weddings", "Entertainment"] as const;

export const SERVICE_HERO_IMAGES = {
    corporate: corpGalaBallroom,
    weddings: wedMarbleAisle,
    entertainment: entDancers,
    portfolio: corpGalaAwards,
} as const;
