import type { StaticImageData } from "next/image";

/*
 * To add an event: put its photos in src/assets/portfolio, add an item with a `slug`
 * to portfolio.ts, then add its details here under the same slug. The page, sitemap,
 * gallery links and branch page update by themselves.
 */
type EventPage = {
    title: string;
    description: string;
    h1: string;
    intro: string;
    /** Only what the photo, its signage or a public source shows. Add client-supplied details as they arrive. */
    facts: readonly (readonly [label: string, value: string])[];
    story: readonly string[];
    tip: string;
    /** More photos of the same event, shown below the text. */
    photos?: readonly { image: StaticImageData; alt: string }[];
};

/** Keyed by the `slug` in portfolio.ts. */
export const EVENTS: Record<string, EventPage> = {
    "wion-global-summit-2020-dubai": {
        title: "WION Global Summit 2020, Dubai",
        description: "Inside the WION Global Summit 2020 in Dubai: a curved LED backdrop, stepped stage and panel seating for a one-day international news summit.",
        h1: "WION Global Summit 2020 in Dubai",
        intro: "A one-day summit from the news channel WION, staged in Dubai in March 2020 under the theme “Navigating and Negotiating Global Imperatives”.",
        facts: [["Event", "WION Global Summit, third edition"], ["Date", "5 March 2020"], ["Venue", "The Oberoi, Dubai"], ["Format", "Panel sessions, broadcast and streamed"]],
        story: [
            "This was a summit made for two audiences at once: the guests in the room and the viewers watching on air and online. Everything on stage had to read clearly from the back row and through a camera lens.",
            "A wide curved screen carried the summit title and theme, with raised yellow lettering in front of it. On either side, angled panels in the channel's black and yellow held the logo and the partner names, so the branding stayed in frame from most camera positions.",
            "The panel sat on a white stage with a pointed front and matching steps, edged in yellow. Armchairs were set in a shallow line with small branded tables between them, and a lectern stood to one side for speeches and introductions. Red carpet marked the way up to the stage.",
        ],
        tip: "If your conference will be filmed, settle the camera positions before the stage design is signed off. They decide how high the platform should be, where sponsor logos go and how the panel is seated.",
    },
    "aida-dermatology-conference-abu-dhabi": {
        title: "AIDA Dermatology Conference, Abu Dhabi",
        description: "The 5th Abu Dhabi International Conference in Dermatology & Aesthetics: a three-day medical conference with a full-width LED screen at Jumeirah at Etihad Towers.",
        h1: "AIDA medical conference in Abu Dhabi",
        intro: "The 5th Abu Dhabi International Conference in Dermatology & Aesthetics brought specialists together for three days in September 2019.",
        facts: [["Event", "5th AIDA conference"], ["Dates", "12–14 September 2019"], ["Venue", "Jumeirah at Etihad Towers, Abu Dhabi"], ["Format", "Three-day medical conference"]],
        story: [
            "Medical conferences ask a lot of a screen. Speakers show close-up clinical photographs and detailed slides, and a delegate near the back needs to see them as well as someone in the front row.",
            "Here a single wide screen ran across most of the front wall. The speaker's slides appeared three times along its width, with the conference title and sponsors between them, so every side of the hall had a clear view.",
            "Delegates sat at rows of tables, with room for notes and water, on both sides of a central aisle. The lectern stood at the left of the stage with seats for a panel beside it. Purple light washed the ceiling and walls while the stage stayed bright, which kept attention on the speaker without putting the room in darkness.",
        ],
        tip: "For a conference that runs over several days, collect presentations early and test them on the real screen. Wide screens rarely match the shape of a standard slide, so the layout needs planning.",
    },
    "emirates-nbd-summit-dubai": {
        title: "Emirates NBD Corporate Summit, Dubai",
        description: "Conference staging for Emirates NBD in Dubai: a skyline LED screen, bilingual brand panels, a long head table and theatre-style seating.",
        h1: "Emirates NBD corporate summit in Dubai",
        intro: "A formal business setting for one of the UAE's best-known banks, with branding in English and Arabic and a clear view of the head table from every row.",
        facts: [["Client", "Emirates NBD"], ["City", "Dubai"], ["Format", "Corporate summit"], ["Seating", "Head table with theatre-style rows"]],
        story: [
            "A meeting led by senior people from a bank needs to look calm, precise and on brand. There is little room for decoration, so the quality of the finish does the work.",
            "The centrepiece was a large screen showing the Dubai skyline at sunrise, with the Emirates NBD logo in the corner. Tall blue panels stepped outwards on both sides, alternating the bank's name in English and Arabic.",
            "In front, a long head table was dressed in the same blue, with high-backed chairs, individual microphones and low yellow flower arrangements that did not block anyone's face. Guests sat in straight rows facing the table, divided by a central aisle. The room's own chandeliers and wood finishes were left to speak for themselves.",
        ],
        tip: "For a bilingual audience, plan the Arabic and English branding together from the first drawing. Fitting a second language in later usually means one of them ends up too small.",
    },
    "corporate-awards-gala-dubai": {
        title: "Corporate Awards Gala, Dubai",
        description: "A corporate awards gala in a Dubai ballroom, with gold light beams, a branded multi-screen stage and round-table dining for a large guest list.",
        h1: "Corporate awards gala in Dubai",
        intro: "The “Yalla Yalla ROC-Stars” evening for Gyproc turned a hotel ballroom into an awards show, with a branded stage and beams of gold light.",
        facts: [["Client", "Gyproc"], ["City", "Dubai"], ["Format", "Awards evening with dinner"], ["Seating", "Round tables"]],
        story: [
            "An awards night has to feel like a show while still working as a dinner. Guests want to eat, talk and move around, then switch their attention to the stage the moment a winner is announced.",
            "The stage was built up from several screens rather than one. A main screen carried the welcome message, a banner ran above it, and tall panels stood on both sides, all in the same deep blue with desert and skyline drawings. That gave the event its own look, instead of a logo on a plain background.",
            "Moving lights sent gold beams across the ceiling and picked up the ballroom's crystal chandeliers. Below them, round tables with dark blue cloths filled the room, tying the seating back to the colours on stage.",
        ],
        tip: "Write the running order around the meal. Awards between courses hold attention better than one long block at the end, and the kitchen, sound and lighting teams all need the same timings.",
    },
    "corporate-gala-dinner-dubai": {
        title: "Corporate Gala Dinner, Dubai",
        description: "A corporate gala dinner in Dubai with overhead lighting truss, a central LED screen, live camera relay screens and formal round-table settings.",
        h1: "Corporate gala dinner in Dubai",
        intro: "A formal ballroom dinner with a full lighting rig, a central LED stage and side screens that brought the action closer to every table.",
        facts: [["City", "Dubai"], ["Format", "Gala dinner"], ["Stage", "LED backdrop with two side screens"], ["Seating", "Round tables"]],
        story: [
            "In a large ballroom, the tables at the back can feel a long way from the stage. This set-up was arranged so that those guests were part of the evening too.",
            "A large LED screen formed the back of the stage, framed in black so that the graphics stood out. Two more screens, one on each side, showed a live picture from the room, and a camera on a long crane arm moved over the tables to film it.",
            "Lights were hung from a truss above the front of the room, giving crisp white beams over the stage and a blue and violet wash on the draped walls. The tables were kept simple, with dark cloths, white folded napkins and touches of red on the chairs, so the light did most of the decorating.",
        ],
        tip: "Ask the venue early about ceiling height and hanging points. They decide whether lights can be hung overhead or need to stand on the floor, which changes both the budget and the table plan.",
    },
    "live-orchestra-sharjah": {
        title: "Live Orchestra Performance, Sharjah",
        description: "A live orchestra on stage in Sharjah at an event organised by the Sharjah Book Authority, with an illustrated LED backdrop and lounge seating.",
        h1: "Live orchestra performance in Sharjah",
        intro: "A full orchestra performed in front of a wide illustrated screen at an event organised by the Sharjah Book Authority.",
        facts: [["Organiser", "Sharjah Book Authority"], ["City", "Sharjah"], ["Format", "Live orchestra concert"], ["Seating", "Lounge armchairs"]],
        story: [
            "An orchestra is one of the more demanding acts to put on a temporary stage. Every player needs space, a clear view of the conductor and the right microphone, and a harp or grand piano cannot be moved at the last minute.",
            "The musicians were arranged in a wide curve around the conductor, with the harp, keyboard and grand piano on one side and the double bass and drums on the other. Solo performers stood at the front, with monitor speakers along the edge of the stage so they could hear themselves.",
            "Behind them, a wide screen showed storybook-style artwork, set against rounded shapes in warm desert colours. The audience sat in white armchairs around low tables, and patterned light fell across the seats and floor. The effect was closer to a family evening than a formal concert hall.",
        ],
        tip: "Before you book a large ensemble, ask for its stage plan. It lists the space, chairs, microphones and power the musicians need, and it often decides the size of the stage.",
    },
    "marble-aisle-wedding-dubai": {
        title: "Marble & Flower Aisle Wedding, Dubai",
        description: "A Dubai ballroom wedding with a marble-effect backdrop, flower-covered arches and a long white aisle lined with cream flowers.",
        h1: "Marble and flower aisle wedding in Dubai",
        intro: "A long white aisle edged with flowers led to a marble-effect stage, with arches of blossom running the full width of the ballroom.",
        facts: [["City", "Dubai"], ["Setting", "Indoor ballroom"], ["Stage", "Marble-effect backdrop with floral arches"], ["Colours", "White, cream and blush"]],
        story: [
            "The aisle was the heart of this design. It was wide, raised to the eye by its pale colour, and lined on both sides with cream flowers that led straight to the steps of the stage.",
            "The backdrop had a soft marble pattern. In front of it, slim metal arches crossed each other like waves, topped with garlands of white and pink flowers. A low bank of flowers ran along the base, broken only by a simple white sofa for the couple.",
            "Upholstered benches faced the aisle for close family, with tall wire stands of flowers beside them and round tables further back. Violet and blue light on the backdrop added depth and gave the photographs a cooler, more dreamlike tone.",
        ],
        tip: "A long aisle looks wonderful, but it takes space from tables. Agree your guest numbers first, then decide on the width and length of the aisle with your planner.",
    },
    "floral-wedding-mandap-dubai": {
        title: "Outdoor Floral Wedding Mandap, Dubai",
        description: "An outdoor Indian wedding mandap in Dubai: a round gold frame topped with pink, white and blue flowers, set on a white platform on the lawn.",
        h1: "Outdoor floral wedding mandap in Dubai",
        intro: "A round, open mandap with a crown of pink, white and blue flowers, set on a white platform in the open air.",
        facts: [["City", "Dubai"], ["Setting", "Outdoor, on a lawn"], ["Structure", "Round gold mandap with an open dome"], ["Colours", "Pink, peach, white and blue"]],
        story: [
            "Many mandaps are square and covered. This one was round, with an open dome of curled gold metalwork, so the sky became the ceiling for the ceremony.",
            "A thick ring of flowers ran around the top, mixing peach, white and pink with bright blue. The same flowers climbed the base of each pillar, while plain white drapes kept the upper part light and simple. The mix of colours was strong enough to hold its own in full daylight.",
            "Gold urns and carved stands filled with flowers stood around the seating, and a curved white fabric screen closed off one side. The platform was covered in white, giving the family a clean, level surface for the rituals in the middle of the lawn.",
        ],
        tip: "For an outdoor ceremony in the UAE, choose the time of day before the design. It affects the heat, the wind, the direction of the sun in your photographs and how long fresh flowers will last.",
    },
    "grand-ballroom-wedding-dubai": {
        title: "Grand Ballroom Wedding, Dubai",
        description: "A Dubai ballroom wedding with a sculpted petal-shaped stage, white mirror-finish walkway, pastel flowers and lounge seating for family.",
        h1: "Grand ballroom wedding in Dubai",
        intro: "Large sculpted petals rose behind the couple's sofa, with a glossy white walkway running through the middle of the ballroom.",
        facts: [["City", "Dubai"], ["Setting", "Indoor ballroom"], ["Stage", "Full-width stage with sculpted petals"], ["Colours", "Ivory, gold and pastel pink"]],
        story: [
            "This stage was closer to sculpture than to a flower wall. Oversized ivory petals, each outlined in gold, opened out on both sides of the couple's seat and could be recognised from the far end of the room.",
            "Behind them, tall panels were separated by thin lines of warm light. Pastel flowers were gathered at the base of the petals only, which kept the design light and let the shapes stand out.",
            "A glossy white walkway led from the room to the stage steps. Curved sofas and small gold tables sat on both sides for close family, with dressed dining tables behind. Wire butterfly shapes on the centrepieces repeated the outline of the petals, so the tables and stage felt like one idea.",
        ],
        tip: "Choose one strong shape and repeat it, on the stage, the tables and even the invitations. It ties the whole wedding together and often costs less than adding more flowers.",
    },
    "blush-floral-wedding-stage-dubai": {
        title: "Blush Floral Wedding Stage, Dubai",
        description: "A blush pink wedding stage in Dubai with arched gold-edged panels, deep pink flowers and a cream velvet sofa inside a draped marquee.",
        h1: "Blush floral wedding stage in Dubai",
        intro: "Arched panels in soft blush, edged in gold and set with deep pink flowers, made a warm backdrop inside a draped marquee.",
        facts: [["City", "Dubai"], ["Setting", "Draped marquee"], ["Stage", "Arched panels with a central seat"], ["Colours", "Blush, deep pink and gold"]],
        story: [
            "A marquee starts as a blank space, so the stage has to give it character. Here that came from layers: arches of different heights, some plain and some patterned, standing one in front of another.",
            "Every panel was edged in gold. The patterned ones carried curved lines that recalled the Art Deco style, while the plain ones gave the eye somewhere to rest. In the centre, an open arch with sheer curtains framed the couple's seat.",
            "The flowers were kept to one family of deep pinks and placed in four full clusters, two at floor level and two beside the central arch. A curved cream sofa with gold cushions sat in front. Soft pink light and pleated white fabric overhead brought the whole space together.",
        ],
        tip: "In a marquee, plan the power, cooling and flooring at the same time as the décor. They take up space too, and they are much harder to hide once the stage has been built.",
    },
};
