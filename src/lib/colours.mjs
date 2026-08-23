/**
 * Canonical colour values and their swatch renderings.
 *
 * `colour` on a stone must be one of these keys — the filter chips, the data
 * check and the placeholder generator all read from here. `colourDescription`
 * is the human sentence and is deliberately free prose.
 *
 * Plain .mjs so node scripts and Astro components share one source.
 */
export const COLOUR_SWATCH = {
  Blue: '#2C5AA0',
  Yellow: '#E0A80D',
  Pink: '#DB5B8B',
  Padparadscha: '#E8734A',
  Orange: '#D97B2B',
  Red: '#A32330',
  Purple: '#6E4B8E',
  Green: '#3E7C55',
  White: '#F2F0EC',
  Grey: '#8D8C88',
  Brown: '#8A5A2B',
  'Colour-change': 'linear-gradient(135deg,#3E7C55 0%,#3E7C55 45%,#8E3A63 55%,#8E3A63 100%)',
};

export const COLOURS = Object.keys(COLOUR_SWATCH);

/** Flat colour for a swatch key, usable anywhere a gradient is not. */
export const flatColour = (colour) => {
  const value = COLOUR_SWATCH[colour];
  if (!value) return '#CFC9C1';
  return value.startsWith('linear-gradient') ? '#5E6B58' : value;
};
