/** `accent` is the part of a heading shown in the highlight colour. */
type Heading = { eyebrow: string; title: string; accent?: string };
type Card = { title: string; text: string };

export type Dictionary = {
  meta: { title: string; description: string };
  call: string;
  callNow: string;
  menuLabel: string;
  languageLabel: string;
  nav: { home: string; about: string; services: string; contact: string };
  hero: [Hero, Hero];
  ticker: string[];
  about: Heading & { text: string[]; points: [string, string, string, string] };
  services: Heading & { items: [Card, Card, Card, Card] };
  kundli: Heading & { lead: string; text: string };
  serviceTicker: string[];
  family: Heading & { items: [string, string, string]; text: string };
  more: Heading & { items: [Card, Card, Card] };
  all: Heading & { items: Card[] };
  motto: Heading & { text: string };
  cta: string;
  visit: Heading & { hours: string; address: string; text: string };
  footer: { about: string; links: string; services: string; contact: string; rights: string };
};

type Hero = { eyebrow: string; title: string; text: string };
