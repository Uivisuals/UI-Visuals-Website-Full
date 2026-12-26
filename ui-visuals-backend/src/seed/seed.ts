import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import { env } from '../config/env';
import { Alumni } from '../models/Alumni';
import { Blog } from '../models/Blog';
import { Event } from '../models/Event';
import { Person } from '../models/Person';
import { Testimonial } from '../models/Testimonial';
import { User } from '../models/User';

const sampleBlogs = [
  {
    id: 'five-years-leading-through-visuals',
    breadcrumbLabel: 'Five Years of Leading Through Visuals',
    category: 'Community',
    date: 'August 10, 2026',
    readTime: '7 min read',
    author: 'By the Steering Team',
    titlePrefix: 'Five Years of Leading ',
    titleHighlight: 'Through Visuals',
    cardTitle: 'Five Years of Leading Through Visuals',
    excerpt:
      'Reflecting on five cohorts of student designers, storytellers, and visual builders who shaped UI Visuals into a thriving creative community.',
    tags: ['Community', 'Milestone', 'Design Culture', 'UI Visuals'],
    imageSrc: '/images/blogs/five-years.jpg',
    blocks: [
      {
        type: 'paragraph',
        text: 'When UI Visuals started as a small circle of design-curious students, the goal was simple: give visual thinkers a home inside a tech-first campus.',
      },
      {
        type: 'heading',
        text: 'From Sketchbooks to Flagship Festivals',
      },
      {
        type: 'paragraph',
        text: 'Over five years, weekly critiques evolved into campus-wide design sprints, photography walks, motion labs, and flagship festivals like DesignXplore.',
      },
      {
        type: 'quote',
        text: 'Good design is never just decoration—it is how a community makes its ideas legible to the world.',
      },
      {
        type: 'heading',
        text: 'Four Pillars That Carried Us Forward',
      },
      {
        type: 'numberedList',
        items: [
          {
            number: '01',
            title: 'Open Critique Culture',
            description:
              'Every member, from first-year beginner to steering lead, shares work in progress for constructive, ego-free feedback.',
          },
          {
            number: '02',
            title: 'Learning by Shipping',
            description:
              'Real event identities, editorial layouts, and live product challenges replace passive slide decks.',
          },
          {
            number: '03',
            title: 'Cross-Disciplinary Craft',
            description:
              'UI/UX, graphic design, 360mm photography, and motion come together under one roof.',
          },
          {
            number: '04',
            title: 'Alumni Mentorship',
            description:
              'Graduating leads return to review portfolios, judge competitions, and open industry doors.',
          },
        ],
      },
    ],
  },
  {
    id: 'design-systems-for-student-teams',
    breadcrumbLabel: 'Design Systems for Student Teams',
    category: 'Design',
    date: 'June 18, 2026',
    readTime: '5 min read',
    author: 'By Circle Leads',
    titlePrefix: 'Building Pragmatic ',
    titleHighlight: 'Design Systems',
    cardTitle: 'Building Pragmatic Design Systems for Student Teams',
    excerpt:
      'How small student product teams can ship consistent interfaces without drowning in token overhead.',
    tags: ['Design Systems', 'UI/UX', 'Figma'],
    imageSrc: '/images/blogs/design-systems.jpg',
    blocks: [
      {
        type: 'paragraph',
        text: 'Student teams move fast between semesters and hackathons. A lightweight design system keeps handoffs clean without slowing down exploration.',
      },
      {
        type: 'heading',
        text: 'Start With Typography and Spacing',
      },
      {
        type: 'paragraph',
        text: 'Before building forty button variants, lock down a clear type scale, four-point spacing rhythm, and accessible contrast pairs.',
      },
      {
        type: 'quote',
        text: 'A system is only useful if the next person on the team actually enjoys using it.',
      },
    ],
  },
  {
    id: 'inside-designxplore-2024',
    breadcrumbLabel: 'Inside DesignXplore 2024',
    category: 'Events',
    date: 'December 4, 2024',
    readTime: '6 min read',
    author: 'By Editorial Circle',
    titlePrefix: 'Inside ',
    titleHighlight: 'DesignXplore 2024',
    cardTitle: 'Inside DesignXplore 2024: A Week of Visual Craft',
    excerpt:
      'A behind-the-scenes look at the briefs, critiques, and late-night prototypes from Herald DevFest’s flagship design festival.',
    tags: ['DesignXplore', 'DevFest', 'Competition'],
    imageSrc: '/images/blogs/designxplore-recap.jpg',
    blocks: [
      {
        type: 'paragraph',
        text: 'Across seven days, participants tackled real-world product briefs, brand sprints, and live jury reviews during Herald DevFest 2024.',
      },
      {
        type: 'heading',
        text: 'What Made This Edition Stand Out',
      },
      {
        type: 'paragraph',
        text: 'Mentors from local studios joined every checkpoint, turning a traditional competition into an intensive studio residency.',
      },
    ],
  },
];

const sampleEvents = [
  {
    id: 'designxplore',
    breadcrumbLabel: 'DesignXplore',
    name: 'DesignXplore',
    meta: 'FEATURED · WEEK-LONG FESTIVAL',
    excerpt:
      'UI Visuals’ flagship week-long design festival at Herald DevFest, uniting product thinkers, brand designers, and visual storytellers.',
    category: 'Competitions',
    isFeatured: true,
    titlePrefix: 'Design',
    titleHighlight: 'Xplore',
    metaItems: ['Herald DevFest 2024', 'Week-long', 'Organised by UI Visuals'],
    stats: [
      { label: 'Participants', value: '180+' },
      { label: 'Design Tracks', value: '4' },
      { label: 'Duration', value: '7 Days' },
      { label: 'Mentors', value: '12' },
    ],
    overview:
      'DesignXplore is UI Visuals’ flagship annual design festival held during Herald DevFest. Over a full week, teams move from problem discovery and user research to interactive prototypes and brand systems.',
    highlightsHeading: 'Festival Highlights',
    highlights: [
      {
        number: '01',
        title: 'Live Product Briefs',
        description:
          'Teams solved real community and civic usability challenges under mentor guidance.',
        editorialTitle: true,
      },
      {
        number: '02',
        title: 'Studio Critique Checkpoints',
        description:
          'Mid-week reviews with alumni and industry designers sharpened every submission.',
      },
      {
        number: '03',
        title: 'Grand Showcase & Jury',
        description:
          'Finalists pitched interactive Figma prototypes live on stage to a panel of design leaders.',
      },
    ],
    tags: ['UI/UX', 'Branding', 'DevFest', 'Flagship'],
    imageSrc: '/images/events/designxplore.jpg',
  },
  {
    id: '360mm-stories',
    breadcrumbLabel: '360mm Stories',
    name: '360mm Stories',
    meta: '360mm Stories · Visual Storytelling',
    excerpt:
      'A campus photography and visual narrative showcase celebrating perspective, framing, and candid everyday stories.',
    category: 'Ceremonies',
    isFeatured: false,
    titlePrefix: '360mm ',
    titleHighlight: 'Stories',
    metaItems: ['Annual Showcase', 'Photography & Film', 'Organised by UI Visuals'],
    stats: [
      { label: 'Exhibits', value: '60+' },
      { label: 'Photographers', value: '35' },
      { label: 'Exhibition Days', value: '3' },
    ],
    overview:
      '360mm Stories brings together student photographers and visual essayists to curate a physical and digital gallery of stories captured around Kathmandu and campus life.',
    highlightsHeading: 'What Happened',
    highlights: [
      {
        number: '01',
        title: 'Curated Gallery Walk',
        description:
          'Printed photo essays accompanied by creator notes and behind-the-shot breakdowns.',
        editorialTitle: true,
      },
      {
        number: '02',
        title: 'Visual Storytelling Talks',
        description:
          'Guest photographers shared how sequence, light, and restraint turn frames into narratives.',
      },
    ],
    tags: ['Photography', 'Exhibition', 'Storytelling'],
    imageSrc: '/images/events/360mm-stories.jpg',
  },
  {
    id: 'pixelpurse',
    breadcrumbLabel: 'PixelPurse',
    name: 'PixelPurse',
    meta: 'PixelPurse · UI Design Sprint',
    excerpt:
      'A fast-paced UI/UX design sprint challenging participants to craft crisp fintech and everyday utility interfaces.',
    category: 'Competitions',
    isFeatured: false,
    titlePrefix: 'Pixel',
    titleHighlight: 'Purse',
    metaItems: ['48-Hour Sprint', 'UI/UX Challenge', 'Organised by UI Visuals'],
    stats: [
      { label: 'Teams', value: '28' },
      { label: 'Hours', value: '48' },
      { label: 'Prototypes', value: '28' },
    ],
    overview:
      'PixelPurse puts interface clarity and micro-interaction craft to the test in a high-energy 48-hour sprint focused on intuitive financial and everyday digital tools.',
    highlightsHeading: 'Sprint Highlights',
    highlights: [
      {
        number: '01',
        title: 'Rapid Wireframing',
        description:
          'Participants mapped user flows and edge cases before touching high-fidelity components.',
      },
      {
        number: '02',
        title: 'Interactive Prototype Demo',
        description:
          'Every finalist delivered a clickable flow evaluated on accessibility, hierarchy, and polish.',
      },
    ],
    tags: ['UI Design', 'Sprint', 'Prototyping'],
    imageSrc: '/images/events/pixelpurse.jpg',
  },
  {
    id: 'newbasic',
    breadcrumbLabel: 'NewBasic',
    name: 'NewBasic',
    meta: 'NewBasic · Beginner Design Workshop',
    excerpt:
      'An onboarding workshop series introducing newcomers to typography, layout grids, color theory, and Figma fundamentals.',
    category: 'Workshops',
    isFeatured: false,
    titlePrefix: 'New',
    titleHighlight: 'Basic',
    metaItems: ['Beginner Friendly', 'Hands-on Workshop', 'Organised by UI Visuals'],
    stats: [
      { label: 'Attendees', value: '120+' },
      { label: 'Sessions', value: '3' },
      { label: 'Hands-on Exercises', value: '6' },
    ],
    overview:
      'NewBasic is designed for first-time creators who want a practical foundation in visual hierarchy, spacing, and modern design tooling without prior experience.',
    highlightsHeading: 'Curriculum Highlights',
    highlights: [
      {
        number: '01',
        title: 'Foundations First',
        description:
          'Type pairing, alignment grids, and contrast principles taught through live teardowns.',
      },
      {
        number: '02',
        title: 'First Figma Project',
        description:
          'Every attendee left with a completed poster and responsive mobile screen.',
      },
    ],
    tags: ['Workshop', 'Figma', 'Beginners'],
    imageSrc: '/images/events/newbasic.jpg',
  },
  {
    id: 'kalakram',
    breadcrumbLabel: 'Kalakram',
    name: 'Kalakram',
    meta: 'Kalakram · Creative Showcase & Ceremony',
    excerpt:
      'An evening celebrating visual arts, illustration, motion, and the annual handover of the UI Visuals steering committee.',
    category: 'Ceremonies',
    isFeatured: false,
    titlePrefix: 'Kala',
    titleHighlight: 'kram',
    metaItems: ['Annual Ceremony', 'Showcase & Handover', 'Organised by UI Visuals'],
    stats: [
      { label: 'Featured Works', value: '45' },
      { label: 'Alumni Guests', value: '20+' },
      { label: 'Cohort', value: 'Annual' },
    ],
    overview:
      'Kalakram honors the creative output of the departing cohort while welcoming incoming leads with curated showcases, awards, and community reflections.',
    highlightsHeading: 'Ceremony Moments',
    highlights: [
      {
        number: '01',
        title: 'Cohort Retrospective',
        description:
          'A visual timeline of every poster, product, and workshop shipped across the year.',
        editorialTitle: true,
      },
      {
        number: '02',
        title: 'Steering Handover',
        description:
          'Outgoing leaders pass the baton to the next generation of UI Visuals organizers.',
      },
    ],
    tags: ['Ceremony', 'Alumni', 'Showcase'],
    imageSrc: '/images/events/kalakram.jpg',
  },
];

const sampleAlumni = [
  {
    name: 'Aarav Shrestha',
    role: 'Product Designer · Leapfrog',
    imageSrc: '/images/alumni/aarav.jpg',
    linkedinUrl: 'https://linkedin.com',
    behanceUrl: 'https://behance.net',
    isFeatured: true,
    tenure: 'Led UI Visuals · 2024 – 2025',
    bio: 'Spearheaded DesignXplore 2024 and mentored over 60 student designers in product thinking.',
    order: 1,
  },
  {
    name: 'Pratiksha Karki',
    role: 'Graphics Designer · BigBrackets',
    imageSrc: '/images/alumni/pratiksha.jpg',
    instagramUrl: 'https://instagram.com',
    behanceUrl: 'https://behance.net',
    isFeatured: true,
    tenure: 'Steering Member · 2023 – 2024',
    bio: 'Shaped the visual identity system of UI Visuals and launched the NewBasic workshop series.',
    order: 2,
  },
  {
    name: 'Rohan Maharjan',
    role: 'UI/UX Engineer · Cedar Gate',
    imageSrc: '/images/alumni/rohan.jpg',
    linkedinUrl: 'https://linkedin.com',
    isFeatured: false,
    tenure: 'Circle Lead · 2022 – 2023',
    bio: 'Bridged Figma design systems with production React and Next.js component libraries.',
    order: 3,
  },
];

const samplePeople = [
  {
    name: 'Sanyam Adhikari',
    role: 'Head of DevCorps',
    group: 'devcorps_head',
    imageSrc: '/images/people/sanyam.jpg',
    order: 1,
  },
  {
    name: 'Anisha Gurung',
    role: 'Community Lead',
    group: 'steering_leader',
    imageSrc: '/images/people/anisha.jpg',
    order: 1,
  },
  {
    name: 'Bishal Thapa',
    role: 'UI/UX Circle Lead',
    group: 'circle_lead',
    imageSrc: '/images/people/bishal.jpg',
    order: 1,
  },
  {
    name: 'Nisha Tamang',
    role: 'Graphics & Brand Circle Lead',
    group: 'circle_lead',
    imageSrc: '/images/people/nisha.jpg',
    order: 2,
  },
  {
    name: 'Kiran Basnet',
    role: 'Steering Member · Motion & Media',
    group: 'steering_member',
    imageSrc: '/images/people/kiran.jpg',
    order: 1,
  },
];

const sampleTestimonials = [
  {
    quote:
      'UI Visuals gave me my first real design critique, my first portfolio project, and a lifelong circle of creative peers.',
    name: 'Pratiksha Karki',
    role: 'Graphics Designer · BigBrackets',
    avatarSrc: '/images/testimonials/pratiksha.jpg',
    order: 1,
  },
  {
    quote:
      'DesignXplore felt less like a college competition and more like working inside an actual design studio for a week.',
    name: 'Dipesh Rai',
    role: 'DesignXplore Finalist',
    avatarSrc: '/images/testimonials/dipesh.jpg',
    order: 2,
  },
  {
    quote:
      'Joining NewBasic in my first semester completely changed how I look at typography, hierarchy, and product interfaces.',
    name: 'Sneha Poudel',
    role: 'BSc (Hons) Computing Student',
    avatarSrc: '/images/testimonials/sneha.jpg',
    order: 3,
  },
];

async function seed(): Promise<void> {
  await connectDB();

  const adminEmail = (env.ADMIN_EMAIL || 'admin@uivisuals.org').toLowerCase();
  const adminPassword = env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await User.findOneAndUpdate(
    { email: adminEmail },
    { email: adminEmail, passwordHash, role: 'admin' },
    { upsert: true, new: true }
  );
  console.log(`Seeded admin user: ${adminEmail}`);

  for (const blog of sampleBlogs) {
    await Blog.findOneAndUpdate({ id: blog.id }, blog, { upsert: true, new: true });
  }
  console.log(`Seeded ${sampleBlogs.length} blogs`);

  for (const event of sampleEvents) {
    await Event.findOneAndUpdate({ id: event.id }, event, { upsert: true, new: true });
  }
  console.log(`Seeded ${sampleEvents.length} events`);

  for (const alum of sampleAlumni) {
    await Alumni.findOneAndUpdate(
      { name: alum.name, role: alum.role },
      alum,
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${sampleAlumni.length} alumni`);

  for (const person of samplePeople) {
    await Person.findOneAndUpdate(
      { name: person.name, group: person.group },
      person,
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${samplePeople.length} people`);

  for (const testimonial of sampleTestimonials) {
    await Testimonial.findOneAndUpdate(
      { name: testimonial.name, role: testimonial.role },
      testimonial,
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${sampleTestimonials.length} testimonials`);

  await mongoose.connection.close();
  console.log('Database seeding complete.');
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
