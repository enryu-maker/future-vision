import type { OFFICES } from "@/data/contact";

export function OfficeMap({
    office,
    title = `Map of the Future Vision ${office.city} office`,
}: {
    office: (typeof OFFICES)[number];
    title?: string;
}) {
    return (
        <iframe
            title={title}
            src={`${office.mapUrl}&output=embed`}
            className="h-80 w-full rounded-xl border border-border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
        />
    );
}
