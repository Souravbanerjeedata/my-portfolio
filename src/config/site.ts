export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; video?: string; source?: string };
  featured?: boolean;
  status?: string;
  image?: string;
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
};

export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export const site = {
  name: "Sourav Banerjee",
  firstName: "Sourav",
  url: "https://souravbanerjee.dev",
  quote: {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  profileImages: ["/profile.jpg", "/profile2.jpg"],
  matrixProfileImages: ["/profile-matrix.jpg", "/profile-halftone.jpg"],
  bannerImage: "/images/cover-dark.jpg",
  bannerImageLight: "/images/cover-light.jpg",
  socialBannerImage: "/social-banner.png",
  initials: "SB",
  role: "Full Stack Developer",
  location: "Kolkata, India",
  timezone: "Asia/Kolkata",
  email: "sourav.banerjeejobs@gmail.com",
  greeting: "Hey, I'm Sourav",
  tagline:
    "Full Stack Developer focused on the MERN stack, building thoughtful web and mobile experiences. Currently deepening backend fundamentals and DSA. Open to junior and internship roles in Kolkata or remote.",
  about: [
    "Hey, I'm Sourav — a self-taught developer based in Kolkata. After working in analytical and process roles at TCS, I made the deliberate switch into software development and have spent the last 3.5+ years learning by building web and mobile projects.",
    "I enjoy building clean, practical web and mobile experiences with React and TypeScript, while growing my backend skills across the MERN stack.",
    "I'm currently learning backend development and strengthening my DSA fundamentals while looking for a junior or internship role where I can contribute and grow.",
  ],
  tldr: [
    "Career switcher from HR → developer",
    "Learning by building for 3.5+ years",
    "Building web & mobile apps",
    "Open to internships & junior roles",
  ],
  status: {
    available: true,
    availableText: "Junior / intern roles · Kolkata onsite or remote",
    nowLearning: "Backend development • DSA",
    nowBuilding: "Web & mobile projects",
  },
  socials: {
    github: "https://github.com/Souravbanerjeedata",
    twitter: "https://x.com/souravdotcode",
    linkedin: "https://www.linkedin.com/in/sourav-banerjee-code",
    email: "mailto:sourav.banerjeejobs@gmail.com",
    resume:
      "https://drive.google.com/file/d/1A_MGLn5fEII3NWAIq8PI6qkHO6Q4_FrA/view?usp=sharing",
    discord: "",
    medium: "",
  },
  experience: [
    {
      company: "Independent / Self-taught",
      role: "Full Stack Developer · Independent",
      period: "2023 – Present",
      blurb:
        "Transitioned into software development through consistent self-learning and project building. Built web and mobile applications with React, React Native, TypeScript, and modern tooling. Currently deepening backend fundamentals and strengthening DSA.",
      url: "https://github.com/Souravbanerjeedata",
    },
    {
      company: "Tata Consultancy Services (TCS)",
      role: "HR / PMO & Analytical Roles",
      period: "Earlier career",
      blurb:
        "Worked in HR and Project Management Office functions, gaining strong analytical, process and stakeholder management experience. This foundation in structured thinking and problem-solving now supports my work as a developer.",
      url: "https://www.tcs.com",
    },
  ] as Job[],
  projects: [
    {
      title: "Notepad app",
      blurb:
        "A responsive full-stack notes app for creating, browsing, editing, and deleting notes, with timestamped cards and helpful rate-limit feedback.",
      story:
        "Notes flow: The home screen fetches the latest notes and displays them in a responsive card grid. Create opens a validated title-and-content form; saving posts the note and returns to the list. Opening a card loads its note by ID. The detail screen lets the user edit and save changes or confirm deletion before returning home. Toasts communicate success, errors, and rate-limit responses.\n\nState and interface: React local state tracks the list, loading and rate-limit states, editor fields, and save progress. React Router maps the home, create, and note-detail screens. Axios connects the frontend to Express CRUD endpoints; MongoDB with Mongoose stores each note and its timestamps. Upstash Redis rate limiting protects the API. Tailwind CSS 4 and DaisyUI provide a responsive dark interface, with Lucide icons and React Hot Toast feedback.",
      stack: [
        "React 19",
        "Node.js",
        "Express 5",
        "MongoDB",
        "Mongoose",
        "React Router",
        "Axios",
        "Tailwind CSS 4",
        "DaisyUI",
        "Upstash Redis",
        "Lucide React",
        "React Hot Toast",
      ],
      year: "2026",
      links: {
        live: "https://notepad-app-mern-stack.vercel.app/",
        source: "https://github.com/Souravbanerjeedata/note-app-mern",
      },
      featured: true,
      image: "/project-images/notepad-app.jpg",
      categories: ["Frontend", "Backend", "Fullstack"],
    },
    {
      title: "Food Order App",
      blurb:
        "QuickBite is a responsive food ordering app with searchable, filterable dishes, a shopping cart, and an order summary.",
      story:
        "Order flow: The menu narrows as the visitor searches or chooses a category. Adding a dish or changing its quantity updates the cart, and the order summary recalculates the subtotal, delivery fee, taxes, and total. Confirming an order opens a confirmation modal and clears the cart.\n\nState and interface: Redux Toolkit owns cart state and its add, remove, and quantity actions. React Context shares search text, filtered dishes, and modal visibility across the interface. Keyboard support, ARIA labels, and visible focus states make the same flow usable without a mouse.",
      stack: [
        "React 19",
        "Vite 8",
        "Redux Toolkit",
        "React Context",
        "Custom CSS",
      ],
      year: "2026",
      links: {
        live: "https://food-order-app-react-wheat.vercel.app/",
        source: "https://github.com/Souravbanerjeedata/food-order-app-react",
      },
      featured: true,
      image: "/project-images/food-order-app-react.jpg",
      categories: ["Frontend"],
    },
    {
      title: "Electronics Store",
      blurb:
        "Responsive electronics storefront with a product catalog, product details, cart management, checkout flow, and client-side authentication.",
      story:
        "Shopping flow: React Router takes the visitor from the product catalog to a product detail page, cart, and checkout. Cart contents remain available as they move between screens. At checkout, the item list, subtotal, and tax are summarized before the order confirmation is shown.\n\nState and forms: React Context shares cart and authentication state across routes. React Hook Form manages form values and validation for sign-in, sign-up, and checkout screens. The experience runs client-side and reflows for desktop, tablet, and mobile layouts.",
      stack: [
        "React 19",
        "Vite",
        "React Router",
        "React Hook Form",
        "Context API",
        "CSS",
      ],
      year: "2026",
      links: {
        live: "https://electronics-ecommerce-react.vercel.app/",
        source:
          "https://github.com/Souravbanerjeedata/electronics-ecommerce-react",
      },
      featured: true,
      image:
        "https://raw.githubusercontent.com/Souravbanerjeedata/electronics-ecommerce-react/main/public/preview.jpg",
      categories: ["Frontend"],
    },
    {
      title: "AI Bot",
      blurb:
        "A responsive AI companion for multi-turn chat, image understanding, and AI image generation, powered by the Google Gemini API.",
      story:
        "Request flow: Each chat request sends the current conversation history to Gemini so replies can use earlier turns. In image-understanding mode, an uploaded image and the visitor’s question are sent together. Create mode sends a text prompt for image generation; the returned image can then be downloaded.\n\nClient behavior: React Context holds shared chat and feature state. Separate Gemini helpers handle chat, image understanding, and image generation from the React + Vite client. The interface reports missing API keys, oversized uploads, and failed requests instead of leaving those actions ambiguous.",
      stack: [
        "React 19",
        "Vite 8",
        "Google Gemini API",
        "React Context API",
        "Custom CSS",
      ],
      year: "2026",
      links: {
        live: "https://ai-bot-react.vercel.app/",
        source: "https://github.com/Souravbanerjeedata/ai-bot-react",
      },
      featured: true,
      image: "/project-images/ai-bot-react.png",
      categories: ["Frontend"],
    },
    {
      title: "Gaming Hub",
      blurb:
        "Responsive browser gaming hub with a multi-game library, CRUD-managed cards, real-time community chat, and a dark neon UI — pure HTML, CSS, JS.",
      story:
        "Library flow: The hub presents nine browser games as a single library. Its game cards support create, read, update, and delete actions, while the community chat displays messages in real time.\n\nPlaying a game: Choosing a title opens it in an embedded, full-screen play layer. Escape or the Back-to-Hub control closes that layer and returns to the library; a separate option opens the game in a new tab. The hub is built with HTML, CSS, and JavaScript.",
      stack: ["HTML", "CSS", "JavaScript"],
      year: "2026",
      links: {
        live: "https://souravbanerjeedata.github.io/Arcade-Nexus-Gaming-Hub/",
        source: "https://github.com/Souravbanerjeedata/Arcade-Nexus-Gaming-Hub",
      },
      featured: true,
      image: "/project-images/arcade-nexus.jpg",
      categories: ["Frontend"],
    },
    {
      title: "Movie Surfing App",
      blurb:
        "Netflix-style movie & TV discovery app with auth, search, detail pages, continue-watching, and live TMDB data — built in React Native + Expo + TypeScript.",
      story:
        "Browse flow: Expo Router maps the Home, Movies, Series, Search, Profile, and detail screens to file-based routes. Axios requests live movie and TV data from TMDB through a custom useFetch hook, which provides loading and error states while results are fetched.\n\nFrom result to detail: Selecting a title opens its detail screen with an overview, genres, and similar titles. Login and signup screens are included in the app flow, alongside search and continue-watching views. Reanimated handles poster loading transitions and screen motion.",
      stack: [
        "React Native",
        "Expo",
        "TypeScript",
        "TMDB API",
        "Axios",
        "Reanimated",
      ],
      year: "2026",
      links: {
        video: "https://lnkd.in/p/d97vZWVj",
        source: "https://github.com/Souravbanerjeedata/movie-app-rn",
      },
      featured: true,
      image: "/project-images/movie-app-rn.png",
      categories: ["Frontend"],
    },
    {
      title: "Apple Invites Animation",
      blurb:
        "High-fidelity recreation of Apple Invites card animations — gesture-driven reveal, drag-to-dismiss, spring physics, and blur — in React Native.",
      story:
        "Gesture flow: Gesture Handler tracks touches on the invitation card. Those gesture values drive Reanimated 3 transitions: revealing the invitation scales and rotates the card, while dragging it away triggers a dismissal. Spring-based motion makes the card settle or exit based on the gesture.\n\nScreen and styling: Expo Router supplies the screen structure; NativeWind styles the React Native components. Background blur and small interaction details support the reveal, and the gesture thresholds and timing curves are tuned to reproduce the reference behavior.",
      stack: [
        "React Native",
        "Expo",
        "TypeScript",
        "Reanimated 3",
        "Gesture Handler",
        "NativeWind",
      ],
      year: "2026",
      links: {
        video: "https://lnkd.in/p/diA-XybZ",
        source:
          "https://github.com/Souravbanerjeedata/apple-invites-animation-rn",
      },
      featured: true,
      image: "/project-images/apple-invites.png",
      categories: ["Frontend"],
    },
  ] as Project[],
  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "HTML",
    "CSS",
    "SCSS",
    "React",
    "React Native",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Bootstrap",
    "JQuery",
    "Vite",
    "Node.js",
    "Express.js",
    "REST APIs",
    "GraphQL",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Git",
    "GitHub",
    "Deno",
    "Expo",
  ],
  coreSkills: [
    "React",
    "TypeScript",
    "React Native",
    "Redux",
    "Tailwind CSS",
    "Vite",
  ],
  writing: [] as Post[],
  github: {
    username: "Souravbanerjeedata",
  },
  footerNote: "Built with ❤️ while learning and shipping",
} as const;

export type Site = typeof site;


