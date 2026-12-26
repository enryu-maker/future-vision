import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand, EditorialHeading, Hairline, SectionLabel } from "@/components/luxury";
import { PageHero } from "@/components/page-hero";
import { PageSchema } from "@/components/structured-data";
import { ParallaxReveal } from "@/components/parallax";
import { ParallaxSideImage } from "@/components/parallax-side-image";
import aboutHero from "@/assets/about-hero.jpg";
import founderImg from "@/assets/founder-sumeet-bhandari.jpg";
import philosophyImg from "@/assets/portfolio/portfolio-wedding-mandap.png";
import { FOUNDER, SITE } from "@/data/contact";
import { pageMetadata } from "@/data/seo";

const aboutSeo = pageMetadata({
  title: "Event Planning, Conference and Production Company Dubai UAE",
  description:
    "Future Vision is an event planning and production company in Dubai UAE, organizing conferences, corporate events and complete event production services.",
  path: "/about",
});

export const metadata: Metadata = {
  ...aboutSeo,
  title: {
    absolute: "Event Planning, Conference and Production Company Dubai UAE",
  },
  keywords: [
    "Event Planning Company in Dubai",
    "Conference Organizers in Dubai",
    "Event Production Company in Dubai UAE",
  ],
  alternates: {
    ...aboutSeo.alternates,
    languages: {
      "en-AE": "https://www.futurevision.ae/about",
      "x-default": "https://www.futurevision.ae/about",
    },
  },
};


const STATS = [
    { t: "20+ Years", c: "Experience in corporate events, weddings, and entertainment across the UAE and Middle East." },
    { t: "1,000+ Events", c: "Staff parties, product launches, exhibitions, and multi-day weddings successfully managed." },
    { t: "500+ Clients", c: "Companies, couples and families who have trusted us with their events." },
    { t: "3 Offices", c: "Local teams in Dubai, Sharjah and Abu Dhabi, serving events across the UAE." },
];

const FOUNDER_STORY = [
    "Originally from Mumbai, India, I have proudly called the UAE home for the past 30 years. Two decades ago, I founded Future Vision Events & Weddings out of a pure passion for live entertainment, seamless corporate event production, and bespoke wedding decor.",
    "For me, this business has never been about chasing profits, it is about the joy of bringing a creative vision to life. Over the last 20 years we have grown across Dubai, Sharjah and Abu Dhabi, yet my core philosophy remains unchanged: there is no greater reward than watching an idea transform into an unforgettable experience and seeing the genuine happiness on our clients' faces.",
    "Whether you are planning a high-profile corporate gathering or a dream luxury wedding, my team and I would love to bring your vision to life. Get in touch with us today to start planning your next event.",
];

const PROCESS = [
    { t: "Visualization", c: "Visualize the event theme, idea, or motif for the party or occasion." },
    { t: "Realization", c: "Realistic budgeting and time frame planning for the event or project." },
    { t: "Implementation", c: "Create the plan in full detail — from concepts to tangible decorations." },
    { t: "Execution", c: "Execute the plan at full scale, always paying attention to details." },
];

export default function AboutPage() {
    return (
        <>
            <PageSchema name="About" path="/about" />
            <PageHero
                eyebrow="About Us"
                title={<> <em className="not-italic text-orange-500">Event planners in Dubai, UAE</em></>}
                intro="For over 20 years, Future Vision has planned and produced corporate events, weddings and live entertainment from its offices in Dubai, Sharjah and Abu Dhabi."
                image={aboutHero}
            />

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-12 items-center">
                    <div className="lg:col-span-5">
                        <ParallaxSideImage src={philosophyImg.src} alt="Round outdoor wedding mandap topped with pink, white and blue flowers" />
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <SectionLabel index="I" label="Who We Are" />
                        <EditorialHeading className="mt-8">Full-service event management.</EditorialHeading>
                        <div className="mt-8 text-muted-foreground leading-[1.85] space-y-5 text-base">
                            <p>
                                We believe memorable events happen when creative design meets reliable logistics. Future Vision works with clients from concept development, venue selection, and technical planning through to managing the actual event production.
                            </p>
                            <p>
                                For corporate events this includes travel, sound, light, stage setup, translation equipment, and exhibition stands. We also organize Arabic, Indian, and Western weddings with live entertainment — magicians, clowns, jugglers, and mascots.
                            </p>
                            <p className="font-display text-xl sm:text-2xl italic text-orange-500 pt-2">&mdash; {SITE.motto}</p>
                        </div>
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-12 items-center">
                    <div>
                        <SectionLabel index="II" label="Meet the Founder" />
                        <EditorialHeading className="mt-8">{FOUNDER}</EditorialHeading>
                        <div className="mt-8 text-muted-foreground leading-[1.85] space-y-5 text-base">
                            {FOUNDER_STORY.map((p) => <p key={p}>{p}</p>)}
                        </div>
                    </div>
                    <Image
                        src={founderImg}
                        alt={`${FOUNDER}, founder of ${SITE.name}, seated at an office desk`}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="h-auto w-full rounded-xl"
                    />
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="III" label="By the Numbers" />
                    <EditorialHeading className="mt-8 max-w-xl">Trusted across the UAE.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
                        {STATS.map((v, i) => (
                            <div key={v.t} className="bg-surface p-8 lg:p-10 flex flex-col">
                                <span className="font-display text-3xl sm:text-2xl text-orange-500">{String(i + 1).padStart(2, "0")}</span>
                                <Hairline className="mt-6 w-10!" />
                                <h3 className="mt-6 font-display text-2xl lg:text-3xl text-cream">{v.t}</h3>
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed flex-grow">{v.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface-2 py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="IV" label="Our Process" />
                    <EditorialHeading className="mt-8 max-w-xl">Four stages to every event.</EditorialHeading>
                    <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed text-base">
                        Careful planning is the secret to a successful event. We work closely with clients from concept through to the final guest departure.
                    </p>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
                        {PROCESS.map((p, i) => (
                            <div key={p.t} className="bg-surface-2 p-8 lg:p-10">
                                <span className="font-display text-3xl sm:text-2xl text-orange-500">{String(i + 1).padStart(2, "0")}</span>
                                <Hairline className="mt-6 w-10!" />
                                <h3 className="mt-6 font-display text-2xl lg:text-3xl text-cream">{p.t}</h3>
                                <p className="mt-4 text-base sm:text-sm text-muted-foreground leading-relaxed">{p.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-32">
                <div className="mx-auto max-w-3xl px-6 text-center">
                    <SectionLabel label="Our Promise" />
                    <p className="mt-8 font-display text-3xl sm:text-4xl lg:text-5xl font-light italic text-orange-500 leading-snug tracking-tight">
                        {SITE.motto}
                    </p>
                    <p className="mt-6 text-muted-foreground text-sm">
                        Dubai &middot; Sharjah &middot; Abu Dhabi, UAE
                    </p>
                </div>
            </ParallaxReveal>

            <ContactBand />
        </>
    );
}
