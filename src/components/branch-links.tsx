import Link from "next/link";
import { OFFICES } from "@/data/contact";

/** Sentence linking a service page to the three branch pages. */
export function BranchLinks({ service, className }: { service: string; className?: string }) {
    return (
        <p className={className}>
            Talk to the office nearest you: our{" "}
            {OFFICES.map((office, i) => (
                <span key={office.slug}>
                    {i > 0 && (i === OFFICES.length - 1 ? " or " : ", ")}
                    <Link href={`/${office.slug}`} className="text-orange-500 underline underline-offset-4 hover:text-orange-400 transition-colors">
                        {service} in {office.city}
                    </Link>
                </span>
            ))}
            .
        </p>
    );
}
