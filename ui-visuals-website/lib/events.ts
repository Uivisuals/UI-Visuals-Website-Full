export type EventCategory =
  | "All events"
  | "Competitions"
  | "Workshops"
  | "Ceremonies";

export interface EventStat {
  label: string;
  value: string;
}

export interface EventSubItem {
  number: string;
  title: string;
  description: string;
  editorialTitle?: boolean;
}

export interface EventDetail {
  id: string;
  breadcrumbLabel: string;
  name: string;
  meta: string;
  excerpt: string;
  category: Exclude<EventCategory, "All events">;
  titlePrefix: string;
  titleHighlight?: string;
  metaItems: string[];
  stats: EventStat[];
  overview: string;
  highlightsHeading: string;
  highlights: EventSubItem[];
  tags: string[];
  imageSrc?: string;
}

export const FEATURED_EVENT: EventDetail = {
  id: "designxplore",
  breadcrumbLabel: "DesignXplore",
  name: "DesignXplore",
  meta: "FEATURED · WEEK-LONG FESTIVAL",
  excerpt:
    "A week-long creative competition organised as part of Herald DevFest 2024 — itself the Winning Idea of DevFest 2023. Four sub-events, one closing celebration.",
  category: "Competitions",
  titlePrefix: "DesignXplore: a week-long",
  titleHighlight: "celebration of creative work.",
  metaItems: ["Herald DevFest 2024", "Week-long", "Organised by UI Visuals"],
  stats: [
    { label: "DURATION", value: "7 days" },
    { label: "FORMAT", value: "4 sub-events" },
    { label: "PRIZE", value: "Trophy + cash" },
    { label: "PARTICIPANTS", value: "12+ colleges" },
  ],
  overview:
    "Winning Community of the Year came with prize money, and the community put it toward something worthy of it: DesignXplore, a week-long creative competition organised as part of Herald DevFest 2024 and itself the Winning Idea of DevFest 2023. What started as a single sub-event idea grew into four, each testing a different creative discipline, all leading up to one closing ceremony.",
  highlightsHeading: "Four sub-events, one festival",
  highlights: [
    {
      number: "01",
      title: "360mm Stories",
      description:
        "Teams from different colleges were assigned the same location and tasked with uncovering hidden spots through 5–7 photos and a 2–3 minute video a deep dive into photography and videography.",
    },
    {
      number: "02",
      title: "PixelPurse",
      description:
        "A UI/UX design challenge focused on financial empowerment. Teams prototyped applications to help users manage income and expenses in engaging, educational ways.",
    },
    {
      number: "03",
      title: "NewBasic",
      description:
        "Participants designed a product of their choice  digital prototype or physical object judged on creativity, sustainability, and uniqueness.",
    },
    {
      number: "04",
      title: "कलाक्रम",
      editorialTitle: true,
      description:
        "The closing ceremony, with a live performance by the band Kutumba. Winners of each sub-event were honoured with medals and certificates; the grand winning team received a trophy and cash prize.",
    },
  ],
  tags: ["Competition", "Festival", "DevFest"],
};

export const EVENTS_DIRECTORY: EventDetail[] = [
  {
    id: "360mm-stories",
    breadcrumbLabel: "360mm Stories",
    name: "360mm Stories",
    meta: "DesignXplore · Herald DevFest 2024",
    excerpt:
      "Teams from different colleges were assigned the same location and tasked with uncovering hidden spots through 5–7 photos and a 2–3 minute video.",
    category: "Competitions",
    titlePrefix: "360mm Stories: visual",
    titleHighlight: "storytelling in the field.",
    metaItems: [
      "Herald DevFest 2024",
      "Photography & Video",
      "Organised by UI Visuals",
    ],
    stats: [
      { label: "TRACK", value: "Visual media" },
      { label: "DELIVERABLE", value: "Photos + reel" },
      { label: "FORMAT", value: "Inter-college" },
      { label: "FESTIVAL", value: "DesignXplore" },
    ],
    overview:
      "360mm Stories challenged teams from different colleges to look closer at a shared location and uncover the details most passersby miss. Rather than relying on studio setups, participants worked on location to craft a cohesive visual narrative.",
    highlightsHeading: "Competition format",
    highlights: [
      {
        number: "01",
        title: "Shared location brief",
        description:
          "Every participating team received the same location assignment, putting the focus purely on perspective, framing, and storytelling.",
      },
      {
        number: "02",
        title: "Curated photo series",
        description:
          "Teams submitted 5–7 edited photographs capturing hidden corners, atmosphere, and human stories within the space.",
      },
      {
        number: "03",
        title: "Short documentary film",
        description:
          "Alongside the stills, each team produced a 2–3 minute video weaving together motion, sound, and narrative pacing.",
      },
    ],
    tags: ["Photography", "Videography", "DesignXplore"],
  },
  {
    id: "pixelpurse",
    breadcrumbLabel: "PixelPurse",
    name: "PixelPurse",
    meta: "DesignXplore · Herald DevFest 2024",
    excerpt:
      "A UI/UX design challenge focused on financial empowerment — teams prototyped apps to help users manage income and expenses.",
    category: "Competitions",
    titlePrefix: "PixelPurse: designing for",
    titleHighlight: "financial empowerment.",
    metaItems: ["Herald DevFest 2024", "UI/UX Sprint", "Organised by UI Visuals"],
    stats: [
      { label: "DISCIPLINE", value: "UI/UX design" },
      { label: "FOCUS", value: "FinTech" },
      { label: "OUTPUT", value: "Prototype" },
      { label: "FESTIVAL", value: "DesignXplore" },
    ],
    overview:
      "PixelPurse asked student designers to tackle everyday financial literacy through thoughtful interface and interaction design. Teams researched real budgeting habits and turned insights into approachable digital prototypes.",
    highlightsHeading: "Challenge pillars",
    highlights: [
      {
        number: "01",
        title: "Income & expense clarity",
        description:
          "Interfaces built to make tracking daily spending and savings goals intuitive rather than overwhelming.",
      },
      {
        number: "02",
        title: "Engaging education",
        description:
          "Teams explored micro-interactions and guided flows that help first-time budgeters build lasting habits.",
      },
      {
        number: "03",
        title: "Interactive prototyping",
        description:
          "Submissions were evaluated on usability, visual hierarchy, and how clearly the prototype communicated its core user journey.",
      },
    ],
    tags: ["UI/UX", "Competition", "DesignXplore"],
  },
  {
    id: "newbasic",
    breadcrumbLabel: "NewBasic",
    name: "NewBasic",
    meta: "DesignXplore · Herald DevFest 2024",
    excerpt:
      "Participants designed a product of their choice, judged on creativity, sustainability, and uniqueness — digital or physical.",
    category: "Competitions",
    titlePrefix: "NewBasic: open product",
    titleHighlight: "design without limits.",
    metaItems: [
      "Herald DevFest 2024",
      "Product Design",
      "Organised by UI Visuals",
    ],
    stats: [
      { label: "MEDIUM", value: "Digital / physical" },
      { label: "CRITERIA", value: "Sustainability" },
      { label: "FORMAT", value: "Open brief" },
      { label: "FESTIVAL", value: "DesignXplore" },
    ],
    overview:
      "NewBasic gave participants complete freedom to imagine and design a product from scratch — whether a digital tool or a tangible everyday object — anchored by real-world usefulness and sustainable thinking.",
    highlightsHeading: "Judging criteria",
    highlights: [
      {
        number: "01",
        title: "Creativity & originality",
        description:
          "Fresh takes on everyday problems that challenged conventional assumptions about how products look and work.",
      },
      {
        number: "02",
        title: "Sustainability",
        description:
          "Thoughtful consideration of materials, lifecycle, or digital efficiency so the concept could thrive responsibly.",
      },
      {
        number: "03",
        title: "Uniqueness of execution",
        description:
          "Clear, well-crafted prototypes and pitches demonstrating why the product deserved to exist.",
      },
    ],
    tags: ["Product Design", "Sustainability", "DesignXplore"],
  },
  {
    id: "kalakram",
    breadcrumbLabel: "कलाक्रम",
    name: "कलाक्रम",
    meta: "DesignXplore · Herald DevFest 2024",
    excerpt:
      "The closing ceremony, with a live performance by Kutumba, honoring winners with medals, certificates, and a trophy.",
    category: "Ceremonies",
    titlePrefix: "कलाक्रम: the closing",
    titleHighlight: "celebration of DesignXplore.",
    metaItems: [
      "Herald DevFest 2024",
      "Closing Ceremony",
      "Organised by UI Visuals",
    ],
    stats: [
      { label: "OCCASION", value: "Closing night" },
      { label: "LIVE MUSIC", value: "Kutumba" },
      { label: "HONOURS", value: "Medals + trophy" },
      { label: "FESTIVAL", value: "DesignXplore" },
    ],
    overview:
      "कलाक्रम brought together every participant, mentor, judge, and community member after a week of intense creative sprints. Set to a live performance by Kutumba, the evening celebrated the craft and camaraderie behind DesignXplore.",
    highlightsHeading: "Evening highlights",
    highlights: [
      {
        number: "01",
        title: "Sub-event awards",
        description:
          "Winners across 360mm Stories, PixelPurse, and NewBasic were honoured on stage with medals and certificates.",
      },
      {
        number: "02",
        title: "Grand champion trophy",
        description:
          "The overall winning team took home the DesignXplore grand trophy and cash prize.",
      },
      {
        number: "03",
        title: "Live performance by Kutumba",
        description:
          "Nepali folk instrumental ensemble Kutumba closed the festival with a live set celebrating local culture and creativity.",
      },
    ],
    tags: ["Ceremony", "Festival", "DesignXplore"],
  },
];

export const ALL_EVENTS: EventDetail[] = [FEATURED_EVENT, ...EVENTS_DIRECTORY];

export function getEventById(id: string): EventDetail | undefined {
  return ALL_EVENTS.find((event) => event.id === id);
}
