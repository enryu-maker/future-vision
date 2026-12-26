import { EditorialHeading, SectionLabel } from "./luxury";
import { ParallaxReveal } from "./parallax";

export type Faq = { q: string; a: string };

export function FaqSection({
    index,
    faqs,
    label = "FAQs",
    heading = "Common questions.",
}: {
    index?: string;
    faqs: readonly Faq[];
    label?: string;
    heading?: string;
}) {
    return (
        <ParallaxReveal as="section" className="bg-surface-2 py-28">
            <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
                <SectionLabel index={index} label={label} />
                <EditorialHeading className="mt-8">{heading}</EditorialHeading>
                <div className="mt-12 max-w-4xl space-y-9">
                    {faqs.map((f) => (
                        <div key={f.q}>
                            <h3 className="font-display text-2xl lg:text-3xl text-orange-500 leading-snug">{f.q}</h3>
                            <p className="mt-4 text-base text-muted-foreground leading-[1.85]">{f.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </ParallaxReveal>
    );
}
