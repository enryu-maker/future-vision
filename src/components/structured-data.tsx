import logo from "@/assets/logo.png";
import type { Faq } from "./faq-section";
import { CITIES } from "@/data/cities";
import { FOUNDER, OFFICES, PHONES, SITE } from "@/data/contact";

const ORG_ID = `${SITE.url}/#organization`;

const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": ORG_ID,
            name: SITE.name,
            url: SITE.url,
            logo: `${SITE.url}${logo.src}`,
            description:
                "Full-service event management company in the UAE for corporate events, conferences, exhibitions, product launches, gala dinners, weddings and live entertainment.",
            slogan: SITE.motto,
            founder: { "@type": "Person", name: FOUNDER, jobTitle: "Founder", url: `${SITE.url}/about` },
            email: SITE.email,
            telephone: PHONES[0].display,
            sameAs: [SITE.instagram],
        },
        // Add openingHours once they are confirmed against the Google Business Profiles.
        ...OFFICES.map((office) => ({
            "@type": "LocalBusiness",
            "@id": `${SITE.url}/${office.slug}#office`,
            parentOrganization: { "@id": ORG_ID },
            name: `${SITE.name} - ${office.city}`,
            url: `${SITE.url}/${office.slug}`,
            // Our own event photo for now; swap in photos of the office itself when we have them.
            image: `${SITE.url}${CITIES[office.slug].image.src}`,
            logo: `${SITE.url}${logo.src}`,
            email: SITE.email,
            telephone: PHONES[0].display,
            address: {
                "@type": "PostalAddress",
                streetAddress: office.street,
                addressLocality: office.city,
                addressRegion: office.city,
                addressCountry: "AE",
            },
            geo: { "@type": "GeoCoordinates", ...office.geo },
            hasMap: office.mapUrl,
            areaServed: [office.city, "United Arab Emirates"],
        })),
    ],
};

function JsonLd({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

export function StructuredData() {
    return <JsonLd data={schema} />;
}

/** Breadcrumb for a sub-page, plus its service and visible FAQs when it has them. */
export function PageSchema({
    name,
    path,
    service,
    faqs,
    home = { name: "Home", path: "" },
    parent,
}: {
    name: string;
    path: string;
    home?: { name: string; path: string };
    parent?: { name: string; path: string };
    service?: { type: string; description: string };
    faqs?: readonly Faq[];
}) {
    const url = `${SITE.url}${path}`;
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "BreadcrumbList",
                        itemListElement: [home, ...(parent ? [parent] : []), { name, path }].map((crumb, i) => ({
                            "@type": "ListItem",
                            position: i + 1,
                            name: crumb.name,
                            item: `${SITE.url}${crumb.path}`,
                        })),
                    },
                    ...(service
                        ? [{
                              "@type": "Service",
                              "@id": `${url}#service`,
                              name,
                              serviceType: service.type,
                              description: service.description,
                              url,
                              provider: { "@id": ORG_ID },
                              areaServed: { "@type": "Country", name: "United Arab Emirates" },
                          }]
                        : []),
                    ...(faqs
                        ? [{
                              "@type": "FAQPage",
                              mainEntity: faqs.map((f) => ({
                                  "@type": "Question",
                                  name: f.q,
                                  acceptedAnswer: { "@type": "Answer", text: f.a },
                              })),
                          }]
                        : []),
                ],
            }}
        />
    );
}
