export type ProjectLayout = "featured" | "compact" | "horizontal";

export type Project = {
  title: string;
  description: string;
  href: string;
  tags: string[];
  year: string;
  role: string;
  layout: ProjectLayout;
  /** Tailwind gradient classes for the visual block (fallback when no image) */
  visual: string;
  /** Screenshot or mockup under `public/` e.g. `/projects/commerce.png` */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Looping preview video under `public/`; shown instead of `image` (which becomes the poster) */
  video?: string;
};

/** Live projects — screenshots in `public/projects/`. */
export const projects: Project[] = [
  {
    title: "Gesi",
    description:
      "A living archive of African stories, timelines, cultures and exhibitions — easy to explore, easy to contribute to.",
    href: "https://gesi.africa",
    tags: ["Next.js", "TypeScript"],
    year: "2025",
    role: "Startup · fullstack",
    layout: "featured",
    visual: "from-amber-600/25 via-orange-700/15 to-rose-900/20",
    video: "/projects/gesi.mp4",
    image: "/projects/gesi-poster.jpg",
    imageWidth: 1280,
    imageHeight: 708,
  },
  {
    title: "Bamboo Securities",
    description:
      "An asset management terminal for teams to manage customers, handle trades and follow growth as it happens.",
    href: "https://terminal.bamboosecurities.com/",
    tags: ["React", "Styled Components", "TypeScript"],
    year: "2024",
    role: "Lead Frontend Engineer",
    layout: "featured",
    visual: "from-cyan-500/20 via-teal-600/15 to-emerald-500/15",
    image: "/projects/bamboo-user.png",
    imageWidth: 1920,
    imageHeight: 956,
  },
  {
    title: "Shooters Hubbie",
    description:
      "Private client galleries for photographers. Clients view, pick favourites and leave notes — no account needed.",
    href: "https://shootershubbie.com/",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    role: "Personal · fullstack",
    layout: "featured",
    visual: "from-stone-500/25 via-rose-900/15 to-neutral-900/20",
    video: "/projects/shootershubbie.mp4",
    image: "/projects/shootershubbie-poster.jpg",
    imageWidth: 1280,
    imageHeight: 762,
  },
  {
    title: "Siteflow",
    description:
      "Project management for any industry — workspaces, teams, deadlines and updates, all in one place.",
    href: "https://project-management-neon-ten.vercel.app/",
    tags: ["Next.js", "React", "TypeScript"],
    year: "2026",
    role: "Personal · fullstack",
    layout: "featured",
    visual: "from-cyan-500/20 via-teal-600/15 to-emerald-500/15",
    image: "/projects/project-management-light.jpg",
    imageWidth: 1600,
    imageHeight: 884,
  },
  {
    title: "TidiViews",
    description:
      "Coastal wave monitoring from a smartphone, making wave data easy to reach wherever you are.",
    href: "https://tidiviews-website.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "React Native", "Expo"],
    year: "2026",
    role: "Lead Software Engineer",
    layout: "featured",
    visual: "from-cyan-500/20 via-teal-600/15 to-emerald-500/15",
    image: "/projects/tidyviews.png",
    imageWidth: 3358,
    imageHeight: 1854,
  },
  {
    title: "MailRelay",
    description:
      "A simple way to send email from any app or script, with one place to manage everything.",
    href: "https://maailrelay-hfrq.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    role: "Lead Software Engineer",
    layout: "featured",
    visual: "from-blue-600/25 via-sky-700/15 to-indigo-900/20",
    image: "/projects/mailrelay.png",
    imageWidth: 1024,
    imageHeight: 565,
  },
  {
    title: "Social Villagers Development Initiative",
    description:
      "Helping communities in Nigeria grow through education, health, empowerment and young people working together.",
    href: "https://socialvillagers.org/",
    tags: ["Next.js", "TypeScript", "Radix UI", "Framer Motion", "Tailwind CSS"],
    year: "2026",
    role: "Lead Software Engineer",
    layout: "featured",
    visual: "from-cyan-500/20 via-teal-600/15 to-emerald-500/15",
    image: "/projects/villager.png",
    imageWidth: 3358,
    imageHeight: 1854,
  },
  {
    title: "AfriStock",
    description:
      "A marketplace for authentic African photography — find great images or sell your own.",
    href: "https://afristock-eight.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Radix UI", "Framer Motion", "Tailwind CSS"],
    year: "2026",
    role: "Personal · fullstack",
    layout: "featured",
    visual: "from-teal-600/25 via-emerald-800/18 to-amber-500/15",
    image: "/projects/afristock.png",
    imageWidth: 1024,
    imageHeight: 586,
  },
];
