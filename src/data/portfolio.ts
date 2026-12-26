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

export const PORTFOLIO_ITEMS = [
    { t: "Corporate Gala Ballroom", alt: "Ballroom gala dinner with a lit stage, LED screens and set tables", place: "Dubai", cat: "Corporate" as const, image: corpGalaBallroom },
    { t: "Floral Wedding Mandap", alt: "Round outdoor wedding mandap topped with pink, white and blue flowers", place: "Dubai", cat: "Weddings" as const, image: wedMandap },
    { t: "International Conference", alt: "Conference delegates facing a wide LED screen in a purple-lit hall", place: "Abu Dhabi", cat: "Corporate" as const, image: corpConferenceAida },
    { t: "Marble Aisle Wedding", alt: "White wedding aisle lined with flowers leading to a floral stage", place: "Dubai", cat: "Weddings" as const, image: wedMarbleAisle },
    { t: "Carnival Showgirls", alt: "Four showgirls in red feathered costumes and silver headdresses", place: "Dubai", cat: "Entertainment" as const, image: entShowgirls },
    { t: "Corporate Awards Gala", alt: "Awards gala ballroom with gold light beams over the stage", place: "Dubai", cat: "Corporate" as const, image: corpGalaAwards },
    { t: "Blush Floral Stage", alt: "Blush wedding stage with arched panels, pink flowers and a cream sofa", place: "Dubai", cat: "Weddings" as const, image: wedBlushStage },
    { t: "Silver Dance Performers", alt: "Four dancers in silver costumes at an event entrance", place: "Dubai", cat: "Entertainment" as const, image: entDancers },
    { t: "Grand Ballroom Wedding", alt: "Ballroom wedding stage with shell-shaped panels and a white walkway", place: "Dubai", cat: "Weddings" as const, image: wedBallroom },
    { t: "Emirates NBD Summit", alt: "Emirates NBD branded stage with a Dubai skyline screen and rows of chairs", place: "Dubai", cat: "Corporate" as const, image: corpEmiratesNbd },
    { t: "WION Global Summit", alt: "WION Global Summit 2020 stage with panel chairs and a curved screen", place: "Dubai", cat: "Corporate" as const, image: corpWionSummit },
    { t: "Live Orchestra Gala", alt: "Orchestra performing on stage in front of a wide LED screen", place: "Sharjah", cat: "Corporate" as const, image: corpOrchestra },
] as const;

export const PORTFOLIO_FILTERS = ["All", "Corporate", "Weddings", "Entertainment"] as const;

export const SERVICE_HERO_IMAGES = {
    corporate: corpGalaBallroom,
    weddings: wedMarbleAisle,
    entertainment: entDancers,
    portfolio: corpGalaAwards,
} as const;
