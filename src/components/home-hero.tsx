"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, Building2, CalendarCheck, Users } from "lucide-react";
import { GoldButton, Monogram } from "./luxury";
import { ParallaxContent } from "./parallax";

const HIGHLIGHTS = [
    { icon: Award, value: "20+", label: "Years of Experience" },
    { icon: CalendarCheck, value: "1,000+", label: "Successful Events" },
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Building2, value: "3", label: "Offices in the UAE" },
] as const;

export function HomeHero({ images }: { images: string[] }) {
    const [active, setActive] = useState(0);
    // Only the first photo loads with the page; the rest wait so they do not slow it down.
    const [loadRest, setLoadRest] = useState(false);

    useEffect(() => {
        const id = window.setTimeout(() => setLoadRest(true), 2000);
        return () => window.clearTimeout(id);
    }, []);

    useEffect(() => {
        if (images.length < 2) return;
        const id = window.setInterval(() => {
            setActive((i) => (i + 1) % images.length);
        }, 3500);
        return () => window.clearInterval(id);
    }, [images.length]);

    return (
        <>
        <section className="on-dark relative isolate flex min-h-[92svh] items-center justify-center overflow-hidden bg-[#0b0c0e]">
            {images.map((src, i) => (
                <div
                    key={src}
                    className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                    style={{ opacity: i === active ? 1 : 0 }}
                    aria-hidden={i !== active}
                >
                    {(i === 0 || loadRest) && (
                        <Image src={src} alt="" fill loading="eager" fetchPriority={i === 0 ? "high" : "low"} sizes="100vw" className="object-cover scale-105" />
                    )}
                </div>
            ))}

            {/* Slate overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, oklch(0.18 0.01 250 / 0.55) 0%, oklch(0.14 0.01 250 / 0.72) 45%, oklch(0.1 0.008 250 / 0.88) 100%)",
                }}
            />
            <div
                className="absolute inset-0 opacity-40 mix-blend-soft-light"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")",
                }}
            />

            <ParallaxContent
                className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-28 sm:px-10 sm:py-32 lg:px-12"
                speed={0.06}
            >
                <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                    <Monogram size="hero" className="[&_img]:object-center" />

                    <h1 className="mt-8 text-balance font-display font-bold leading-[1.08] tracking-[-0.02em] text-[clamp(1.85rem,4.8vw,3.75rem)] text-white">
                        Full-Service Event Management &amp; Luxury Wedding Planners in{" "}
                        <span className="text-orange-500">Dubai, UAE</span>
                    </h1>

                    <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/88 sm:text-lg">
                        For over 20 years, Future Vision Events has delivered corporate conferences, exhibitions, weddings, gala dinners and live entertainment across the UAE. From first concept to on-site production, one team manages it all.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <GoldButton to="/corporate-events" variant="solid">
                            Our Services
                        </GoldButton>
                        <GoldButton
                            to="/contact"
                            variant="outline"
                            className="border-white! text-white! hover:border-orange-500! hover:bg-orange-500! hover:text-[#0b0c0e]!"
                        >
                            Contact Us
                        </GoldButton>
                    </div>
                </div>
            </ParallaxContent>
        </section>

        <section aria-label="Future Vision in numbers" className="on-dark bg-[#0a0a0a] py-12 lg:py-20">
            <ul className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 gap-y-10 px-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15 lg:px-12">
                {HIGHLIGHTS.map(({ icon: Icon, value, label }) => (
                    <li key={label} className="flex items-start gap-3 sm:justify-center sm:gap-5 lg:px-4 lg:py-4">
                        <Icon className="h-8 w-8 shrink-0 text-orange-500 sm:h-11 sm:w-11" strokeWidth={1.75} aria-hidden />
                        <div>
                            <p className="text-3xl font-bold leading-none tracking-tight text-orange-500 sm:text-5xl">{value}</p>
                            <p className="mt-2 text-xs font-semibold uppercase leading-snug tracking-wide text-white/65 sm:text-sm">{label}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
        </>
    );
}
