import Image from "next/image";

export function SideImage({ src, alt }: { src: string; alt: string }) {
    return (
        <div className="relative aspect-4/5 overflow-hidden rounded-xl shadow-md">
            <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(180deg, transparent 55%, oklch(0.18 0.02 55 / 0.2) 100%)" }}
            />
        </div>
    );
}
