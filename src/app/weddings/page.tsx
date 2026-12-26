import type { Metadata } from "next";
import { ContactBand, EditorialHeading, Hairline, SectionLabel } from "@/components/luxury";
import { PageHero } from "@/components/page-hero";
import { FaqSection } from "@/components/faq-section";
import { PageSchema } from "@/components/structured-data";
import { GalleryCard } from "@/components/gallery-card";
import { ParallaxReveal } from "@/components/parallax";
import { SITE } from "@/data/contact";
import { SERVICE_HERO_IMAGES, PORTFOLIO_ITEMS } from "@/data/portfolio";
import { pageMetadata } from "@/data/seo";

const heroImg = SERVICE_HERO_IMAGES.weddings;

const weddingsSeo = pageMetadata({
  title: "Wedding Planners & Indian Destination Weddings in Dubai UAE",
  description:
    "Wedding planners and decorators in Dubai UAE specializing in Indian and destination weddings, with complete planning, décor and celebration management.",
  path: "/weddings",
});

export const metadata: Metadata = {
  ...weddingsSeo,
  title: {
    absolute: "Wedding Planners & Indian Destination Weddings in Dubai UAE",
  },
  keywords: [
    "Wedding Decorators in Dubai",
    "Wedding Planners in Dubai UAE",
    "Indian Wedding Planner in Dubai UAE",
    "Destination Wedding Planner in Dubai UAE",
  ],
  alternates: {
    ...weddingsSeo.alternates,
    languages: {
      "en-AE": "https://www.futurevision.ae/weddings",
      "x-default": "https://www.futurevision.ae/weddings",
    },
  },
};

const TRADITIONS = [
  {
    t: "Arabic Weddings",
    c: "Sacred celebrations honouring Arabic culture — Kosha stage decoration, Zaffa dancers, Arabic coffee, henna designers, and authentic décor.",
    services: ["Kosha / Stage Decoration", "Zaffa Dancers", "Fresh Flower Decoration", "Arabic Coffee", "Henna Designers", "Lady Arabic DJs", "Al Gemat Cooks", "Limousine Service"],
  },
  {
    t: "Indian Weddings",
    c: "Extravagant multi-day celebrations with mandap, doli, palkhi, fresh flower décor, and Bollywood choreography — flawlessly executed within your budget.",
    services: ["Wedding Stage Décor", "Indian Mandap & Jhula", "Doli & Palkhi", "Bollywood Dance Choreographers", "Ladies Sangeet", "Henna Designers", "Dhol Players", "Fresh Flower Decoration"],
  },
  {
    t: "Western Weddings",
    c: "From guest list to bridal car and reception — every detail from the altar to the cake is properly planned and executed.",
    services: ["Stage Set-Up & Decoration", "Fresh Flower Decoration", "Gazebos & Tents", "Photo & Video", "DJ's & MC's", "Limousine Service", "Lights & Sound", "Table Centre Pieces"],
  },
];

const PROCESS = [
  { n: "I", t: "Consultation", c: "We meet with the couple to understand wishes, budget, and timeframe." },
  { n: "II", t: "Proposal", c: "An initial proposal reflecting your ideas and personality within your budget." },
  { n: "III", t: "Production", c: "Invitations, décor, florals, catering, and every detail brought to life." },
  { n: "IV", t: "Celebration", c: "A stress-free wedding day — we handle everything so you can simply enjoy." },
];

const FAQS = [
  { q: "What types of weddings does Future Vision plan?", a: "We plan Arabic, Indian and Western weddings across the UAE. That covers kosha stages and Zaffa dancers, floral mandaps and sangeet nights, and Western ceremonies and receptions." },
  { q: "How much does a wedding planner cost in Dubai?", a: "The cost depends on your guest numbers, venue, décor, entertainment and how many events you are holding. After a first consultation we send a proposal built around your budget." },
  { q: "Can you plan a multi-day Indian wedding in Dubai?", a: "Yes. We handle the mandap, stage décor, fresh flowers, doli and palkhi, dhol players, henna designers, ladies sangeet and Bollywood choreography across all the days of your celebration." },
  { q: "Do you plan destination weddings for families living abroad?", a: "Yes. We plan destination weddings in the UAE, from venue selection and décor to entertainment and airport transfers for your guests." },
  { q: "Do you have your own wedding décor and equipment?", a: "Yes. We run our own warehouse and equipment division, which helps us control quality and keep costs competitive." },
];

const GALLERY = PORTFOLIO_ITEMS.filter((p) => p.cat === "Weddings");

export default function WeddingsPage() {
  return (
    <>
      <PageSchema
        name="Weddings"
        path="/weddings"
        service={{ type: "Wedding planning", description: "Planning, décor, entertainment and coordination for Arabic, Indian and Western weddings across the UAE." }}
        faqs={FAQS}
      />
      <PageHero
        eyebrow="Weddings"
        title={<>Wedding planners in <em className="not-italic text-orange-500">Dubai, UAE</em></>}
        intro="We plan Arabic, Indian and Western weddings around your traditions, style and budget, and take care of everything from stage décor to fresh flowers."
        hue="warm"
        image={heroImg}
      />

      <ParallaxReveal as="section" className="bg-surface py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionLabel index="I" label="About" />
            <EditorialHeading className="mt-8">Your day, beautifully planned.</EditorialHeading>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 text-muted-foreground leading-[1.85] space-y-5 text-base">
            <p>
              For over 20 years, Future Vision has planned weddings across the UAE. We design and build the stage, mandap and floral décor, arrange the entertainment, and coordinate the day so you and your family can enjoy it.
            </p>
            <p>
              Our warehouse and equipment division keeps us cost competitive while ensuring excellent quality — all within your desired budget.
            </p>
            <p className="font-display italic text-orange-500 text-xl">
              Your wedding is something you&apos;ll treasure for the rest of your life.
            </p>
          </div>
        </div>
      </ParallaxReveal>

      <ParallaxReveal as="section" className="bg-background py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionLabel index="II" label="Wedding Types" />
          <EditorialHeading className="mt-8 max-w-xl">Arabic, Indian &amp; Western weddings.</EditorialHeading>
          <div className="mt-16 grid gap-px bg-border lg:grid-cols-3">
            {TRADITIONS.map((s) => (
              <div key={s.t} className="bg-background p-8 lg:p-10 flex flex-col">
                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{s.t}</h3>
                <Hairline className="mt-5 w-12!" />
                <p className="mt-5 text-base sm:text-sm text-muted-foreground leading-relaxed flex-grow">{s.c}</p>
                <ul className="mt-6 space-y-2">
                  {s.services.map((item) => (
                    <li key={item} className="text-base sm:text-sm text-muted-foreground before:mr-2 before:text-orange-500 before:content-['—']">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </ParallaxReveal>

      <ParallaxReveal as="section" className="bg-surface-2 py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionLabel index="III" label="Gallery" />
          <EditorialHeading className="mt-8">Weddings we&apos;ve created.</EditorialHeading>
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((g) => (
              <GalleryCard
                key={g.t}
                src={g.image.src}
                alt={g.alt}
                eyebrow={`Weddings · ${g.place}`}
                title={g.t}
              />
            ))}
          </div>
        </div>
      </ParallaxReveal>

      <ParallaxReveal as="section" className="bg-background py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionLabel index="IV" label="Process" />
          <EditorialHeading className="mt-8">From first meeting to wedding day.</EditorialHeading>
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

      <FaqSection index="V" faqs={FAQS} />

      <ParallaxReveal as="section" className="bg-surface py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="font-display text-[6rem] sm:text-[8rem] leading-none text-orange-500/50">&ldquo;</span>
          <blockquote className="-mt-10 sm:-mt-12 font-display text-3xl sm:text-4xl lg:text-5xl font-light italic text-orange-500 leading-snug tracking-tight">
            {SITE.motto}
          </blockquote>
          <Hairline className="w-16! mx-auto mt-8" />
          <p className="eyebrow mt-4">Future Vision Events &amp; Weddings &middot; Dubai</p>
        </div>
      </ParallaxReveal>

      <ContactBand />
    </>
  );
}
