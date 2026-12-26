import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand, EditorialHeading, Hairline, SectionLabel } from "@/components/luxury";
import { GalleryCard } from "@/components/gallery-card";
import { OfficeMap } from "@/components/office-map";
import { PageHero } from "@/components/page-hero";
import { FaqSection } from "@/components/faq-section";
import { PageSchema } from "@/components/structured-data";
import { ParallaxReveal } from "@/components/parallax";
import { CITIES } from "@/data/cities";
import { OFFICES, PHONES, SITE } from "@/data/contact";
import { PORTFOLIO_ITEMS, eventHref } from "@/data/portfolio";
import { pageMetadata } from "@/data/seo";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return OFFICES.map(({ slug }) => ({ city: slug }));
}

async function getCity(params: Props["params"]) {
    const { city } = await params;
    const office = OFFICES.find((o) => o.slug === city);
    if (!office) notFound();
    return { office, content: CITIES[office.slug] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { office, content } = await getCity(params);
    return pageMetadata({ title: content.title, description: content.description, path: `/${office.slug}` });
}

export default async function CityPage({ params }: Props) {
    const { office, content } = await getCity(params);
    const events = PORTFOLIO_ITEMS.filter((i) => i.slug && i.place === office.city).slice(0, 6);

    return (
        <>
            <PageSchema name={`${office.city} Office`} path={`/${office.slug}`} faqs={content.faqs} />
            <PageHero
                eyebrow={`${office.city} Office`}
                title={content.h1}
                intro={content.intro}
                image={content.image}
            />

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="I" label="Services" />
                    <EditorialHeading className="mt-8">What we do in {office.city}.</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
                        {content.services.map((s) => (
                            <div key={s.t} className="bg-surface p-8 lg:p-10">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">
                                    <Link href={s.href} className="hover:text-orange-400 transition-colors">{s.t}</Link>
                                </h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base text-muted-foreground leading-relaxed">{s.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="II" label="Our Work" />
                    <EditorialHeading className="mt-8">Events in {office.city}.</EditorialHeading>
                    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
                        {events.map((e) => (
                            <GalleryCard key={e.t} src={e.image.src} alt={e.alt} eyebrow={e.cat} title={e.t} subtitle={e.place} href={eventHref(e)} />
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="III" label="Local Guide" />
                    <EditorialHeading className="mt-8">Choosing a venue in {office.city}.</EditorialHeading>
                    <p className="mt-6 max-w-3xl text-base text-muted-foreground leading-[1.85]">{content.venuesIntro}</p>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
                        {content.venues.map((v) => (
                            <div key={v.t} className="bg-surface p-8 lg:p-10">
                                <h3 className="font-display text-2xl lg:text-3xl text-orange-500">{v.t}</h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base text-muted-foreground leading-relaxed">{v.c}</p>
                            </div>
                        ))}
                    </div>
                    <h3 className="mt-16 font-display text-2xl lg:text-3xl text-cream">Permits and planning</h3>
                    <div className="mt-4 max-w-3xl space-y-5 text-base text-muted-foreground leading-[1.85]">
                        {content.planning.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:px-12">
                    <div>
                        <SectionLabel index="IV" label="Visit Us" />
                        <EditorialHeading className="mt-8">Our {office.city} office.</EditorialHeading>
                        <address className="mt-8 space-y-3 not-italic text-base text-muted-foreground leading-relaxed">
                            <p className="text-cream font-medium">{SITE.name}</p>
                            <p>{office.address}</p>
                            <p><a href={`tel:${PHONES[0].tel}`} className="hover:text-orange-500 transition-colors">{PHONES[0].display}</a></p>
                            <p><a href={`mailto:${SITE.email}`} className="hover:text-orange-500 transition-colors">{SITE.email}</a></p>
                            <p><a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className="text-orange-500 underline underline-offset-4 hover:text-orange-400 transition-colors">Directions and reviews on Google Maps</a></p>
                        </address>
                    </div>
                    <OfficeMap office={office} />
                </div>
            </ParallaxReveal>

            <FaqSection index="V" faqs={content.faqs} />

            <ContactBand city={office.city} />
        </>
    );
}
