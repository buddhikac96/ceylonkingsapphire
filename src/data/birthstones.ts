import { stones, type Stone } from '../lib/stones';

export interface Match {
  varieties: string[];
  /** Optional narrowing on the canonical colour value. */
  colours?: string[];
}

export interface BirthstoneMonth {
  slug: string;
  /** 1–12 */
  index: number;
  name: string;
  /** The gems the trade traditionally assigns to this month. */
  traditional: string[];
  /** What Sri Lanka actually produces for this month. May be empty — see `substituteNote`. */
  primary: Match;
  /** Ceylon stones offered honestly as an alternative, not as the birthstone itself. */
  alternative?: Match;
  /** Shown above the alternative grid. Required whenever `alternative` is set. */
  substituteNote?: string;
  intro: string[];
  lookFor: string;
}

/**
 * Birthstone is derived from `variety` (and sometimes `colour`) — it is deliberately
 * not a field on the stone, and deliberately not a filter. See the spec, §6.
 */
export const months: BirthstoneMonth[] = [
  {
    slug: 'january',
    index: 1,
    name: 'January',
    traditional: ['Garnet'],
    primary: { varieties: ['Garnet'] },
    intro: [
      'January gets garnet, and garnet has an image problem it does not deserve. Most people picture the small, dark, wine-red stones set into Victorian mourning jewellery — and that is one garnet out of a family of several, only one of which Sri Lanka is known for.',
      'The Ceylon garnets worth your attention are rhodolite, which sits between raspberry and purple and stays bright in poor light, and hessonite, the cinnamon-orange stone that Sri Lankan astrology treats with genuine seriousness. Both are almost never treated, which makes them among the most honest stones you can buy.',
    ],
    lookFor: 'Brightness in low light. A garnet that goes black indoors is a cheap garnet.',
  },
  {
    slug: 'february',
    index: 2,
    name: 'February',
    traditional: ['Amethyst'],
    primary: { varieties: ['Amethyst'] },
    alternative: { varieties: ['Sapphire', 'Spinel'], colours: ['Purple'] },
    substituteNote:
      'Sri Lanka is not a major amethyst source. If you want a purple stone from this island that will outlast you, purple sapphire and lavender spinel are the serious answer.',
    intro: [
      'Amethyst was a stone for cardinals and emperors until Brazil found mountains of it in the nineteenth century and the price collapsed. That history is why a large, clean amethyst costs less today than a small, ordinary sapphire.',
      'It is still beautiful, and it is still the right stone if you want size for your money. What separates good amethyst from the bin material is the red flash that appears in the purple when you tilt it toward a light.',
    ],
    lookFor: 'Red secondary flashes inside the purple, and no colour banding across the table.',
  },
  {
    slug: 'march',
    index: 3,
    name: 'March',
    traditional: ['Aquamarine', 'Bloodstone'],
    primary: { varieties: ['Beryl'] },
    alternative: { varieties: ['Sapphire', 'Zircon'], colours: ['Blue'] },
    substituteNote:
      'Sri Lankan aquamarine exists but is uncommon — most stones sold as "Ceylon aqua" are not. A pale blue sapphire does the same job in a harder material.',
    intro: [
      'Aquamarine is beryl, the same species as emerald, coloured by iron rather than chromium. Almost all of it on the market has been heated to drive the green out of the blue, a treatment that has been standard for a century and is permanent.',
      'It is a calm, transparent, undramatic stone, and it wants to be cut large and simple. A step cut in a pale aquamarine looks like a window into water. That is the whole appeal and it is enough.',
    ],
    lookFor: 'Transparency over saturation. Aquamarine is pale by nature; a dark one is usually a different stone.',
  },
  {
    slug: 'april',
    index: 4,
    name: 'April',
    traditional: ['Diamond'],
    primary: { varieties: [] },
    alternative: { varieties: ['Sapphire', 'Zircon'], colours: ['White'] },
    substituteNote:
      'I do not sell diamonds. There are none in Sri Lanka, I have no expertise in grading them, and you should buy them from someone who does.',
    intro: [
      'April is the difficult month for a Ceylon dealer to write about honestly. The birthstone is diamond, this island has never produced one, and the correct answer to "do you have an April stone" is no.',
      'What Sri Lanka does have is the two natural materials that jewellers reached for before synthetic diamond substitutes existed: colourless sapphire, which is second only to diamond in hardness and will survive anything, and white zircon, which has nearly diamond\'s fire and rather less of its durability. Neither is a diamond. Both are real stones with their own case.',
    ],
    lookFor:
      'In white sapphire, a genuinely colourless body — most carries a grey or yellow cast that only shows against a white setting.',
  },
  {
    slug: 'may',
    index: 5,
    name: 'May',
    traditional: ['Emerald'],
    primary: { varieties: [] },
    alternative: { varieties: ['Tourmaline', 'Chrysoberyl', 'Sapphire'], colours: ['Green'] },
    substituteNote:
      'Sri Lanka produces no emerald. Anyone selling you a "Ceylon emerald" is selling you something else, and possibly something dyed.',
    intro: [
      'Emerald comes from Colombia, Zambia and Brazil, and almost every emerald in the trade has been oil-filled to hide fractures — a treatment so universal that untreated stones command several times the price.',
      'The Ceylon green stones are a different proposition entirely: green sapphire, which is tougher than emerald and never needs filling, and green tourmaline, which is scarce here and worth looking at when it appears. Neither will be mistaken for an emerald by anyone who knows emeralds. Both will still be intact in fifty years.',
    ],
    lookFor: 'In green sapphire, whether the colour is a true green or a yellow-green — the difference is most of the price.',
  },
  {
    slug: 'june',
    index: 6,
    name: 'June',
    traditional: ['Moonstone', 'Alexandrite', 'Pearl'],
    primary: { varieties: ['Moonstone', 'Alexandrite'] },
    intro: [
      'June is Sri Lanka\'s month. Two of its three birthstones come out of this island in better quality than almost anywhere else, and both are in this collection.',
      'Meetiyagoda, on the south-west coast, produces the blue-sheen moonstone that the rest of the world grades against. And Ratnapura alexandrite — the stone that reads bluish-green in daylight and raspberry under a lamp — is rarer than fine sapphire and priced accordingly. If you were born in June and you want a stone with a story attached to a place, you are unusually well served.',
    ],
    lookFor:
      'In moonstone, sheen that moves across the whole dome rather than sitting in one patch. In alexandrite, how complete the colour change is — ask for photographs in both lights.',
  },
  {
    slug: 'july',
    index: 7,
    name: 'July',
    traditional: ['Ruby'],
    primary: { varieties: ['Ruby'] },
    intro: [
      'Ruby is corundum, the same mineral as sapphire, coloured red by chromium. The distinction between a ruby and a pink sapphire is a line drawn by labs and dealers, not by nature, and different countries draw it in different places.',
      'Ceylon ruby is lighter than Burmese and there is no point pretending otherwise. What it has instead is fluorescence: Sri Lankan rubies are low in iron, which means they glow in sunlight where darker material goes flat. A bright Ceylon ruby on a hand outdoors does something a deeper Burmese stone cannot.',
    ],
    lookFor: 'Whether the stone is heated, stated plainly. Most ruby on the market is. It should never be a surprise.',
  },
  {
    slug: 'august',
    index: 8,
    name: 'August',
    traditional: ['Peridot', 'Spinel', 'Sardonyx'],
    primary: { varieties: ['Spinel'] },
    substituteNote:
      'Peridot is August\'s older birthstone and does not come from Sri Lanka. Spinel was added to the month in 2016, and Ceylon spinel is world-class.',
    alternative: { varieties: ['Chrysoberyl'], colours: ['Green'] },
    intro: [
      'Spinel spent most of history being mistaken for ruby — the Black Prince\'s Ruby in the British Imperial State Crown is a spinel, and so is the Timur Ruby. It was only separated as a species in the eighteenth century, by which point several crown jewels had been misfiled.',
      'It is now the connoisseur\'s stone: essentially never treated, harder than most people assume, and available in colours no other species offers — hot pink, grey-lavender, and a blue that owes nothing to sapphire. If you already own sapphire, spinel is the stone that surprises you.',
    ],
    lookFor: 'Untreated is the norm for spinel, not a premium claim. Be suspicious of anyone charging extra for it.',
  },
  {
    slug: 'september',
    index: 9,
    name: 'September',
    traditional: ['Sapphire'],
    primary: { varieties: ['Sapphire'] },
    intro: [
      'This is the month the island is famous for. Sri Lanka has been mining sapphire for over two thousand years — Marco Polo wrote about it, the Romans traded for it, and the alluvial gravels around Ratnapura are still producing.',
      'Ceylon sapphire is defined by its brightness. The stones are lower in iron than Australian or Thai material, which is why they stay blue under a lamp instead of going black. Cornflower and royal blue are the famous colours, but the island produces the full range: yellow, pink, white, the salmon-pink padparadscha, and grey star stones with a six-legged asterism.',
    ],
    lookFor:
      'Heated or unheated, stated on the listing, not on request. It is the single most value-relevant fact about a sapphire.',
  },
  {
    slug: 'october',
    index: 10,
    name: 'October',
    traditional: ['Opal', 'Tourmaline'],
    primary: { varieties: ['Tourmaline'] },
    alternative: { varieties: ['Sapphire', 'Spinel'], colours: ['Pink'] },
    substituteNote:
      'Sri Lanka produces no opal and very little tourmaline. Pink sapphire and pink spinel give October the colour it is associated with, in materials this island is actually good at.',
    intro: [
      'October has two birthstones and Sri Lanka is a serious source for neither. Opal is Australian and Ethiopian, and it is a delicate, water-bearing material that needs careful handling. Tourmaline is mostly Brazilian and African.',
      'What the island offers October is pink — pink sapphire in particular, where Ceylon material quietly outperforms most of the world at every size. It is unheated more often than the rest of the corundum family, it is hard enough for daily wear, and it is the colour October wants.',
    ],
    lookFor: 'In pink sapphire, whether the pink holds up under indoor light or drops toward grey.',
  },
  {
    slug: 'november',
    index: 11,
    name: 'November',
    traditional: ['Topaz', 'Citrine'],
    primary: { varieties: ['Topaz'] },
    alternative: { varieties: ['Sapphire'], colours: ['Yellow'] },
    substituteNote:
      'Most blue topaz on the market is irradiated colourless material, and most "citrine" is heated amethyst. Yellow sapphire is the durable, natural November stone.',
    intro: [
      'November is the golden month, and it is also the month where the trade takes the most liberties. The bright blue topaz in every mall display was colourless rock treated with radiation. Much of the citrine was amethyst in an oven. Both are legal, stable and cheap — and both should be disclosed.',
      'Sri Lanka produces natural sherry-coloured topaz, and it produces yellow sapphire, which is the stone I would actually recommend: harder, rarer, and in the unheated grades genuinely scarce. It also carries real weight in Sri Lankan astrology as the stone of Jupiter.',
    ],
    lookFor: 'In yellow sapphire, colour that stays golden rather than sliding into brown at the edges.',
  },
  {
    slug: 'december',
    index: 12,
    name: 'December',
    traditional: ['Zircon', 'Tanzanite', 'Turquoise'],
    primary: { varieties: ['Zircon'] },
    alternative: { varieties: ['Sapphire', 'Spinel'], colours: ['Blue'] },
    substituteNote:
      'Tanzanite comes from one hill in Tanzania and turquoise from arid mining regions elsewhere. Zircon is December\'s Ceylon stone, and Ratnapura is one of its classic sources.',
    intro: [
      'Zircon is the oldest mineral ever dated on this planet — a grain from Western Australia has been measured at 4.4 billion years — and it deserves better than being confused with cubic zirconia, which is a synthetic with a similar name and nothing else in common.',
      'Blue zircon is heated brown material, without exception: no seller anywhere has an unheated blue zircon, and anyone who claims one is confused or lying. What you get for accepting that treatment is dispersion close to diamond. Nothing else in this collection throws fire like it.',
    ],
    lookFor:
      'Facet edges. Zircon is softer than sapphire and abrades over decades of daily wear — better in a pendant than a ring you never take off.',
  },
];

export const monthBySlug = (slug: string): BirthstoneMonth | undefined =>
  months.find((m) => m.slug === slug.toLowerCase());

const matches = (stone: Stone, match?: Match): boolean => {
  if (!match || match.varieties.length === 0) return false;
  if (!match.varieties.includes(stone.variety)) return false;
  if (match.colours && !match.colours.includes(stone.colour)) return false;
  return true;
};

/** Stones that genuinely are this month's birthstone. */
export const primaryStonesFor = (m: BirthstoneMonth): Stone[] =>
  stones.filter((s) => s.status !== 'sold' && matches(s, m.primary));

/** Ceylon stones offered as an honest alternative when the island has no such gem. */
export const alternativeStonesFor = (m: BirthstoneMonth): Stone[] =>
  stones.filter(
    (s) => s.status !== 'sold' && !matches(s, m.primary) && matches(s, m.alternative),
  );

/** Months a given stone appears on — used for cross-linking from the stone page. */
export const monthsForStone = (stone: Stone): BirthstoneMonth[] =>
  months.filter((m) => matches(stone, m.primary) || matches(stone, m.alternative));
