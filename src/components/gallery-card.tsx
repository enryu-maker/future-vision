import Image from "next/image";
import Link from "next/link";

export function GalleryCard({
    src,
    alt,
    eyebrow,
    title,
    subtitle,
    href,
}: {
    src: string;
    alt: string;
    eyebrow: string;
    title: string;
    subtitle?: string;
    href?: string;
}) {
    return (
        <article className="group relative aspect-4/5 overflow-hidden bg-surface rounded-lg shadow-sm">
            <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, transparent 25%, oklch(0.18 0.02 55 / 0.72) 65%, oklch(0.18 0.02 55 / 0.85) 100%)",
                }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-6 lg:p-8">
                <span className="eyebrow text-sm! sm:text-[0.7rem]! leading-relaxed text-background!">{eyebrow}</span>
                <h3 className="mt-2 font-display text-2xl sm:text-2xl lg:text-3xl text-background leading-tight">
                    {href ? <Link href={href} className="after:absolute after:inset-0">{title}</Link> : title}
                </h3>
                {subtitle && <p className="mt-1.5 text-sm sm:text-xs text-background/80">{subtitle}</p>}
            </div>
        </article>
    );
}
