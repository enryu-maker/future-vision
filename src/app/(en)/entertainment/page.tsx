import type { Metadata } from "next";
import { ContactBand, EditorialHeading, Hairline, SectionLabel } from "@/components/luxury";
import { BranchLinks } from "@/components/branch-links";
import { PageHero } from "@/components/page-hero";
import { FaqSection } from "@/components/faq-section";
import { PageSchema } from "@/components/structured-data";
import { GalleryCard } from "@/components/gallery-card";
import { ParallaxReveal } from "@/components/parallax";
import { eventHref, PORTFOLIO_ITEMS, SERVICE_HERO_IMAGES } from "@/data/portfolio";
import { pageMetadata } from "@/data/seo";

const heroImg = SERVICE_HERO_IMAGES.entertainment;

const entertainmentSeo = pageMetadata({
  title: "Entertainment Agency & Party Planners in Dubai UAE",
  description:
    "Entertainment agency and party planners in Dubai UAE offering DJs, live bands, dancers, musicians, performers and entertainment for memorable events.",
  path: "/entertainment",
});

export const metadata: Metadata = {
  ...entertainmentSeo,
  title: { absolute: "Entertainment Agency & Party Planners in Dubai UAE" },
  keywords: ["Entertainment Agency in Dubai UAE", "Party planners in Dubai"],
};

const CATEGORIES = [
    {
        t: "Dance Shows",
        c: "Talented performers in Ballroom, Acrobatic, Arabian, and Indian styles — groups of two to eight for any occasion.",
    },
    {
        t: "Entertainers",
        c: "Musicians, DJs, MC's, hostesses, and models for corporate events, weddings, and private parties.",
    },
    {
        t: "Magic & Illusion",
        c: "Close-up and table magicians available for children's parties, weddings, and corporate events.",
    },
];

const DANCE_STYLES = [
    { t: "Latin American", c: "Salsa, Tango, Samba, and Columbian dance performances." },
    { t: "Indian & Arabic", c: "Bollywood, Belly Dancers, Arabic Dancers, and Indian Classical." },
    { t: "Western", c: "Broadway, Can-Can, and Hawaiian dance styles." },
];

const ENTERTAINMENT_ACTS = [
    "Live Bands",
    "DJ's",
    "Violinist",
    "Pianist",
    "Guitarist",
    "Harpist",
    "Saxophone Players",
    "Master of Ceremony",
    "Hostesses & Models",
    "Human Statues",
    "Fire Shows",
    "Laser Shows",
    "Close-up Magicians",
];

const FAQS = [
    { q: "What entertainment can I book for an event in Dubai?", a: "You can book live bands, DJs, musicians, dance shows, magicians, fire and laser shows, human statues, hostesses and a master of ceremony, all through one team." },
    { q: "Do you provide sound, lighting and staging for performers?", a: "Yes. We supply the sound, lighting and staging each act needs, and manage them on the day." },
    { q: "How do I choose the right entertainment for my event?", a: "Tell us your theme, venue and audience, and we will suggest performers to suit. A violinist works well at a formal corporate dinner, while a live band or DJ suits a party." },
    { q: "How much does event entertainment cost in Dubai?", a: "The cost depends on the act, the length of the performance, the venue and the sound and staging it needs. Share your date and budget and we will suggest options that fit." },
    { q: "Do you arrange entertainment outside Dubai?", a: "Yes. We have offices in Dubai, Sharjah and Abu Dhabi, and arrange entertainment for events across the UAE." },
];

const FEATURED = PORTFOLIO_ITEMS.filter((p) => p.cat === "Entertainment");

export default function EntertainmentPage() {
    return (
        <>
            <PageSchema
                name="Entertainment"
                path="/entertainment"
                service={{ type: "Event entertainment booking", description: "Live bands, DJs, dancers, musicians, magicians and performers for corporate events, weddings and private parties across the UAE." }}
                faqs={FAQS}
            />
            <PageHero
                eyebrow="Entertainment"
                title={<>Live entertainment in <em className="not-italic text-orange-500">Dubai</em></>}
                intro="We book live bands, DJs, dancers, musicians and magicians for corporate events, weddings and private parties across the UAE."
                hue="deep"
                image={heroImg}
            />

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="I" label="Categories" />
                    <EditorialHeading className="mt-8 max-w-xl">Live performance for every occasion.</EditorialHeading>
                    <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed text-base">
                        Tell us your theme, venue and audience, and we will suggest performers to suit, along with the sound, lighting and staging they need.
                    </p>
                    <BranchLinks service="entertainment teams" className="mt-4 max-w-2xl text-muted-foreground leading-relaxed text-base" />
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-3">
                        {CATEGORIES.map((c) => (
                            <div key={c.t} className="bg-surface p-8 lg:p-10 flex flex-col">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{c.t}</h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed flex-grow">{c.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="II" label="Dance Shows" />
                    <EditorialHeading className="mt-8">Styles we perform.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-3">
                        {DANCE_STYLES.map((d) => (
                            <div key={d.t} className="bg-background p-8 lg:p-10">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{d.t}</h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed">{d.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface-2 py-28">
                <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
                    <div className="lg:col-span-5">
                        <SectionLabel index="III" label="Entertainers" />
                        <EditorialHeading className="mt-8">Musicians, DJs &amp; more.</EditorialHeading>
                        <p className="mt-6 text-muted-foreground leading-relaxed text-base">
                            From elegant violinists for formal corporate events to live bands and DJs for parties — good music is the life of any event.
                        </p>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <div className="grid gap-px bg-border sm:grid-cols-2">
                            {ENTERTAINMENT_ACTS.map((act) => (
                                <div key={act} className="bg-surface-2 p-5">
                                    <p className="text-sm text-orange-500">{act}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="IV" label="Portfolio" />
                    <EditorialHeading className="mt-8">Entertainment in action.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-3">
                        {FEATURED.map((f) => (
                            <GalleryCard
                                key={f.t}
                                src={f.image.src}
                                alt={f.alt}
                                eyebrow={`Entertainment · ${f.place}`}
                                title={f.t}
                                href={eventHref(f)}
                            />
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <FaqSection index="V" faqs={FAQS} />

            <ContactBand />
        </>
    );
}
