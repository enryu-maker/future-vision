import conferenceImg from "@/assets/portfolio/portfolio-corporate-conference-aida.png";
import galaImg from "@/assets/portfolio/portfolio-corporate-gala-ballroom.png";
import orchestraImg from "@/assets/portfolio/portfolio-corporate-orchestra.png";
import type { OfficeSlug } from "./contact";

export const CITIES = {
    dubai: {
        // Office-focused on purpose, so this page does not compete with the homepage.
        title: "Event & Wedding Planners in Oud Metha, Dubai",
        description:
            "Visit the Future Vision Events office in Oud Metha, Dubai. We plan corporate events, exhibitions, weddings and live entertainment across the city.",
        h1: "Event and wedding planners in Oud Metha, Dubai",
        image: galaImg,
        intro: "Our Dubai office is in Oud Metha, close to Downtown Dubai, DIFC and the Dubai World Trade Centre. From here we plan and produce corporate events, weddings, exhibitions and live entertainment across the city.",
        services: [
            { t: "Corporate Events & Conferences", c: "Conferences, annual gala dinners, product launches and brand activations across Downtown Dubai, DIFC and Dubai Marina.", href: "/corporate-events" },
            { t: "Indian, Arabic & Western Weddings", c: "Wedding planning, floral mandaps, stage décor and guest logistics for ballrooms, beach resorts and desert venues.", href: "/weddings" },
            { t: "Exhibition Stands", c: "Custom stands and branded environments for exhibitors at the Dubai World Trade Centre and Expo City Dubai.", href: "/corporate-events" },
            { t: "Live Entertainment", c: "Live bands, DJs, dance shows and magicians, with the sound, lighting and staging to support them.", href: "/entertainment" },
        ],
        faqs: [
            { q: "Where is Future Vision Events located in Dubai?", a: "Our Dubai office is in the Oud Metha Building, Oud Metha, near Lamcy Plaza. Call us before you visit so the right planner is there to meet you." },
            { q: "Do you build exhibition stands in Dubai?", a: "Yes. We produce custom stands and branded environments for trade shows, including staging, sound, lighting and on-site management." },
            { q: "What types of weddings do you plan in Dubai?", a: "We plan Indian, Arabic and Western weddings, covering stage décor, mandaps, fresh flowers, entertainment and airport transfers for guests." },
        ],
    },
    sharjah: {
        title: "Event Organizers & Wedding Planners in Sharjah",
        description:
            "Event organizers in Rolla, Sharjah. Future Vision Events plans exhibitions, corporate seminars, weddings and family-friendly entertainment.",
        h1: "Event organizers and wedding planners in Sharjah",
        image: orchestraImg,
        intro: "From trade exhibitions to family weddings, our Rolla office plans and produces events across Sharjah, including Al Majaz, Al Khan, Muwaileh and the Expo Centre Sharjah area.",
        services: [
            { t: "Exhibitions & Trade Shows", c: "Stand design, branding and technical production for exhibitors at Expo Centre Sharjah.", href: "/corporate-events" },
            { t: "Weddings & Family Celebrations", c: "Complete planning, traditional and modern stage setups, and fresh flower arrangements.", href: "/weddings" },
            { t: "Seminars & Product Launches", c: "Sound, stage lighting, screens and guest management for business events of any size.", href: "/corporate-events" },
            { t: "Entertainment & Cultural Shows", c: "Live musicians, emcees and family-friendly performers chosen to suit your venue and audience.", href: "/entertainment" },
        ],
        faqs: [
            { q: "Does Future Vision Events have an office in Sharjah?", a: "Yes. Our Sharjah office is in the Burj 2000 / Damas Building in Rolla." },
            { q: "Can you organize exhibitions and trade events in Sharjah?", a: "Yes. We build custom stands and stage backdrops, and supply sound and lighting for exhibitors and organizers." },
            { q: "Do you offer wedding décor and family-friendly entertainment in Sharjah?", a: "Yes. We provide wedding stages, floral design, lighting and live entertainment, planned around your venue's own guidelines." },
        ],
    },
    "abu-dhabi": {
        title: "Event Management & Wedding Planners in Abu Dhabi",
        description:
            "Event management in Al Bateen, Abu Dhabi. Future Vision Events produces conferences, gala dinners, exhibition stands and weddings across the capital.",
        h1: "Event management and wedding planners in Abu Dhabi",
        image: conferenceImg,
        intro: "Our Al Bateen office plans and produces conferences, gala dinners, exhibitions and weddings across the capital, including ADNEC, Yas Island, Saadiyat Island and Al Maryah Island.",
        services: [
            { t: "Conferences & Gala Dinners", c: "Staging, sound, lighting, translation equipment and guest management for conferences and formal evenings.", href: "/corporate-events" },
            { t: "Exhibitions & Brand Activations", c: "Custom stands and interactive brand experiences at ADNEC and other venues in the capital.", href: "/corporate-events" },
            { t: "Destination Weddings", c: "Wedding design, floral décor and multi-day celebrations at beachfront resorts and hotel ballrooms.", href: "/weddings" },
            { t: "Live Entertainment", c: "Live bands, musicians and choreographed shows, with full technical support on the day.", href: "/entertainment" },
        ],
        faqs: [
            { q: "Where is your Abu Dhabi office?", a: "Our Abu Dhabi office is in the Al Bateen Commercial Building on 34th Street, in the Al Bateen area." },
            { q: "Do you produce conferences and gala dinners in Abu Dhabi?", a: "Yes. We manage stage design, sound, lighting, guest management and entertainment from first brief to final departure." },
            { q: "Can you plan a wedding on Saadiyat Island or Yas Island?", a: "Yes. We plan weddings at resorts and ballrooms on both islands, including floral décor, entertainment and guest transfers." },
        ],
    },
} satisfies Record<OfficeSlug, unknown>;
