import type { OFFICES } from "@/data/contact";

export function OfficeMap({ office }: { office: (typeof OFFICES)[number] }) {
    return (
        <iframe
            title={`Map of the Future Vision ${office.city} office`}
            src={`${office.mapUrl}&output=embed`}
            className="h-80 w-full rounded-xl border border-border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
        />
    );
}
