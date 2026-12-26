export const SITE = {
    name: "Future Vision Events & Weddings",
    shortName: "Future Vision",
    // Must be the host that serves pages: the bare domain redirects to www.
    url: "https://www.futurevision.ae",
    email: "futurevision@eim.ae",
    instagram: "https://www.instagram.com/futurevisionwedding",
    motto: "From Vision to Reality",
    region: "Dubai, UAE",
} as const;

export const FOUNDER = "Sumeet O Bhandari";

export const PHONES = [
    { display: "+971-56-9401230", tel: "+971569401230" },
] as const;

// mapUrl and geo come from each office's Google Business Profile.
export const OFFICES = [
    {
        city: "Dubai",
        slug: "dubai",
        mapUrl: "https://www.google.com/maps?cid=9285109027519172568",
        geo: { latitude: 25.239126, longitude: 55.3129667 },
        street: "Oud Metha Building, Oud Metha, Near Lamcy Plaza",
        address: "Oud Metha Building, Oud Metha, Near Lamcy Plaza, Dubai, UAE",
    },
    {
        city: "Sharjah",
        slug: "sharjah",
        mapUrl: "https://www.google.com/maps?cid=7807613386653086555",
        geo: { latitude: 25.3516023, longitude: 55.4010922 },
        street: "Burj 2000 / Damas Building, Rolla",
        address: "Burj 2000 / Damas Building, Rolla, Sharjah, UAE",
    },
    {
        city: "Abu Dhabi",
        slug: "abu-dhabi",
        mapUrl: "https://www.google.com/maps?cid=9466849814417076419",
        geo: { latitude: 24.4574597, longitude: 54.3370001 },
        street: "Al Bateen Commercial Building, Al Bateen Area, 34th Street",
        address: "Al Bateen Commercial Building, Al Bateen Area, 34th Street, Abu Dhabi, UAE",
    },
] as const;

export type OfficeSlug = (typeof OFFICES)[number]["slug"];
