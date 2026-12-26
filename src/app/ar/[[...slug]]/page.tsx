import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/faq-section";
import { EditorialHeading, GoldButton, Hairline, SectionLabel } from "@/components/luxury";
import { OfficeMap } from "@/components/office-map";
import { PageHero } from "@/components/page-hero";
import { ParallaxReveal } from "@/components/parallax";
import { PageSchema } from "@/components/structured-data";
import { WHATSAPP_URL } from "@/components/whatsapp-button";
import { AR, ARABIC_PAGES } from "@/data/arabic";
import { OFFICES, PHONES, SITE } from "@/data/contact";
import { ARABIC_PATHS, arabicPath, pageMetadata } from "@/data/seo";

type Props = { params: Promise<{ slug?: string[] }> };

const linkCls = "text-orange-500 underline underline-offset-4 hover:text-orange-400 transition-colors";

export const dynamicParams = false;

export function generateStaticParams() {
    return ARABIC_PATHS.map((path) => ({ slug: path.split("/").filter(Boolean) }));
}

async function getPage(params: Props["params"]) {
    const { slug = [] } = await params;
    const path = `/${slug.join("/")}`;
    return { path, page: ARABIC_PAGES[path] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { path, page } = await getPage(params);
    return pageMetadata({ title: page.title, description: page.description, path, lang: "ar" });
}

export default async function ArabicPage({ params }: Props) {
    const { path, page } = await getPage(params);
    const office = OFFICES.find((o) => o.slug === page.office?.slug);

    return (
        <>
            {path !== "/" && (
                <PageSchema name={page.label} path={arabicPath(path)} home={{ name: AR.home, path: "/ar" }} faqs={page.faqs} />
            )}
            <PageHero eyebrow={AR.siteName} title={page.h1} intro={page.intro} image={page.image} />

            <ParallaxReveal as="section" className="bg-surface py-28">
                <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:px-12">
                    <EditorialHeading>{page.heading}</EditorialHeading>
                    <div className="space-y-5 text-base text-muted-foreground leading-[1.95]">
                        {page.body.map((p) => <p key={p}>{p}</p>)}
                        {!office && (
                            <p>
                                تواصلوا مع أقرب مكتب إليكم:{" "}
                                {OFFICES.map((o, i) => (
                                    <span key={o.slug}>
                                        {i > 0 && "، "}
                                        <Link href={`/ar/${o.slug}`} className={linkCls}>{ARABIC_PAGES[`/${o.slug}`].h1}</Link>
                                    </span>
                                ))}
                                .
                            </p>
                        )}
                    </div>
                </div>
            </ParallaxReveal>

            <ParallaxReveal as="section" className="bg-background py-28">
                <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                    <EditorialHeading>{page.servicesHeading}</EditorialHeading>
                    <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
                        {page.services.map((s) => (
                            <div key={s.t} className="bg-background p-8 lg:p-10">
                                <h3 className="text-2xl text-orange-500">
                                    {s.href ? <Link href={s.href} className="hover:text-orange-400 transition-colors">{s.t}</Link> : s.t}
                                </h3>
                                <Hairline className="mt-4 w-10!" />
                                <p className="mt-4 text-base text-muted-foreground leading-relaxed">{s.c}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxReveal>

            {office && page.office && (
                <ParallaxReveal as="section" className="bg-surface py-28">
                    <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:px-12">
                        <div>
                            <EditorialHeading>زوروا مكتبنا</EditorialHeading>
                            <address className="mt-8 space-y-3 not-italic text-base text-muted-foreground leading-relaxed">
                                <p>{page.office.address}</p>
                                <p><a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>الاتجاهات والتقييمات على خرائط Google</a></p>
                            </address>
                        </div>
                        <OfficeMap office={office} title={`خريطة مكتب فيوتشر فيجن في ${page.label}`} />
                    </div>
                </ParallaxReveal>
            )}

            <FaqSection faqs={page.faqs} label="الأسئلة الشائعة" heading="أسئلة يطرحها عملاؤنا" />

            <section className="bg-surface py-28 text-center">
                <div className="mx-auto max-w-3xl px-6">
                    <SectionLabel label="تواصل معنا" className="justify-center" />
                    <EditorialHeading className="mt-8">لنبدأ التخطيط لمناسبتك</EditorialHeading>
                    <p className="mt-6 text-base text-muted-foreground leading-relaxed">أخبرنا بنوع المناسبة وتاريخها ومكانها، وسيرد عليك فريقنا خلال يوم عمل واحد.</p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <GoldButton href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="solid">واتساب</GoldButton>
                        <GoldButton href={`tel:${PHONES[0].tel}`} variant="solid"><span dir="ltr">{PHONES[0].display}</span></GoldButton>
                        <GoldButton href={`mailto:${SITE.email}`} variant="solid">البريد الإلكتروني</GoldButton>
                    </div>
                </div>
            </section>
        </>
    );
}
