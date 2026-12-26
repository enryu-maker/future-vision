import type { Metadata } from "next";
import { EditorialHeading, GoldButton } from "@/components/luxury";
import EnglishLayout from "./(en)/layout";

export const metadata: Metadata = {
    title: "Page not found | Future Vision",
    robots: { index: false },
};

export default function GlobalNotFound() {
    return (
        <EnglishLayout>
            <section className="mx-auto max-w-3xl px-6 pt-52 pb-32 text-center">
                <EditorialHeading as="h1">Page not found</EditorialHeading>
                <p className="mt-6 text-base text-muted-foreground">This page may have moved. Try the homepage or our portfolio.</p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <GoldButton to="/" variant="solid">Home</GoldButton>
                    <GoldButton to="/portfolio" variant="solid">View Portfolio</GoldButton>
                </div>
            </section>
        </EnglishLayout>
    );
}
