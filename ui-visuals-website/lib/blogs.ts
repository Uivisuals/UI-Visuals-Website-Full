export type BlogCategory = "Community" | "Design" | "Events" | "Alumni";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | {
      type: "numberedList";
      items: { number: string; title: string; description: string }[];
    };

export interface BlogPost {
  id: string;
  breadcrumbLabel: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  titlePrefix: string;
  titleHighlight?: string;
  cardTitle: string;
  excerpt: string;
  tags: string[];
  blocks: ArticleBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "five-years-leading-through-visuals",
    breadcrumbLabel: "Five Years of Leading Through Visuals",
    category: "Community",
    date: "August 10, 2026",
    readTime: "7 min read",
    author: "By the Steering Team",
    titlePrefix: "Five years of leading through visuals,",
    titleHighlight: "what we've learnt and where we're going.",
    cardTitle:
      "Five years of leading through visuals, what we've learnt and where we're going",
    excerpt:
      "From a small circle of design-curious students in 2019 to a multi-disciplinary creative community.",
    tags: ["Community", "Story", "Leadership"],
    blocks: [
      {
        type: "paragraph",
        text: "When a small group of students at Herald College Kathmandu gathered in 2019 under Herald DevCorps, there was no grand five-year roadmap — just a shared frustration that design didn't have a home on campus.",
      },
      {
        type: "heading",
        text: "Growing beyond screens",
      },
      {
        type: "paragraph",
        text: "What started with UI/UX critiques and poster workshops gradually pulled in photographers, filmmakers, writers, and developers. Each cohort added a new discipline without losing the habit of learning in the open.",
      },
      {
        type: "quote",
        text: "A community lasts when members stop waiting to be invited and start building the room for whoever comes next.",
      },
      {
        type: "heading",
        text: "Where we're heading next",
      },
      {
        type: "paragraph",
        text: "With four dedicated circles — Creative, Communications, Development, and Operations — the focus is on deeper mentorship, cross-college collaborations, and documenting our work so future batches don't start from scratch.",
      },
    ],
  },
  {
    id: "hackathon-at-5000-metres",
    breadcrumbLabel: "Hackathon at 5,000 Metres",
    category: "Events",
    date: "July 28, 2026",
    readTime: "5 min read",
    author: "By the Operations Circle",
    titlePrefix: "What it was actually like to run a",
    titleHighlight: "hackathon at 5,000 metres.",
    cardTitle: "What it was actually like to run a hackathon at 5,000 metres",
    excerpt:
      "The logistics, the altitude sickness, and why we'd do it again.",
    tags: ["Events", "Operations", "Community"],
    blocks: [
      {
        type: "paragraph",
        text: "Taking a design and build sprint out of the classroom and into high altitude sounded romantic on a whiteboard. In practice, it meant packing backup power banks, acclimatization schedules, and contingency plans for every weather shift.",
      },
      {
        type: "heading",
        text: "Constraints sharpen focus",
      },
      {
        type: "paragraph",
        text: "With limited connectivity and cold evenings, teams stopped over-engineering and focused on solving one real problem clearly. The conversations around the table were sharper than any we'd had in a lecture hall.",
      },
      {
        type: "quote",
        text: "Removing comfort forced everyone to collaborate with twice the clarity and half the ego.",
      },
    ],
  },
  {
    id: "friday-blueprint",
    breadcrumbLabel: "Friday Blueprint",
    category: "Design",
    date: "July 12, 2026",
    readTime: "6 min read",
    author: "By the Creative Circle",
    titlePrefix: "Friday Blueprint: one design",
    titleHighlight: "lesson per week.",
    cardTitle: "Friday Blueprint: one design lesson per week",
    excerpt:
      "12 posts. 12 concepts. What the series taught us about consistent creative practice.",
    tags: ["Design", "Community", "Habits"],
    blocks: [
      {
        type: "paragraph",
        text: "A year ago we set ourselves a small, slightly stubborn rule: publish one design lesson every Friday, no matter how busy the week got. Twelve posts and twelve concepts later, the series is still running  and it taught us more about running a creative community than about design itself.",
      },
      {
        type: "heading",
        text: "Why we started it",
      },
      {
        type: "paragraph",
        text: "Most of our workshops happened in bursts  a hackathon here, a portfolio review there and the gaps in between went quiet. Friday Blueprint was our attempt to fill those gaps with something small enough to actually finish: one concept, one example, one takeaway, every week.",
      },
      {
        type: "quote",
        text: "Consistency beat ambition. A rough post that shipped taught the community more than a polished one that didn't.",
      },
      {
        type: "heading",
        text: "What twelve weeks actually taught us",
      },
      {
        type: "paragraph",
        text: "A few things held up across every post: short beats comprehensive, one clear example beats three vague ones, and a lesson written the night before always reads more honest than one over-polished a week in advance. We also learned that the series worked best as a habit, not a campaign nobody was chasing a launch, we were just showing up.",
      },
      {
        type: "numberedList",
        items: [
          {
            number: "01",
            title: "Ship weekly, not perfectly.",
            description:
              'A short post out on Friday beats a great post out "eventually."',
          },
          {
            number: "02",
            title: "One idea per post.",
            description:
              "Readers remember one clear concept, not five half-explained ones.",
          },
          {
            number: "03",
            title: "Let different people write it.",
            description:
              "Rotating writers kept the series from sounding like one voice — and one person's burnout.",
          },
        ],
      },
      {
        type: "heading",
        text: "What's next",
      },
      {
        type: "paragraph",
        text: "The series continues into its second year, still every Friday. If there's a design concept you think deserves a post or you want to write one yourself  the contact section below is exactly where to send it.",
      },
    ],
  },
  {
    id: "founding-class-five-years-on",
    breadcrumbLabel: "Founding Class, Five Years On",
    category: "Alumni",
    date: "June 30, 2026",
    readTime: "6 min read",
    author: "By the Communications Circle",
    titlePrefix: "Where the founding class ended up,",
    titleHighlight: "five years on.",
    cardTitle: "Where the founding class ended up, five years on",
    excerpt:
      "We asked the students who started UI Visuals in 2019 what they carried with them.",
    tags: ["Alumni", "Story", "Community"],
    blocks: [
      {
        type: "paragraph",
        text: "Five years after the first UI Visuals meetup at Herald College Kathmandu, the founding members are now product designers, brand leads, filmmakers, and engineers across studios and startups.",
      },
      {
        type: "quote",
        text: "What stayed with us wasn't any single Figma shortcut — it was learning how to give and take critique without fear.",
      },
      {
        type: "paragraph",
        text: "Their advice to current members remains simple: take initiative early, ship work before you feel ready, and leave the community stronger than you found it.",
      },
    ],
  },
  {
    id: "inside-kalakram",
    breadcrumbLabel: "Inside कलाक्रम",
    category: "Community",
    date: "June 14, 2026",
    readTime: "5 min read",
    author: "By the Creative Circle",
    titlePrefix: "Inside कलाक्रम: building a festival around",
    titleHighlight: "Nepali visual culture.",
    cardTitle: "Inside कलाक्रम: building a festival around Nepali visual culture",
    excerpt:
      "How a small working group turned a two-day showcase into our biggest annual gathering.",
    tags: ["Community", "Events", "Culture"],
    blocks: [
      {
        type: "paragraph",
        text: "कलाक्रम began as a closing celebration for DesignXplore and grew into a full showcase of Nepali typography, photography, live music, and student-led visual craft.",
      },
      {
        type: "heading",
        text: "Rooted in local craft",
      },
      {
        type: "paragraph",
        text: "Bringing Kutumba to the stage alongside student exhibitions reminded everyone in the room that modern digital design and traditional Nepali visual culture belong in the same conversation.",
      },
    ],
  },
  {
    id: "four-circles-one-community",
    breadcrumbLabel: "Four Circles, One Community",
    category: "Design",
    date: "May 29, 2026",
    readTime: "4 min read",
    author: "By the Steering Team",
    titlePrefix: "Four circles, one community:",
    titleHighlight: "rethinking how we organise creative work.",
    cardTitle:
      "Four circles, one community: rethinking how we organise creative work",
    excerpt:
      "Creative, Communications, Development and Operations — why we split into four teams.",
    tags: ["Design", "Operations", "Community"],
    blocks: [
      {
        type: "paragraph",
        text: "As UI Visuals grew beyond a single design club, one flat team couldn't keep up with events, storytelling, web builds, and day-to-day logistics. Splitting into four circles gave every member a clear craft to own.",
      },
      {
        type: "heading",
        text: "Shared direction, distinct ownership",
      },
      {
        type: "paragraph",
        text: "Creative shapes the visual language, Communications tells the story, Development builds the digital home, and Operations turns ideas into real-world gatherings.",
      },
    ],
  },
];

export function getBlogPostById(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.id === id);
}
