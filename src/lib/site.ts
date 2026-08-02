// ─────────────────────────────────────────────────────────────
//  Central site content. Edit business details, nav, and services
//  here — every page reads from this file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Lomna Machine Products Ltd",
  shortName: "Lomna",
  wordmark: "LOMNA",
  tagline: "Machine Products Ltd",
  established: 1973,
  description:
    "Custom machining and TSSA-certified welded & non-welded industrial fittings — engineered to exacting tolerances for industry across the GTA.",
  region: "Etobicoke–Mississauga",
  phone: "+14162333136",
  phoneDisplay: "(416) 233-3136",
  address: {
    line1: "126 The West Mall",
    city: "Etobicoke",
    province: "ON",
    postal: "M9C 1B9",
    country: "Canada",
  },
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
    { day: "Saturday", time: "Closed" },
    { day: "Sunday", time: "Closed" },
  ],
  mapsQuery: "126 The West Mall, Etobicoke, ON M9C 1B9",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type Capability = {
  title: string;
  blurb: string;
  icon: string; // lucide icon name
  points: string[];
  image?: string;
  /** object-position for the photo crop */
  imagePos?: string;
};

export const capabilities: Capability[] = [
  {
    title: "Precision Machining",
    blurb:
      "Tight-tolerance turning, boring, and internal threading — like this 304 stainless coupling, cut and finished to print.",
    icon: "Settings2",
    points: [
      "Turning, boring & facing",
      "Internal (female) & external threading",
      "Tolerances to ±0.001″",
    ],
    image: "/services/precision-machining.jpg",
    imagePos: "object-[center_30%]",
  },
  {
    title: "Custom Machining",
    blurb:
      "Build-to-print and build-to-spec parts, plus the secondary operations — drilling, tapping, countersinking — that finish them.",
    icon: "Ruler",
    points: [
      "Work from a drawing, a sample, or a worn part",
      "Drilling, tapping & countersinking",
      "Repairs, retrofits & modifications",
    ],
    image: "/services/custom-machining.jpg",
    imagePos: "object-[center_62%]",
  },
  {
    title: "Welded Industrial Fittings",
    blurb:
      "Pipe and fittings machined, threaded, and prepped for welded assemblies — TSSA-certified for regulated pressure applications.",
    icon: "Flame",
    points: [
      "TSSA-certified fabrication",
      "Pipe spools & pressure-rated assemblies",
      "Machined weld preps & threaded ends",
    ],
    image: "/services/welded-fittings.jpg",
    imagePos: "object-[center_58%]",
  },
  {
    title: "Non-Welded Fittings",
    blurb:
      "Threaded and mechanically-joined fittings cut on our own machines — from small nipples to large-diameter aluminum.",
    icon: "Wrench",
    points: [
      "Threaded nipples, couplings & flanged fittings",
      "Aluminum, stainless & carbon steel",
      "Custom sizes and lengths to order",
    ],
    image: "/services/non-welded-fittings.jpg",
    imagePos: "object-[center_45%]",
  },
];

export type WorkItem = {
  title: string;
  category: string;
  desc?: string;
  src?: string;
};

export const workItems: WorkItem[] = [
  {
    title: "Threaded Aluminum Nipples",
    category: "Fittings",
    src: "/work/threaded-nipples.jpg",
    desc: "Precision-threaded aluminum pipe nipples — turned and threaded in-house to exacting tolerances.",
  },
  {
    title: "Machined Pipe Fittings",
    category: "Fittings",
    src: "/work/machined-fittings.jpg",
    desc: "A range of custom stainless nipples and swage (reducing) fittings, machined to size and finish.",
  },
  {
    title: "Stainless Steel Elbow",
    category: "Fittings",
    src: "/work/stainless-elbow.jpg",
    desc: "A large stainless butt-weld elbow, machined and prepped for a pressure application.",
  },
  {
    title: "Large Aluminum Component",
    category: "Machining",
    src: "/work/aluminum-part.jpg",
    desc: "A large-diameter 6061-T6 aluminum part with precision-bored ports.",
  },
  {
    title: "Production Run",
    category: "Machining",
    src: "/work/production-run.jpg",
    desc: "Threaded nipples staged for a production order — from one-offs to full runs.",
  },
  {
    title: "Pipe Threading Machine",
    category: "Shop",
    src: "/work/pipe-threader.jpg",
    desc: "Our dual-head pipe threading machine — where nipples and pipe spools get their threads cut.",
  },
  {
    title: "CNC Turning Centre",
    category: "Shop",
    src: "/work/cnc-lathe.jpg",
    desc: "Our CNC lathe, where the turning and threading is done — the threading chart is never far away.",
  },
  {
    title: "Turning in Progress",
    category: "Shop",
    src: "/work/turning.jpg",
    desc: "A turning operation mid-cycle inside the CNC lathe.",
  },
  {
    title: "Engine Lathe",
    category: "Shop",
    src: "/work/engine-lathe.jpg",
    desc: "Manual turning on the shop's large engine lathe for big-diameter work.",
  },
  {
    title: "Material & Stock Racking",
    category: "Shop",
    src: "/work/stock-racking.jpg",
    desc: "Bar stock, tube and pipe on the cantilever racks, with machined fittings and elbows shelved and ready — served by the overhead crane.",
  },
];

export const stats = [
  { value: "50+", label: "Years in business" },
  { value: "TSSA", label: "Certified fittings" },
  { value: "±.001″", label: "Machining tolerance" },
  { value: "GTA", label: "Etobicoke–Mississauga" },
];
