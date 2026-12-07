/*-----------------------------------*\
  SINGLE SOURCE OF TRUTH
  Every page reads its content from this file.
  Edit here — nothing else needs to change.
\*-----------------------------------*/

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface Service {
  title: string;
  icon: string;
  description: string;
}

export interface TimelineItem {
  title: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  percentage: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  github?: string;
  live?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  text: string;
}

/*-----------------------------------*\
  PROFILE
\*-----------------------------------*/

export const profile = {
  name: 'Muddasar Ali Ghafoor',
  role: 'Web Developer & UI/UX Designer',
  tagline: 'I build clean, fast websites and interfaces that are easy to use.',
  avatar: '/images/avatar.png',
  email: 'contact@work.xyz',
  phone: '+92 300 0000000',
  location: 'COMSATS University, Lahore',
  since: 'January 01, 2024',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.41342546118!2d74.21006887506452!3d31.402733652945667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3918ffd0bc7c5f71%3A0x879e9b82857bcd94!2sCOMSATS%20University!5e0!3m2!1sen!2s!4v1752651545696!5m2!1sen!2s',
  about: [
    'I am a web developer and designer who enjoys turning complicated problems into simple, clear interfaces. Most of my work sits somewhere between design and front-end code.',
    'I care about the details that people actually feel - fast pages, readable type, and layouts that behave the same on a phone as on a desktop.',
  ],
};

export const socials: SocialLink[] = [
  { name: 'GitHub', icon: 'logo-github', url: 'https://github.com' },
  { name: 'LinkedIn', icon: 'logo-linkedin', url: 'https://linkedin.com' },
  { name: 'Twitter', icon: 'logo-twitter', url: 'https://twitter.com' },
  { name: 'Instagram', icon: 'logo-instagram', url: 'https://instagram.com' },
];

/*-----------------------------------*\
  ABOUT
\*-----------------------------------*/

export const education: TimelineItem[] = [
  {
    title: 'COMSATS University, Lahore',
    period: '2021 - 2025',
    description: 'BS Computer Science, with coursework focused on web technologies and human-computer interaction.',
  },
  {
    title: 'Punjab College, Lahore',
    period: '2019 - 2021',
    description: 'Pre-engineering, where I started building my first websites on the side.',
  },
];

export const experience: TimelineItem[] = [
  {
    title: 'Freelance Web Developer',
    period: '2023 - Present',
    description: 'Designing and building websites for small businesses and personal brands, from first wireframe to deployment.',
  },
  {
    title: 'Front-end Intern',
    period: '2022 - 2023',
    description: 'Worked on component libraries and page templates, and helped move an older site to a responsive layout.',
  },
];

export const skills: Skill[] = [
  { name: 'HTML, CSS & JavaScript', percentage: '90%' },
  { name: 'React & Next.js', percentage: '85%' },
  { name: 'UI/UX Design', percentage: '80%' },
  { name: 'TypeScript', percentage: '75%' },
];

export const services: Service[] = [
  {
    title: 'Web design',
    icon: '/images/service-1.svg',
    description: 'Clean, modern layouts designed around your content - not around a template.',
  },
  {
    title: 'Web development',
    icon: '/images/service-2.svg',
    description: 'Fast, responsive sites built with React and Next.js, ready to deploy.',
  },
  {
    title: 'UI/UX',
    icon: '/images/service-3.svg',
    description: 'Wireframes, prototypes, and design systems that keep interfaces consistent.',
  },
  {
    title: 'Maintenance',
    icon: '/images/service-4.svg',
    description: 'Ongoing fixes, content updates, and performance tuning after launch.',
  },
];

/*-----------------------------------*\
  PORTFOLIO
\*-----------------------------------*/

export const projects: Project[] = [
  {
    slug: 'finance',
    title: 'Finance',
    category: 'Web development',
    image: '/images/project-1.jpg',
    description: 'A dashboard for tracking income, expenses, and monthly budgets, with charts that update as you type.',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'orizon',
    title: 'Orizon',
    category: 'Web development',
    image: '/images/project-2.png',
    description: 'A marketing site for a SaaS product, built with reusable sections so the team can add pages without a developer.',
    github: 'https://github.com',
  },
  {
    slug: 'fundo',
    title: 'Fundo',
    category: 'Web design',
    image: '/images/project-3.jpg',
    description: 'A landing page concept for a crowdfunding platform, focused on making the donation flow feel effortless.',
    live: 'https://example.com',
  },
  {
    slug: 'brawlhalla',
    title: 'Brawlhalla',
    category: 'Applications',
    image: '/images/project-4.png',
    description: 'A companion app that shows match history and character stats, with an offline-first local cache.',
    github: 'https://github.com',
  },
  {
    slug: 'dsm',
    title: 'DSM.',
    category: 'Web design',
    image: '/images/project-5.png',
    description: 'A design system with a documented type scale, colour tokens, and a small set of shared components.',
    live: 'https://example.com',
  },
  {
    slug: 'metaspark',
    title: 'MetaSpark',
    category: 'Web design',
    image: '/images/project-6.png',
    description: 'A brand and website refresh for a studio, keeping the old content but giving it a much clearer structure.',
  },
  {
    slug: 'summary',
    title: 'Summary',
    category: 'Web development',
    image: '/images/project-7.png',
    description: 'A reading tool that pulls out the key points of an article and keeps a searchable archive of what you saved.',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'task-manager',
    title: 'Task Manager',
    category: 'Applications',
    image: '/images/project-8.jpg',
    description: 'A small task app with drag-and-drop lists, keyboard shortcuts, and data that syncs across tabs.',
    github: 'https://github.com',
  },
  {
    slug: 'arrival',
    title: 'Arrival',
    category: 'Web development',
    image: '/images/project-9.png',
    description: 'A booking page for a travel service, rebuilt so the whole flow fits on one screen on mobile.',
    live: 'https://example.com',
  },
];

/** Filter options for the portfolio page — derived so they never drift from the projects above. */
export const projectCategories: string[] = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

/*-----------------------------------*\
  BLOG
  `slug` must match a file in /public/blogs/<slug>.md
\*-----------------------------------*/

export const blogPosts: BlogPost[] = [
  {
    slug: 'design-process-uiux-insights',
    title: 'Designing with Purpose: Our UI/UX Process from Start to Finish',
    category: 'Design Process & UI/UX Insights',
    date: 'Jul 21, 2025',
    image: '/images/blogs/uiux-process.png',
    text: 'At our startup, our design process is built on empathy, iteration, and clarity. We begin every project with deep research and brainstorming, followed by wireframes, mood boards, and multiple feedback loops with our clients.',
  },
  {
    slug: 'dev-tips-tools-tutorials',
    title: '5 Developer Tips for Faster, Cleaner Code',
    category: 'Development Tips, Tools, and Tutorials',
    date: 'Jul 21, 2025',
    image: '/images/blogs/dev-tips.png',
    text: 'Clean code isn’t just about style — it’s about readability and long-term maintainability. In this post, we share 5 battle-tested tips our devs use to write code that’s both elegant and efficient.',
  },
  {
    slug: 'tool-and-plugin-recommendations',
    title: 'Top Tools & Plugins We Use Every Day',
    category: 'Tool & Plugin Recommendations',
    date: 'Jul 21, 2025',
    image: '/images/blogs/tools-plugins.png',
    text: 'From Figma plugins that speed up design work to VS Code extensions and task managers, here’s a curated list of our favorite tools.',
  },
  {
    slug: 'team-member-features',
    title: 'Meet the Team: Designers & Developers Behind the Scenes',
    category: 'Team Member Features',
    date: 'Jul 21, 2025',
    image: '/images/blogs/team-feature.png',
    text: 'We’re more than just a portfolio — meet the people building your next favorite website. This post features short bios, fun facts, and each team member’s role in the studio.',
  },
  {
    slug: 'startup-journey',
    title: 'From Freelancers to Founders: Our Startup Journey',
    category: 'Startup Journey & Mission',
    date: 'Jul 21, 2025',
    image: '/images/blogs/startup-journey.png',
    text: 'We started as a group of independent freelancers working from coffee shops and bedrooms. Today, we’re a unified team building thoughtful digital experiences.',
  },
  {
    slug: 'how-we-work',
    title: 'How We Work: Our Remote Studio Playbook',
    category: 'How We Work',
    date: 'Jul 21, 2025',
    image: '/images/blogs/how-we-work.png',
    text: 'We’ve designed a work culture that values flexibility, clear communication, and shared creativity. This blog reveals the rituals, tools, and processes that keep us aligned.',
  },
  {
    slug: 'design-development-insights',
    title: 'Design & Development: Where We Meet in the Middle',
    category: 'Design & Development Insights',
    date: 'Jul 21, 2025',
    image: '/images/blogs/design-dev-collab.png',
    text: 'Successful digital products are built when designers and developers collaborate early and often. This post explores how our teams work side-by-side, from concept to deployment.',
  },
  {
    slug: 'behind-the-scenes-project',
    title: 'Behind the Scenes: Building Our Own Portfolio',
    category: 'Behind-the-Scenes of a Project',
    date: 'Jul 21, 2025',
    image: '/images/blogs/portfolio-build.png',
    text: 'Our own website is a passion project and an experiment ground. We built it in stages, tested dozens of layouts, and challenged our own standards.',
  },
  {
    slug: 'founder-diaries',
    title: 'Founder Diary #1: Building Something from Scratch',
    category: 'Founder Diaries',
    date: 'Jul 21, 2025',
    image: '/images/blogs/founder-diary.png',
    text: 'This is the first in a series of reflections from our founders. In this edition, we talk about the early struggles, imposter syndrome, and staying motivated.',
  },
];
