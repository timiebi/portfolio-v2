export const site = {
  /** Full name — used in hero & footer */
  name: "Timiebi Nicholas Kosu",
  /** Hero headline — last name first, rendered uppercase */
  nameHeadline: ["Kosu,", "Timiebi Nicholas"] as const,
  /** Shorter line for the sticky header on small screens */
  nameShort: "Timiebi Kosu",
  /** One-word mark in the new header */
  brand: "Timiebi",
  role: "Senior Software Engineer",
  /** Hero body — under the name */
  heroBio: [
    "I'm a software engineer with over 5 years of experience, passionate about building meaningful products and solving interesting problems. Most of what I ship — and break — lives on my GitHub.",
    "Away from the screen, you'll usually find me on a football pitch, chasing the ball with the same instinct and quick decision-making I bring to a hard bug. When I'm not playing, there's music running in the background — Afrobeats, hip-hop, jazz, house music, whatever the day calls for.",
    "I also write, over on Insights — part technical notes to my future self, part thoughts on building things that last.",
  ] as const,
  email: "kosutimiebinicholas@gmail.com",
  availability: "",
  portrait: {
    src: "/portrait.jpg",
    alt: "Timiebi Nicholas Kosu",
    width: 769,
    height: 1024,
  },
  /** Wordmarks drawn from shipped work */
  trusted: ["MailRelay", "Bamboo", "Gesi", "Siteflow", "TidiViews", "AfriStock", "Shooters Hubbie", "Villagers"] as const,
  social: {
    github: "https://github.com/timiebi",
    linkedin: "https://www.linkedin.com/in/nicholas-kosu",
  },
  cv: "/timiebi-nicholas-kosu-cv.pdf",
} as const;
