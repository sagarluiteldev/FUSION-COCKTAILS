export type SpiritId =
  | "gin"
  | "tequila"
  | "vodka"
  | "rum"
  | "whiskey"
  | "zero-proof";

export interface Drink {
  slug: string;
  index: string;
  name: string;
  spiritId: SpiritId;
  spiritLabel: string;
  ingredients: string;
  price: string;
  glass: string;
  bg: string;
  deepInk: string;
  image: string;
  signature: boolean;
  aboutLead: string;
  aboutBody: string;
  aboutNote: string;
}

export interface SpiritCategory {
  id: SpiritId;
  index: string;
  name: string;
  note: string;
  hoverBg: string;
  image: string;
}

export interface BarEvent {
  date: string;
  time: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  featuredOnHome: boolean;
}

export interface BarSpace {
  title: string;
  description: string;
  bg: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const IMAGES = {
  lagoon:
    "https://framerusercontent.com/images/xOjoPj7fY7jhHx4rW5xMtpk85E.webp?width=1440&height=1800",
  verde:
    "https://framerusercontent.com/images/L6JNaZKdseTdK4rctNrrlDZU81Y.webp?width=1439&height=1800",
  bramble:
    "https://framerusercontent.com/images/5dYjtrrZxHBGprBBoWhSZFbs.webp?width=1280&height=1600",
  sunrise:
    "https://framerusercontent.com/images/goR2XitQj5fsBj3njzSkrd2jutQ.webp?width=1439&height=1800",
  cherry:
    "https://framerusercontent.com/images/tsQnZStyAMXrstrmkdYu0fcnols.webp?width=1441&height=1800",
  garden:
    "https://framerusercontent.com/images/75G7R5fGwd9FlChyPZ4cAkcqU8.webp?width=1800&height=1200",
  paloma:
    "https://framerusercontent.com/images/iHWUWD5ztVPiOnRf7Dd15uUCk2g.webp?width=1800&height=1200",
  riptide:
    "https://framerusercontent.com/images/NEnHKQ54MBJOXqiOPNpRDpgIlLo.webp?width=1356&height=1800",
  clink:
    "https://framerusercontent.com/images/Mqagom4suiFzYjg7TPwsRsalsTc.webp?width=1800&height=1200",
  bartender:
    "https://framerusercontent.com/images/BDVfIAEQ7YRxOAquW51V5vGUw.webp?width=1200&height=1800",
  guest:
    "https://framerusercontent.com/images/nMe5IcI9oRwGA1QVjT4fZtUtF7c.webp?width=1236&height=1800",
  table:
    "https://framerusercontent.com/images/KmsTPVDnjHPUf5MvXhcF4OdUA.webp?width=1416&height=1680",
  floating:
    "https://framerusercontent.com/images/TsUavc5pihIKkNYjeGs4kvdPw.webp?width=1440&height=1800",
} as const;

export const DRINKS: Drink[] = [
  {
    slug: "lagoon",
    index: "01",
    name: "Lagoon",
    spiritId: "gin",
    spiritLabel: "Gin",
    ingredients: "Blue curaçao, black cherry, sea salt",
    price: "$16",
    glass: "COUPE",
    bg: "#8fd6d0",
    deepInk: "#08484a",
    image: IMAGES.lagoon,
    signature: true,
    aboutLead:
      "Gin shaken with blue curaçao and a little sea salt, served up with a black cherry on a gold pick.",
    aboutBody:
      "Bright, clean and a touch briny. The one most people order first.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "garden",
    index: "02",
    name: "Garden",
    spiritId: "gin",
    spiritLabel: "Gin",
    ingredients: "Strawberry, cucumber, mint",
    price: "$14",
    glass: "HIGHBALL",
    bg: "#f5cd7a",
    deepInk: "#5e3d00",
    image: IMAGES.garden,
    signature: false,
    aboutLead:
      "London dry gin poured over muddled strawberries, pressed cucumber and fresh mint syrup.",
    aboutBody:
      "Crisp, herbaceous and easy to sip from late afternoon into the evening.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "verde",
    index: "02",
    name: "Verde",
    spiritId: "tequila",
    spiritLabel: "Tequila",
    ingredients: "Lime, jalapeño, salted rim",
    price: "$15",
    glass: "ROCKS",
    bg: "#c8df63",
    deepInk: "#334a00",
    image: IMAGES.verde,
    signature: true,
    aboutLead:
      "Blanco tequila shaken hard with fresh lime juice and sliced green jalapeño over clear ice.",
    aboutBody:
      "Sharp citrus up front with a slow, clean heat that lingers on a sea-salted rim.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "paloma",
    index: "04",
    name: "Paloma",
    spiritId: "tequila",
    spiritLabel: "Tequila",
    ingredients: "Pink grapefruit, thyme, soda",
    price: "$14",
    glass: "HIGHBALL",
    bg: "#ffb59a",
    deepInk: "#752408",
    image: IMAGES.paloma,
    signature: false,
    aboutLead:
      "Blanco tequila lengthened with pressed pink grapefruit, garden thyme cordial and chilled soda.",
    aboutBody:
      "Dry, lightly bitter and built tall for warm nights on the terrace.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "bramble",
    index: "03",
    name: "Bramble",
    spiritId: "vodka",
    spiritLabel: "Vodka",
    ingredients: "Blackberry, butterfly pea, mint",
    price: "$17",
    glass: "ROCKS",
    bg: "#d6aee2",
    deepInk: "#55206c",
    image: IMAGES.bramble,
    signature: true,
    aboutLead:
      "Butterfly-pea-steeped vodka layered over pebble ice with house blackberry reduction and slapped mint.",
    aboutBody:
      "Rich dark berry fruit balanced by crisp citrus and a floral finish.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "sunrise",
    index: "04",
    name: "Sunrise",
    spiritId: "rum",
    spiritLabel: "Rum",
    ingredients: "Orange, grenadine, morello cherry",
    price: "$15",
    glass: "COLLINS",
    bg: "#ffc94f",
    deepInk: "#8a2e05",
    image: IMAGES.sunrise,
    signature: true,
    aboutLead:
      "Golden rum built over tall ice with fresh orange juice, house pomegranate grenadine and a morello cherry.",
    aboutBody:
      "Sun-bright citrus with deep ruby sweetness settling softly toward the base.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "riptide",
    index: "07",
    name: "Riptide",
    spiritId: "rum",
    spiritLabel: "Rum",
    ingredients: "Blue curaçao, pineapple, lime",
    price: "$15",
    glass: "HURRICANE",
    bg: "#86d5e6",
    deepInk: "#074352",
    image: IMAGES.riptide,
    signature: false,
    aboutLead:
      "White rum whipped with roasted pineapple, bitter orange curaçao and freshly squeezed lime.",
    aboutBody:
      "Tropical, vibrant and cold—a holiday pour without the heavy syrup.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "cherry",
    index: "05",
    name: "Cherry",
    spiritId: "whiskey",
    spiritLabel: "Whiskey",
    ingredients: "Sour cherry, bitters, soda",
    price: "$16",
    glass: "ROCKS",
    bg: "#f6a9be",
    deepInk: "#7f1335",
    image: IMAGES.cherry,
    signature: true,
    aboutLead:
      "Small-batch whiskey stirred with tart sour cherry shrub, aromatic bitters and a crisp lift of soda.",
    aboutBody:
      "Deep, gently spiced and lightly dry—made for the last round of the night.",
    aboutNote:
      "Ask for it zero-proof, or tell us about allergies before you order.",
  },
  {
    slug: "daylight",
    index: "09",
    name: "Daylight",
    spiritId: "zero-proof",
    spiritLabel: "Zero-proof",
    ingredients: "Botanicals, pink grapefruit, soda",
    price: "$9",
    glass: "WINE",
    bg: "#9fddeb",
    deepInk: "#0b4657",
    image: IMAGES.clink,
    signature: false,
    aboutLead:
      "Distilled non-alcoholic botanicals poured over large ice with tart pink grapefruit and sparkling soda.",
    aboutBody:
      "All the ritual, aroma and bite of a proper cocktail with zero alcohol.",
    aboutNote:
      "Naturally alcohol-free. Tell us about any allergies before you order.",
  },
];

export const SIGNATURE_DRINKS: Drink[] = DRINKS.filter((d) => d.signature);

export const SPIRITS: SpiritCategory[] = [
  {
    id: "gin",
    index: "01",
    name: "Gin",
    note: "Bright, botanical and dry",
    hoverBg: "#8fd6d0",
    image: IMAGES.lagoon,
  },
  {
    id: "tequila",
    index: "02",
    name: "Tequila",
    note: "Citrus, salt and a little heat",
    hoverBg: "#c8df63",
    image: IMAGES.verde,
  },
  {
    id: "vodka",
    index: "03",
    name: "Vodka",
    note: "Clean, fruity and floral",
    hoverBg: "#d6aee2",
    image: IMAGES.bramble,
  },
  {
    id: "rum",
    index: "04",
    name: "Rum",
    note: "Tropical, golden and sweet",
    hoverBg: "#ffc94f",
    image: IMAGES.sunrise,
  },
  {
    id: "whiskey",
    index: "05",
    name: "Whiskey",
    note: "Rich, stirred and bitter",
    hoverBg: "#f6a9be",
    image: IMAGES.cherry,
  },
  {
    id: "zero-proof",
    index: "06",
    name: "Zero-proof",
    note: "All the ritual, no alcohol",
    hoverBg: "#9fddeb",
    image: IMAGES.clink,
  },
];

export const EVENTS: BarEvent[] = [
  {
    date: "NOV 6, 2026",
    time: "9pm – late",
    title: "Friday Night Vinyl",
    description:
      "Records all night from our resident selectors. No cover before 10.",
    tag: "DJ",
    image: IMAGES.floating,
    featuredOnHome: true,
  },
  {
    date: "NOV 12, 2026",
    time: "7pm – 9pm",
    title: "Tequila Tasting Flight",
    description: "Five pours, small plates and the stories behind them.",
    tag: "TASTING",
    image: IMAGES.paloma,
    featuredOnHome: true,
  },
  {
    date: "NOV 15, 2026",
    time: "5pm – 9pm",
    title: "Sunday Sessions",
    description:
      "A live trio in the lounge and our happy hour menu all evening.",
    tag: "LIVE MUSIC",
    image: IMAGES.guest,
    featuredOnHome: true,
  },
  {
    date: "NOV 19, 2026",
    time: "6:30pm – 8:30pm",
    title: "Cocktail Masterclass",
    description: "Shake three signatures with our bar team, then drink them.",
    tag: "CLASS",
    image: IMAGES.table,
    featuredOnHome: true,
  },
  {
    date: "DEC 31, 2026",
    time: "9pm – 2am",
    title: "New Year's Eve",
    description: "Bubbles at midnight, a DJ till close and a set menu.",
    tag: "PARTY",
    image: IMAGES.clink,
    featuredOnHome: false,
  },
];

export const GALLERY_PHOTOS = [
  { src: IMAGES.guest, alt: "Guest holding a cocktail" },
  { src: IMAGES.table, alt: "Table of colourful cocktails" },
  { src: IMAGES.clink, alt: "Two glasses clinking by the pool" },
  { src: IMAGES.floating, alt: "Cocktails in mid-air" },
  { src: IMAGES.riptide, alt: "Blue cocktail with a shark float" },
  { src: IMAGES.garden, alt: "Strawberry and cucumber cocktail" },
  { src: IMAGES.bartender, alt: "Bartender with a tray of martinis" },
];

export const BAR_SPACES: BarSpace[] = [
  {
    title: "The bar counter",
    description:
      "Fourteen stools facing the back bar. Best seats for watching the shake.",
    bg: "#8fd6d0",
    image: IMAGES.guest,
    alt: "Guest in a pink suit holding a cocktail",
  },
  {
    title: "The lounge",
    description: "Low sofas, soft light and room for groups of up to twelve.",
    bg: "#ffc94f",
    image: IMAGES.table,
    alt: "Colourful cocktails on a striped tablecloth",
  },
  {
    title: "The terrace",
    description: "Open from April to October, heaters on cooler nights.",
    bg: "#f6a9be",
    image: IMAGES.paloma,
    alt: "Pink grapefruit cocktail in the sun",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Do I need to book?",
    answer:
      "Walk-ins are always welcome at the bar. We recommend booking for Friday and Saturday nights or groups of four or more.",
  },
  {
    question: "Do you have alcohol-free drinks?",
    answer:
      "Yes. Ask the bar for anything zero-proof—we make them with the same fresh juices, house syrups and botanicals.",
  },
  {
    question: "Can I book a private party?",
    answer:
      "Yes, for up to 60 guests. Use the booking form and choose Private event.",
  },
  {
    question: "Is there a dress code?",
    answer:
      "Smart casual. Come comfortable and ready for a long night.",
  },
];

export const RESERVATION_FAQS: FaqItem[] = [
  {
    question: "How long do you hold a table?",
    answer:
      "We hold tables for 15 minutes. Call us if you are running late and we will do our best to keep it.",
  },
  {
    question: "Can I book for a large group?",
    answer:
      "Tables for up to 10 guests can be requested online. For larger groups, choose Private event and we will reply within a day.",
  },
  {
    question: "Is there a minimum spend?",
    answer:
      "There is no minimum spend for regular tables. Private room hires have a bespoke food and drinks minimum.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, just reply to your confirmation email or give us a call before your booking time.",
  },
];
