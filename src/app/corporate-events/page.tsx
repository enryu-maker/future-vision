import type { Metadata } from "next";
import { ContactBand, EditorialHeading, Hairline, SectionLabel } from "@/components/luxury";
import { PageHero } from "@/components/page-hero";
import { FaqSection } from "@/components/faq-section";
import { PageSchema } from "@/components/structured-data";
import { GalleryCard } from "@/components/gallery-card";
import { ParallaxReveal } from "@/components/parallax";
import { PORTFOLIO_ITEMS, SERVICE_HERO_IMAGES } from "@/data/portfolio";
import { pageMetadata } from "@/data/seo";

const heroImg = SERVICE_HERO_IMAGES.corporate;

const corporateSeo = pageMetadata({
  title: "Gala Dinner, Award Ceremony & Product Launch Company Dubai",
  description:
    "Corporate gala dinner and award ceremony organizers in Dubai offering product launches, conferences, event planning and full production across the UAE.",
  path: "/corporate-events",
});

export const metadata: Metadata = {
  ...corporateSeo,
  title: {
    absolute: "Gala Dinner, Award Ceremony & Product Launch Company Dubai",
  },
  keywords: [
    "Corporate Gala Dinner Organizer in Dubai",
    "Award Ceremony organizers in Dubai",
    "Product Launch Company in Dubai",
  ],
  alternates: {
    ...corporateSeo.alternates,
    languages: {
      "en-AE": "https://www.futurevision.ae/corporate-events",
      "x-default": "https://www.futurevision.ae/corporate-events",
    },
  },
};


const TYPES = [
    { t: "Annual Staff Parties", c: "Theme-driven celebrations for employees — holiday gatherings, milestone recognition, and annual corporate events across Dubai." },
    { t: "Team Building Events", c: "Outdoor programmes and team activities designed to strengthen bonds between employees and departments." },
    { t: "Gala Dinners", c: "Black-tie galas, award ceremonies, and VIP evenings with full creative direction and entertainment." },
    { t: "Product Launches", c: "Press previews, brand activations, and launch parties with creative staging, AV, and guest management." },
    { t: "Exhibition Stands", c: "Custom-built stands and branded environments that help you stand out at trade shows across the UAE." },
    { t: "Conferences", c: "Conferences and business meetings with the travel, translation equipment, sound, lighting and staging all arranged for you." },
    { t: "Desert & Dhow Events", c: "Authentic desert experiences and dhow celebrations with full production, catering, and entertainment." },
];

const PROCESS = [
    { n: "01", t: "Brief", c: "Discovery session to understand your objectives, budget, and event requirements." },
    { n: "02", t: "Plan", c: "Realistic budgeting, timeline planning, and vendor selection aligned with your goals." },
    { n: "03", t: "Build", c: "Full detail production — staging, décor, logistics, and technical setup." },
    { n: "04", t: "Deliver", c: "Flawless on-the-day execution with attention to every detail." },
];

const HIGHLIGHTS = [
    { t: "Celebrations", c: "Staff parties, anniversaries and award evenings that mark the milestones your team has earned." },
    { t: "Meetings", c: "Product launches, success parties, and professional gatherings planned for maximum impact." },
    { t: "Full Production", c: "Sound, light, stage, translation equipment, travel, and exhibition stands under one roof." },
];

const FAQS = [
    {
        q: "What types of events does Future Vision manage?",
        a: "We manage corporate events (conferences, product launches, gala dinners, exhibitions, and team building), weddings (Arabic, Indian, and Western), and entertainment bookings (live bands, DJs, musicians, dancers, and performers) across Dubai and the wider UAE.",
    },
    {
        q: "How far in advance should I start planning?",
        a: "Since venue booking and production both take time, it's best to start as early as possible — particularly for large-scale conferences, exhibitions, or weddings with custom décor. Reach out early and we can help map out a realistic timeline.",
    },
    {
        q: "Do you work outside Dubai?",
        a: "Yes. Alongside our Dubai office, we also have offices in Sharjah and Abu Dhabi, and produce events across the UAE.",
    },
];

const FEATURED = PORTFOLIO_ITEMS.filter((p) => p.cat === "Corporate");

export default function CorporatePage() {
    return (
        <>
            <PageSchema
                name="Corporate Events"
                path="/corporate-events"
                service={{ type: "Corporate event management", description: "Planning and production of conferences, product launches, exhibitions, gala dinners and staff events across the UAE." }}
                faqs={FAQS}
            />

            <PageHero
                eyebrow="Corporate Events"
                title={<>Corporate event management company in <em className="not-italic text-orange-500">Dubai</em>, UAE</>}
                intro="We plan and produce conferences, product launches, exhibitions and gala dinners across Dubai, Abu Dhabi and Sharjah, from the first concept to the final guest departure."
                hue="neutral"
                image={heroImg}
            />

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
                    <div className="lg:col-span-5">
                        <SectionLabel index="I" label="About" />
                        <EditorialHeading className="mt-8">One team from concept to show day.</EditorialHeading>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7 text-muted-foreground leading-[1.85] space-y-5 text-base">
                        <p>
                            For over 20 years, Future Vision has helped companies across the UAE run events that reflect well on their brand, whether that is a board-level meeting or a multi-day conference.
                        </p>
                        <p>
                            We work with clients from concept development and venue selection through technical planning to managing the actual event production — including travel, sound, light, stage setup, translation equipment, and exhibition stands.
                        </p>
                        <p className="font-display text-2xl sm:text-3xl italic text-orange-500">
                           Creating premium events
                        </p>
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="II" label="Event Types" />
                    <EditorialHeading className="mt-8 max-w-xl">Corporate events we produce.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
                        {TYPES.map((x) => (
                            <div key={x.t} className="bg-background p-8 lg:p-10 flex flex-col">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{x.t}</h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed flex-grow">{x.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface-2 py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="III" label="Why Us" />
                    <EditorialHeading className="mt-8">Corporate event planners you can trust.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-3">
                        {HIGHLIGHTS.map((h) => (
                            <div key={h.t} className="bg-surface-2 p-8 lg:p-10 flex flex-col">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{h.t}</h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed flex-grow">{h.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="IV" label="Portfolio" />
                    <EditorialHeading className="mt-8">Recent corporate work.</EditorialHeading>
                    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5">
                        {FEATURED.map((f) => (
                            <GalleryCard
                                key={f.t}
                                src={f.image.src}
                                alt={f.alt}
                                eyebrow={`Corporate · ${f.place}`}
                                title={f.t}
                            />
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="V" label="Process" />
                    <EditorialHeading className="mt-8">Four stages to success.</EditorialHeading>
                    <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed text-base">
                        Careful planning is the secret to a successful event. We work closely with clients from concept through to the final guest departure.
                    </p>
                    <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                        {PROCESS.map((p) => (
                            <div key={p.n}>
                                <span className="font-display text-4xl sm:text-3xl text-orange-500">{p.n}</span>
                                <Hairline className="mt-5 w-10!" />
                                <h3 className="mt-5 font-display text-2xl sm:text-xl text-orange-500">{p.t}</h3>
                                <p className="mt-3 text-base sm:text-sm text-muted-foreground leading-relaxed">{p.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <FaqSection index="VI" faqs={FAQS} />

            <ContactBand />
        </>
    );
}
