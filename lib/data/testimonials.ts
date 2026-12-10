// lib/data/testimonials.ts
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  /** The client's own photo, used with their permission, e.g. "/testimonials/name.webp". Initials show without it. */
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Umair replaced what we thought needed a whole engineering team. He shipped in weeks what had stalled for months.",
    name: "Sarah Whitmore",
    role: "CTO, UK fintech",
    initials: "SW",
  },
  {
    quote:
      "He took our RWA idea from a rough deck to a working platform on chain, and explained every decision along the way.",
    name: "Daniel Roth",
    role: "Founder, tokenization startup",
    initials: "DR",
  },
  {
    quote:
      "The AI automation he built saves our staff hours every single week. It just works, quietly, in the background.",
    name: "Aisha Karim",
    role: "Operations Lead, healthcare",
    initials: "AK",
  },
];
