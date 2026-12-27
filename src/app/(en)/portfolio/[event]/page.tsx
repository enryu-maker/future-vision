import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryCard } from "@/components/gallery-card";
import { ContactBand, EditorialHeading, SectionLabel } from "@/components/luxury";
import { PageHero } from "@/components/page-hero";
import { ParallaxReveal } from "@/components/parallax";
import { PageSchema } from "@/components/structured-data";
import { OFFICES } from "@/data/contact";
import { EVENTS } from "@/data/events";
import { PORTFOLIO_ITEMS, eventHref } from "@/data/portfolio";
import { pageMetadata } from "@/data/seo";

type Props = { params: Promise<{ event: string }> };

const SERVICES = {
    Corporate: { href: "/corporate-events", label: "corporate event planning" },
    Weddings: { href: "/weddings", label: "wedding planning" },
    Entertainment: { href: "/entertainment", label: "live entertainment" },
};

const linkCls = "text-orange-500 underline underline-offset-4 hover:text-orange-400 transition-colors";

export const dynamicParams = false;

export function generateStaticParams() {
    return PORTFOLIO_ITEMS.flatMap(({ slug }) => (slug ? [{ event: slug }] : []));
}

async function getEvent(params: Props["params"]) {
    const { event } = await params;
    const item = PORTFOLIO_ITEMS.find((i) => i.slug === event);
    if (!item) notFound();
    return { item, content: EVENTS[event], path: `/portfolio/${event}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { item, content, path } = await getEvent(params);
    const seo = pageMetadata({ title: content.title, description: content.description, path });
    const { src, width, height } = item.image;
    const images = [{ url: src, width, height, alt: item.alt }];
    return { ...seo, openGraph: { ...seo.openGraph, images }, twitter: { ...seo.twitter, images } };
}

export default async function EventPage({ params }: Props) {
    const { item, content, path } = await getEvent(params);
    const service = SERVICES[item.cat];
    const office = OFFICES.find((o) => o.city === item.place)!;
    const related = PORTFOLIO_ITEMS.filter((i) => i.slug && i.cat === item.cat && i !== item).slice(0, 3);

    return (
        <>
            <PageSchema name={content.h1} path={path} parent={{ name: "Portfolio", path: "/portfolio" }} />
            <PageHero eyebrow={`${item.cat} · ${item.place}`} title={content.h1} intro={content.intro} />

            <ParallaxReveal as="section" className="bg-surface py-20 sm:py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    {/* Whole photo, uncropped: it is the evidence for the text below. */}
                    <Image
                        src={item.image}
                        alt={item.alt}
                        sizes="(min-width: 1024px) 1024px, 100vw"
                        className="mx-auto h-auto max-h-[85svh] w-auto max-w-full rounded-xl"
                    />
                    <div className="mt-16 grid gap-16 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <SectionLabel index="I" label="At a glance" />
                            <dl className="mt-8 space-y-6">
                                {content.facts.map(([label, value]) => (
                                    <div key={label} className="border-b border-border pb-6">
                                        <dt className="text-sm text-muted-foreground">{label}</dt>
                                        <dd className="mt-1 text-base font-medium text-cream">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="lg:col-span-7 lg:col-start-6">
                            <SectionLabel index="II" label="The event" />
                            <EditorialHeading className="mt-8">How it came together.</EditorialHeading>
                            <div className="mt-8 space-y-5 text-base text-muted-foreground leading-[1.85]">
                                {content.story.map((p) => <p key={p}>{p}</p>)}
                            </div>
                            <h3 className="mt-12 font-display text-2xl lg:text-3xl text-orange-500">Planning something similar?</h3>
                            <div className="mt-4 space-y-5 text-base text-muted-foreground leading-[1.85]">
                                <p>{content.tip}</p>
                                <p>
                                    Read more about our <Link href={service.href} className={linkCls}>{service.label}</Link>, or
                                    talk to our <Link href={`/${office.slug}`} className={linkCls}>event planners in {office.city}</Link>.
                                </p>
                            </div>
                        </div>
                    </div>
                    {content.photos && (
                        <div className="mt-16 grid items-start gap-5 sm:grid-cols-2">
                            {content.photos.map((photo) => (
                                <Image key={photo.image.src} src={photo.image} alt={photo.alt} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-xl" />
                            ))}
                        </div>
                    )}
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <SectionLabel index="III" label="Portfolio" />
                    <EditorialHeading className="mt-8">More from our portfolio.</EditorialHeading>
                    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
                        {related.map((r) => (
                            <GalleryCard key={r.t} src={r.image.src} alt={r.alt} eyebrow={r.cat} title={r.t} subtitle={r.place} href={eventHref(r)} />
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            <ContactBand city={item.place} />
        </>
    );
}
