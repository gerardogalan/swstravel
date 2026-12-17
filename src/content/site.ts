/**
 * Somewhere With Sarah — all editable content lives in this file.
 *
 * Change the words, the email, the Instagram handle, or the Google Form
 * here, then rebuild. Page layout does not need to change for ordinary edits.
 *
 * Photos are free to use under the Unsplash License:
 * https://unsplash.com/license
 */

export const site = {
  name: "Somewhere With Sarah Travel",
  founder: "Sarah MacDonald",
  domain: "swstravel.ca",
  url: "https://swstravel.ca",
  locale: "en-CA",

  /**
   * Public contact address. Used in the footer, structured data, and the contact form.
   */
  email: "info@swstravel.ca",

  /**
   * Instagram handle, without the @.
   * The site builds the profile link from this.
   * Set to "" to hide every Instagram link.
   */
  instagramHandle: "_somewhere_with_sarah",

  /**
   * Public Web3Forms access key. The contact form posts enquiries to `email`.
   */
  web3formsAccessKey: "44d966bb-0808-4bf3-8b57-abef89707464",

  /**
   * Unused. The contact form sends through Web3Forms to `email`.
   */
  googleFormEmbedUrl: "",

  tagline: "Where extraordinary stays become unforgettable memories.",

  defaultDescription:
    "Somewhere With Sarah Travel plans exceptional stays, with exclusive privileges and personalized service from the first conversation.",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
] as const;

export const pages = {
  home: {
    title: "Somewhere With Sarah Travel",
    description:
      "Exceptional destinations, remarkable properties, and exclusive privileges, planned personally by Somewhere With Sarah Travel.",
    heading: "Where extraordinary stays become unforgettable memories.",
    heroLede:
      "Discover exceptional destinations, remarkable properties and exclusive privileges, paired with personalized planning and a level of service that makes all the difference.",
    cta: "Let’s plan your getaway",
    benefitsHeading: "Exceptional stays. Even better benefits.",
    benefitsSub: "An elevated experience, with exclusive extras.",
    benefitsBody: [
      "Through our preferred partnerships with the world’s most exceptional hotels, resorts and luxury travel network, we offer access to exclusive amenities, VIP recognition and added privileges that elevate your stay.",
      "And the best part? These benefits are often available at no additional cost when you book eligible stays through Somewhere With Sarah Travel.",
    ],
    extrasHeading: "The extras that make all the difference",
    benefitsClose: "An exceptional stay, made even more rewarding.",
    experienceEyebrow: "The experience",
    experienceHeading: "Thoughtfully planned. Exceptional in every detail.",
    experienceIntro: [
      "Every memorable trip starts with the right details. From choosing the perfect property to discovering experiences worth travelling for, we bring together the destinations, accommodations, and thoughtful touches that make a getaway truly exceptional.",
      "From your first enquiry to the moment you return home, expect attentive, personalized service every step of the way. We’re here for the big decisions and the little details alike — offering thoughtful recommendations, coordinating arrangements and making sure nothing is overlooked.",
      "Whether you’re dreaming of a European summer, a tropical family escape, a romantic retreat, or an adventure somewhere new, we’re here to make the entire experience seamless.",
    ],
    whyEyebrow: "Why book with Sarah?",
    whyHeading: "Exceptional travel begins with the right connections.",
    whyLead: "The right travel advisor makes all the difference.",
    whyBody: [
      "It’s knowing which hotel is worth the splurge, which room to request, where to stay and which experiences are truly worth your time.",
      "It’s having someone who knows the industry, has relationships with the people who make things happen and genuinely cares about how your trip turns out.",
    ],
    whyListHeading: "When you book through Somewhere With Sarah, you get:",
    whyClose: "Exceptional connections. Personalized attention. A level of care that makes all the difference.",
    meetEyebrow: "Meet Sarah",
    meetHeading: "Hi, I’m Sarah! Founder of Somewhere With Sarah Travel.",
    meetBody: [
      "I’m a firm believer that the best trips aren’t simply about where you go. They’re about how you experience it.",
      "Having travelled extensively around the world, both before and after becoming a mom, I’ve come to appreciate just how much the little things matter. The right hotel, the perfect room, a thoughtful welcome, an unforgettable meal, or an experience you never could have planned yourself. These are the details that turn a great vacation into something truly memorable.",
      "With an extensive background in design and customer service, I’ve always been drawn to the finer details and the art of creating exceptional experiences. I believe outstanding service is never just about meeting expectations — it’s about anticipating needs, going the extra mile, and making people feel genuinely looked after.",
      "That philosophy is at the heart of Somewhere With Sarah Travel. I bring together a passion for discovering extraordinary destinations, an appreciation for beautiful properties, and a commitment to providing an unparalleled level of personalized service.",
      "Whether you’re planning a romantic escape, travelling with little ones or dreaming of a once-in-a-lifetime adventure, my goal is to make every detail feel considered, every experience feel special, and the entire process feel effortless.",
      "Because the smallest details often create the biggest memories.",
    ],
    closeHeading: "Somewhere extraordinary is waiting.",
    closeBody: [
      "Whether you have a destination in mind or are simply dreaming about your next escape, we’d love to help bring it to life.",
      "From discovering the perfect property and unlocking exclusive hotel privileges to taking care of every thoughtful detail along the way, we’ll make sure your next getaway is every bit as special as you’ve imagined.",
      "Let’s start planning something unforgettable.",
    ],
    hospitalityHeading: "Connected to the world’s best in hospitality.",
  },
  contact: {
    title: "Contact | Somewhere With Sarah Travel",
    description:
      "Tell Sarah about the getaway you have in mind. She personally reviews every enquiry.",
    eyebrow: "Contact",
    heading: "Let’s start planning something extraordinary.",
    intro: [
      "Every unforgettable getaway starts with an idea. Perhaps you have a destination in mind, a special occasion to celebrate or simply a desire to escape somewhere wonderful.",
      "Whatever you’re dreaming of, I’d love to hear about it. Tell me a little about what you have in mind, and together we’ll start bringing your next travel experience to life.",
      "From the initial conversation to the smallest details along the way, you’ll receive personalized attention and thoughtful guidance every step of the way.",
    ],
    promptsHeading: "Tell me a little about your trip",
    promptsLead: "I’d love to know:",
    prompts: [
      "Where you’re dreaming of going (if you have a destination in mind).",
      "Who will be travelling.",
      "Your approximate travel dates.",
      "What kind of experience you’re looking for.",
      "Anything else you’d love me to know.",
    ],
    promptsNote: "(No need to have everything figured out. A few details are a wonderful place to start.)",
    nameLabel: "Your name",
    emailLabel: "Best email address",
    phoneLabel: "Phone number",
    destinationLabel: "Where would you love to go?",
    travellersLabel: "Who’s coming along? (Number of people and ages of children, if applicable)",
    datesLabel: "When are you hoping to travel?",
    budgetLabel: "Approximate total budget",
    messageLabel: "Tell me a little about the trip you’re envisioning.",
    sendLabel: "Send",
    emailSubject: "New Travel Inquiry — Somewhere With Sarah",
    formFromName: "Somewhere With Sarah Website",
    instagramLabel: "Instagram",
    thanksHeading: "Your next adventure is one step closer!",
    thanksBody:
      "Thank you for getting in touch! I’m looking forward to hearing more about your travel plans! I’ll personally review your enquiry and be in touch soon to discuss how we can make your next getaway something truly special.",
    anotherLabel: "Write another note",
    errorNote: "That note did not send. Please try again, or email info@swstravel.ca.",
  },
} as const;

export const extras = [
  {
    title: "Room Upgrades",
    text: "Priority consideration for an upgraded room or suite, subject to availability.",
  },
  {
    title: "Daily Complimentary Breakfast",
    text: "Enjoy breakfast included at participating properties.",
  },
  {
    title: "Hotel & Resort Credits",
    text: "Added value towards dining, spa experiences, and more.",
  },
  {
    title: "VIP Recognition & Amenities",
    text: "Welcome gifts, personalized touches, and special recognition.",
  },
  {
    title: "Early Check-In & Late Check-Out",
    text: "More flexibility to enjoy your stay, subject to availability.",
  },
  {
    title: "Exclusive Experiences & Offers",
    text: "Access to select promotions, preferred rates, and special experiences.",
  },
] as const;

export const experiences = [
  {
    number: "01",
    title: "Family getaways",
    paragraphs: [
      "Because travelling with children should be an incredible experience for everyone.",
      "There’s a difference between a hotel that simply accommodates children and one that goes above and beyond to make them feel just as special as the grown-ups. From thoughtful children’s amenities and exceptional kids’ clubs to family-friendly suites and experiences designed with little travellers in mind, we know what makes a family holiday truly work.",
      "With extensive first-hand experience travelling with a child, we understand the details that can make or break a family getaway — and how to find those special places where parents can relax and children can have the time of their lives.",
    ],
  },
  {
    number: "02",
    title: "Romantic escapes",
    paragraphs: [
      "Some occasions deserve somewhere extraordinary. Whether it’s a honeymoon, anniversary, or simply a well-deserved escape for two, we’ll find the beautiful properties, memorable experiences and thoughtful touches that make time away together unforgettable.",
    ],
  },
  {
    number: "03",
    title: "Custom travel & adventures",
    paragraphs: [
      "For those who want to see more, experience more and discover somewhere extraordinary. From multi-destination European itineraries and immersive cultural experiences to bucket-list adventures and far-flung destinations, we’ll bring every detail together to create a journey that’s uniquely yours.",
    ],
  },
  {
    number: "04",
    title: "Group travel & celebrations",
    paragraphs: [
      "The best memories are even better when shared. From milestone birthdays and family reunions to friends’ getaways and special celebrations, we’ll coordinate the accommodations, experiences and logistics to bring everyone together — without leaving you to manage all the moving parts.",
    ],
  },
] as const;

export const whyPoints = [
  "Personalized recommendations tailored to your travel style, priorities and budget.",
  "Access to preferred hotel partnerships and exclusive client benefits.",
  "Insider knowledge and thoughtful hotel and destination recommendations.",
  "Personalized requests and VIP preferences communicated directly to properties.",
  "One point of contact to help coordinate your travel arrangements.",
  "Support and advocacy when the unexpected happens.",
] as const;

export const houses = [
  { name: "Belmond", tone: "caps" },
  { name: "Four Seasons", tone: "italic" },
  { name: "Hyatt Privé", tone: "roman" },
  { name: "IHG", tone: "caps" },
  { name: "Mandarin Oriental", tone: "italic" },
  { name: "Rosewood", tone: "roman" },
  { name: "Shangri-La", tone: "italic" },
  { name: "Six Senses", tone: "roman" },
  { name: "Virtuoso", tone: "caps" },
  { name: "Aman", tone: "caps" },
  { name: "Bvlgari", tone: "caps" },
  { name: "Auberge", tone: "italic" },
  { name: "Cheval Blanc", tone: "italic" },
  { name: "Airelles", tone: "roman" },
  { name: "One & Only", tone: "italic" },
  { name: "Ritz-Carlton Yacht Collection", tone: "quiet" },
] as const;

/** Sarah’s coastal portrait. Native 864×1152; WebP is preferred, JPEG is the fallback. */
export const portrait = {
  alt: "Sarah MacDonald",
  caption: "Sarah MacDonald, founder",
  width: 864,
  height: 1152,
  src: "/images/sarah.jpg",
  webp: "/images/sarah.webp",
  accent: {
    width: 480,
    height: 640,
    src: "/images/sarah-accent.jpg",
    webp: "/images/sarah-accent.webp",
  },
} as const;

const frames = (name: string, widths: readonly number[]) =>
  widths.map((w) => ({ src: `/images/${name}-${w}.webp`, w }));

/**
 * credit and creditUrl are records only. They are not rendered.
 * The Unsplash License does not require attribution.
 */

export const photos = {
  hero: {
    jpg: "/images/hero.jpg",
    webp: frames("hero", [1280, 1920, 2560, 3200]),
    sizes: "110vw",
    width: 3200,
    height: 2070,
    alt: "Aerial view of overwater villas curving along a turquoise lagoon",
    credit: "Nabit Photos",
    creditUrl:
      "https://unsplash.com/photos/tropical-island-resort-in-the-maldives-jzsQADYUNck",
  },
  itinerary: {
    jpg: "/images/itinerary.jpg",
    webp: frames("itinerary", [1200, 1800, 2400, 2800]),
    sizes: "(min-width: 900px) 58vw, 100vw",
    width: 2800,
    height: 1724,
    alt: "Cliffside town above a blue bay, with boats scattered on the water",
    credit: "Sander Crombach",
    creditUrl: "https://unsplash.com/photos/houses-on-mountain-near-body-of-water-dqQPL0hMGOE",
  },
  honeymoon: {
    jpg: "/images/honeymoon.jpg",
    webp: frames("honeymoon", [1200, 1800, 2400]),
    sizes: "(min-width: 900px) 42vw, 100vw",
    width: 2400,
    height: 1600,
    alt: "A hanging daybed on a wooden deck above the sea at sunset",
    credit: "Meg von Haartman",
    creditUrl:
      "https://unsplash.com/photos/a-swing-bed-sitting-on-top-of-a-wooden-pier-c7lPHXMWTjY",
  },
  group: {
    jpg: "/images/group.jpg",
    webp: frames("group", [1200, 1800, 2400]),
    sizes: "(min-width: 900px) 42vw, 100vw",
    width: 2400,
    height: 1600,
    alt: "A wooden walkway between rows of overwater villas on calm blue water",
    credit: "Ish Consul",
    creditUrl:
      "https://unsplash.com/photos/overwater-bungalows-line-a-wooden-path-dejzecdfEwE",
  },
  terrace: {
    jpg: "/images/terrace.jpg",
    webp: frames("terrace", [1100, 1600]),
    sizes: "(min-width: 900px) 38vw, 100vw",
    width: 1600,
    height: 1068,
    alt: "A sunlit clifftop pool and terrace overlooking the open ocean",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/1540541338287-41700207dee6",
  },
  coast: {
    jpg: "/images/coast.jpg",
    webp: frames("coast", [800, 1200]),
    sizes: "(min-width: 900px) 34vw, 100vw",
    width: 1200,
    height: 1600,
    alt: "Whitewashed buildings and blue domes above a bright Mediterranean sea",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/1613395877344-13d4a8e0d49e",
  },
  dolomites: {
    jpg: "/images/dolomites.jpg",
    webp: frames("dolomites", [640, 864]),
    sizes: "(min-width: 900px) 34vw, 86vw",
    width: 864,
    height: 1152,
    alt: "A timber chalet and stone plunge pool beneath the peaks of the Dolomites",
    credit: "Editorial",
    creditUrl: "",
  },
  og: {
    src: "/images/og.jpg",
    width: 1200,
    height: 630,
    alt: "Aerial view of overwater villas on a turquoise lagoon",
    credit: "Nabit Photos",
    creditUrl:
      "https://unsplash.com/photos/tropical-island-resort-in-the-maldives-jzsQADYUNck",
  },
} as const;

export type PhotoKey = keyof typeof photos;

const FORM_HOST = "docs.google.com";

export type FormEmbed =
  | { status: "empty" }
  | { status: "ready"; src: string }
  | { status: "invalid" };

/** Turn the config value into a safe Google Forms embed address, or a reason not to. */
export function resolveFormEmbed(value: string): FormEmbed {
  const trimmed = value.trim();
  if (!trimmed) return { status: "empty" };

  const iframeSrc = trimmed.match(/src\s*=\s*["']([^"']+)["']/i)?.[1];
  const candidate = (iframeSrc ?? trimmed).trim();

  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return { status: "invalid" };
  }

  const isForm =
    url.protocol === "https:" &&
    url.hostname === FORM_HOST &&
    url.pathname.startsWith("/forms/");

  if (!isForm) return { status: "invalid" };

  if (!url.searchParams.has("embedded")) {
    url.searchParams.set("embedded", "true");
  }

  return { status: "ready", src: url.toString() };
}

export function instagramUrl(handle: string): string | null {
  const clean = handle.trim().replace(/^@/, "");
  if (!clean) return null;
  return `https://www.instagram.com/${encodeURIComponent(clean)}/`;
}

export function instagramLabel(handle: string): string | null {
  const clean = handle.trim().replace(/^@/, "");
  if (!clean) return null;
  return `@${clean}`;
}

export function mailtoHref(email: string, subject: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
