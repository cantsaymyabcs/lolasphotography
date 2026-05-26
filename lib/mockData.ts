export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Gallery = {
  slug: string;
  title: string;
  description: string;
  coverSeed: string;
  photos: Photo[];
};

export const galleries: Gallery[] = [
  {
    slug: "portraits",
    title: "Portraits",
    description:
      "Capturing the quiet confidence and candid joy of real people. Every face tells a story.",
    coverSeed: "portrait-cover",
    photos: [
      { id: "p1", src: "https://picsum.photos/seed/portrait1/800/1000", alt: "Portrait 1", caption: "Golden hour warmth", width: 800, height: 1000 },
      { id: "p2", src: "https://picsum.photos/seed/portrait2/800/1000", alt: "Portrait 2", caption: "Soft morning light", width: 800, height: 1000 },
      { id: "p3", src: "https://picsum.photos/seed/portrait3/1000/800", alt: "Portrait 3", caption: "Candid laughter", width: 1000, height: 800 },
      { id: "p4", src: "https://picsum.photos/seed/portrait4/800/1000", alt: "Portrait 4", caption: "A quiet moment", width: 800, height: 1000 },
      { id: "p5", src: "https://picsum.photos/seed/portrait5/1000/800", alt: "Portrait 5", caption: "Backlit and bright", width: 1000, height: 800 },
      { id: "p6", src: "https://picsum.photos/seed/portrait6/800/800", alt: "Portrait 6", caption: "True colors", width: 800, height: 800 },
      { id: "p7", src: "https://picsum.photos/seed/portrait7/800/1000", alt: "Portrait 7", caption: "Eyes that speak", width: 800, height: 1000 },
      { id: "p8", src: "https://picsum.photos/seed/portrait8/1000/800", alt: "Portrait 8", caption: "City afternoon", width: 1000, height: 800 },
    ],
  },
  {
    slug: "events",
    title: "Events",
    description:
      "From celebrations to milestones — I'm there to document every meaningful moment.",
    coverSeed: "event-cover",
    photos: [
      { id: "e1", src: "https://picsum.photos/seed/event1/1000/700", alt: "Event 1", caption: "First dance", width: 1000, height: 700 },
      { id: "e2", src: "https://picsum.photos/seed/event2/800/1000", alt: "Event 2", caption: "Graduate joy", width: 800, height: 1000 },
      { id: "e3", src: "https://picsum.photos/seed/event3/1000/700", alt: "Event 3", caption: "Together", width: 1000, height: 700 },
      { id: "e4", src: "https://picsum.photos/seed/event4/800/1000", alt: "Event 4", caption: "Ceremony light", width: 800, height: 1000 },
      { id: "e5", src: "https://picsum.photos/seed/event5/1000/700", alt: "Event 5", caption: "Candid connection", width: 1000, height: 700 },
      { id: "e6", src: "https://picsum.photos/seed/event6/800/800", alt: "Event 6", caption: "Milestone moments", width: 800, height: 800 },
      { id: "e7", src: "https://picsum.photos/seed/event7/1000/700", alt: "Event 7", caption: "Pure happiness", width: 1000, height: 700 },
      { id: "e8", src: "https://picsum.photos/seed/event8/800/1000", alt: "Event 8", caption: "Embraced", width: 800, height: 1000 },
    ],
  },
  {
    slug: "nature",
    title: "Nature & Landscape",
    description:
      "The world is endlessly patient. I try to slow down and really see it.",
    coverSeed: "nature-cover",
    photos: [
      { id: "n1", src: "https://picsum.photos/seed/nature1/1200/800", alt: "Nature 1", caption: "Fog over the valley", width: 1200, height: 800 },
      { id: "n2", src: "https://picsum.photos/seed/nature2/800/1200", alt: "Nature 2", caption: "Wildflower season", width: 800, height: 1200 },
      { id: "n3", src: "https://picsum.photos/seed/nature3/1200/800", alt: "Nature 3", caption: "Last light", width: 1200, height: 800 },
      { id: "n4", src: "https://picsum.photos/seed/nature4/800/1200", alt: "Nature 4", caption: "Still water", width: 800, height: 1200 },
      { id: "n5", src: "https://picsum.photos/seed/nature5/1200/800", alt: "Nature 5", caption: "Open sky", width: 1200, height: 800 },
      { id: "n6", src: "https://picsum.photos/seed/nature6/800/1200", alt: "Nature 6", caption: "Deep forest", width: 800, height: 1200 },
      { id: "n7", src: "https://picsum.photos/seed/nature7/1200/800", alt: "Nature 7", caption: "Shoreline", width: 1200, height: 800 },
      { id: "n8", src: "https://picsum.photos/seed/nature8/800/1200", alt: "Nature 8", caption: "Morning frost", width: 800, height: 1200 },
    ],
  },
  {
    slug: "street",
    title: "Street",
    description:
      "Cities are full of stories that play out in seconds. I just try to be in the right place.",
    coverSeed: "street-cover",
    photos: [
      { id: "s1", src: "https://picsum.photos/seed/street1/1000/700", alt: "Street 1", caption: "Rush hour", width: 1000, height: 700 },
      { id: "s2", src: "https://picsum.photos/seed/street2/700/1000", alt: "Street 2", caption: "Corner store glow", width: 700, height: 1000 },
      { id: "s3", src: "https://picsum.photos/seed/street3/1000/700", alt: "Street 3", caption: "Umbrella season", width: 1000, height: 700 },
      { id: "s4", src: "https://picsum.photos/seed/street4/700/1000", alt: "Street 4", caption: "Late night café", width: 700, height: 1000 },
      { id: "s5", src: "https://picsum.photos/seed/street5/1000/700", alt: "Street 5", caption: "Crosswalk", width: 1000, height: 700 },
      { id: "s6", src: "https://picsum.photos/seed/street6/700/1000", alt: "Street 6", caption: "Reflection", width: 700, height: 1000 },
    ],
  },
];

export const featuredPhotoSeeds = [
  "featured1",
  "featured2",
  "featured3",
  "featured4",
  "featured5",
  "featured6",
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "pinterest" },
];
