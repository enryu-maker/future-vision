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
        venuesIntro: "Dubai has a venue for almost any event, so the hard part is narrowing the list. We start with your guest numbers, date and budget, then look at travel times, build access and what the room already includes.",
        venues: [
            { t: "Dubai World Trade Centre", c: "Exhibition and conference halls on Sheikh Zayed Road, a short drive from our office. Suits trade shows, large conferences and gala dinners." },
            { t: "Expo City Dubai", c: "Home of the Dubai Exhibition Centre, in the south of the city. A good option for exhibitions and events that need several halls or outdoor space." },
            { t: "Hotel ballrooms", c: "Downtown, DIFC, the Creek and the Marina all have hotel ballrooms. They work well for weddings and award nights because catering and guest rooms are on site." },
            { t: "Beach and desert settings", c: "Best in the cooler months. Outdoor venues need extra planning for power, flooring, lighting and a back-up if the weather turns." },
        ],
        planning: [
            "Entertainment, business, sport, charity and religious events in Dubai need a permit from the Department of Economy and Tourism, applied for through its e-Permit portal. Selling tickets has its own approval. We go through what your event needs at the planning stage, so performers and dates are not confirmed before the paperwork is understood.",
            "The busiest period runs from about October to April, when the weather suits outdoor events and the exhibition calendar is full. If your date falls in those months, book the venue first and let the design follow.",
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
        venuesIntro: "Sharjah suits families and companies who want a generous hall and a more traditional setting. These are the types of venue we would look at first for a wedding, exhibition or company event.",
        venues: [
            { t: "Expo Centre Sharjah", c: "The emirate's main exhibition venue, in the Al Taawun area close to the Dubai border. Suits trade shows, consumer fairs and large product displays." },
            { t: "Al Jawaher Reception & Convention Centre", c: "Opposite Sharjah International Airport, with a large hall that divides into three. An option for big weddings and conferences." },
            { t: "Hotel ballrooms", c: "Hotels along the corniche and around Al Majaz and Al Khan offer ballrooms for engagements, weddings and company dinners." },
            { t: "Al Majaz and the lagoon", c: "The waterfront around Khalid Lagoon gives a scenic setting for cultural and family events in the cooler months." },
        ],
        planning: [
            "Sharjah has its own rules, and they shape the event from the start. The sale and consumption of alcohol is prohibited in the emirate, including in hotels. Concerts, exhibitions and festivals need official approval, and exhibition permits should be applied for at least a month ahead.",
            "Some families prefer separate celebrations for men and women. That affects the hall layout, the entrances, the music and the staffing, so tell us early. We can plan two rooms with their own stage, lighting and running order, and keep the timings in step.",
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
        venuesIntro: "Venues in Abu Dhabi are spread across the main island, Yas and Saadiyat. Where your guests are staying often matters as much as the room itself, so we look at the two together.",
        venues: [
            { t: "ADNEC Centre Abu Dhabi", c: "The capital's main exhibition and conference venue. Suits trade shows, large corporate events and conferences with many sessions running at once." },
            { t: "Corniche and Etihad Towers", c: "Hotels at this end of the city are close to our Al Bateen office. Their ballrooms suit medical conferences, business summits and formal dinners." },
            { t: "Yas Island", c: "Hotels, an indoor arena and theme parks close together. A practical choice for staff events, launches and groups flying in for a few days." },
            { t: "Saadiyat Island", c: "Beach resorts near the cultural district. A popular setting for destination weddings and smaller, more private celebrations." },
        ],
        planning: [
            "The Department of Culture and Tourism licenses events in Abu Dhabi, with applications made through the TAMM platform. Weddings with international performers also need entertainment permits, so artists should be chosen early enough to complete them.",
            "If many of your guests are travelling from Dubai, allow for the drive of around an hour and a half each way. A later start, shared coaches or a block of hotel rooms can make a real difference to how many people stay until the end.",
        ],
        faqs: [
            { q: "Where is your Abu Dhabi office?", a: "Our Abu Dhabi office is in the Al Bateen Commercial Building on 34th Street, in the Al Bateen area." },
            { q: "Do you produce conferences and gala dinners in Abu Dhabi?", a: "Yes. We manage stage design, sound, lighting, guest management and entertainment from first brief to final departure." },
            { q: "Can you plan a wedding on Saadiyat Island or Yas Island?", a: "Yes. We plan weddings at resorts and ballrooms on both islands, including floral décor, entertainment and guest transfers." },
        ],
    },
} satisfies Record<OfficeSlug, unknown>;
