import raw from '../data/stones.json';
import { COLOUR_SWATCH } from './colours.mjs';
import { withBase } from './base.mjs';

export { COLOUR_SWATCH };

export type Status = 'available' | 'reserved' | 'sold';
export type Treatment = 'Unheated' | 'Heated' | 'Unspecified';

export interface Stone {
  sku: string;
  title: string;
  variety: string;
  colour: string;
  colourDescription: string;
  carat: number;
  shape: string;
  treatment: Treatment;
  origin: string;
  status: Status;
  certification: string;
  images: string[];
  video: string | null;
  description: string;
  dateAdded: string;
  featured: boolean;
  /** Absent in v1 by stakeholder decision. The schema tolerates it appearing later. */
  priceUSD?: number;
}

const STATUS_ORDER: Record<Status, number> = { available: 0, reserved: 1, sold: 2 };

/** Available first, then reserved, then sold; newest first within each group. */
export const stones: Stone[] = (raw as Stone[])
  .slice()
  .sort(
    (a, b) =>
      STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
      b.dateAdded.localeCompare(a.dateAdded) ||
      a.sku.localeCompare(b.sku),
  );

/** URL slug for a stone. Stable forever, including after the stone sells. */
export const slugOf = (stone: Stone | string): string =>
  (typeof stone === 'string' ? stone : stone.sku).toLowerCase();

export const urlOf = (stone: Stone | string): string => withBase(`/stone/${slugOf(stone)}`);

export const getStone = (sku: string): Stone | undefined =>
  stones.find((s) => s.sku.toLowerCase() === sku.toLowerCase());

export const featuredStones = (limit = 6): Stone[] =>
  stones.filter((s) => s.featured && s.status !== 'sold').slice(0, limit);

export const forSale = (list: Stone[] = stones): Stone[] => list.filter((s) => s.status !== 'sold');

/**
 * Stones to show alongside `stone`: same variety first, then same colour,
 * excluding sold stones and the stone itself.
 */
export function relatedStones(stone: Stone, limit = 3): Stone[] {
  const pool = stones.filter((s) => s.sku !== stone.sku && s.status !== 'sold');
  const score = (s: Stone) =>
    (s.variety === stone.variety ? 4 : 0) +
    (s.colour === stone.colour ? 2 : 0) +
    (s.shape === stone.shape ? 1 : 0);
  return pool
    .filter((s) => score(s) > 0)
    .sort((a, b) => score(b) - score(a) || Math.abs(a.carat - stone.carat) - Math.abs(b.carat - stone.carat))
    .slice(0, limit);
}

/* ------------------------------------------------------------------ facets */

const uniqueSorted = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

export const facets = {
  varieties: uniqueSorted(stones.map((s) => s.variety)),
  colours: uniqueSorted(stones.map((s) => s.colour)),
  shapes: uniqueSorted(stones.map((s) => s.shape)),
  treatments: ['Unheated', 'Heated', 'Unspecified'] as Treatment[],
  caratMin: Math.floor(Math.min(...stones.map((s) => s.carat)) * 10) / 10,
  caratMax: Math.ceil(Math.max(...stones.map((s) => s.carat)) * 10) / 10,
};

export const swatchStyle = (colour: string): string => {
  const value = (COLOUR_SWATCH as Record<string, string>)[colour] ?? '#CFC9C1';
  return value.startsWith('linear-gradient') ? `background-image:${value}` : `background-color:${value}`;
};

/* ----------------------------------------------------------------- display */

export const formatCarat = (carat: number): string => `${carat.toFixed(2)} ct`;

export const statusLabel: Record<Status, string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
};

/** One-line summary used in cards, meta descriptions and WhatsApp messages. */
export const summaryOf = (s: Stone): string =>
  `${formatCarat(s.carat)} · ${s.shape} · ${s.treatment === 'Unspecified' ? 'Treatment unspecified' : s.treatment}`;

export const metaDescriptionOf = (s: Stone): string =>
  `${s.title} — ${formatCarat(s.carat)} ${s.shape.toLowerCase()} ${s.variety.toLowerCase()}, ${s.treatment.toLowerCase()}, from ${s.origin}. ${s.colourDescription}.`.slice(
    0,
    180,
  );

/* ---------------------------------------------------------------- whatsapp */

/** Builds a wa.me link with a prefilled message. The buyer never types the SKU. */
export function whatsappLink(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export function stoneInquiryMessage(s: Stone): string {
  if (s.status === 'sold') {
    return `Hello — I saw ${s.sku} (${s.title}) on your site and know it is sold. Do you have anything similar coming?`;
  }
  return `Hello — I'm interested in ${s.sku}, the ${formatCarat(s.carat)} ${s.title}. Is it still ${s.status === 'reserved' ? 'possible to be next in line' : 'available'}?`;
}
