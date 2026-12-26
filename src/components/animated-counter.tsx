"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function AnimatedCounter({
    value,
    suffix = "",
    label,
    className,
}: {
    value: number;
    suffix?: string;
    label: string;
    className?: string;
}) {
    // Starts at the real value so the server HTML (what crawlers read) is never 0.
    const [count, setCount] = useState(value);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                observer.disconnect();

                const duration = 1600;
                const start = performance.now();
                const tick = (now: number) => {
                    const progress = Math.min(Math.max((now - start) / duration, 0), 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    setCount(Math.round(value * eased));
                    if (progress < 1) frame = requestAnimationFrame(tick);
                };
                frame = requestAnimationFrame(tick);
            },
            { threshold: 0.35 },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return (
        <div
            ref={ref}
            className={cn(
                "flex flex-col items-center justify-center rounded-xl bg-orange-500 px-6 py-8 text-center text-white shadow-md shadow-orange-500/20",
                className,
            )}
        >
            <p className="font-display text-4xl sm:text-5xl font-bold leading-none tracking-tight">
                {`${count.toLocaleString("en-US")}${suffix}`}
            </p>
            <p className="mt-3 text-sm sm:text-base font-medium leading-snug text-white/95">{label}</p>
        </div>
    );
}
