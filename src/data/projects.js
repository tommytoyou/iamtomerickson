// Project list. Kept in its own file so the standalone /portfolio page
// can load it without pulling in contact details from siteData.js.
export const projects = [
  {
    id: "grantentic",
    title: "Grantentic",
    company: "Grantentic",
    category: "GenAI/SaaS",
    dates: "Jun 2026 – Present",
    ongoing: true,
    description: "Agentic AI platform I built solo that drafts SBIR Phase I Project Pitches and full proposals for NIH, NSF, Department of War and NASA. Generate, critique and refine workflow, agency templates, compliance checks, Stripe payments and Word export.",
    tags: ["Claude API", "Python", "FastAPI", "Agentic AI"],
    url: "https://www.grantentic.us/",
    image: "/images/projects/grantentic.jpg"
  },
  {
    id: "tswi-dashboard",
    title: "TSWI Space Weather Intelligence",
    company: "Independent",
    category: "AI/Space",
    dates: "Dec 2025 – Present · Live in beta",
    ongoing: true,
    description: "Tactical space weather intelligence platform. Real-time NOAA and NASA solar data, AI flare predictions, a 3D globe and decision support for satellite, aviation, power grid and HF radio operators.",
    tags: ["Next.js", "CesiumJS", "Claude API", "Space Weather"],
    url: "https://tswi.us",
    image: "/images/projects/tswi.jpg"
  },
  {
    id: "ai-infrastructure-atlas",
    title: "AI Infrastructure Atlas",
    company: "Grantentic",
    category: "Data & Dashboards",
    dates: "Oct 2026 – Present",
    ongoing: true,
    description: "Interactive world map of 42 source-backed AI data centers and campuses in 18 countries. Every site is tagged by evidence level and operating status, with a link to the public source behind it.",
    tags: ["React", "TypeScript", "Leaflet", "Data Viz"],
    url: "https://ai-infrastructure-map.com",
    image: "/images/projects/ai-atlas.jpg"
  },
  {
    id: "ai-prompt-library",
    title: "AI Prompt Library",
    company: "Independent",
    category: "GenAI/SaaS",
    dates: "Aug 2026 – Present",
    ongoing: true,
    description: "Free library of 2,430+ ready-to-use business prompts across 20 categories for solopreneurs and small businesses, with search and filters, for Claude, ChatGPT, Gemini, Manus and Grok.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    url: "https://www.aipromptlibrary.us",
    image: "/images/projects/promptlibrary.jpg"
  },
  {
    id: "neuman-spacedrone",
    title: "Neuman-class 6U CubeSat",
    company: "Deep Space Dynamics",
    category: "Space Tech",
    dates: "Jun 2024 – Jan 2026",
    ongoing: false,
    description: "6U CubeSat class for space situational awareness, PNT, space weather intelligence and deep space communications at Venus, Earth, Luna and Mars Lagrange points (L4/L5). Successfully completed: bill of materials and engineering model design.",
    tags: ["CubeSat", "PNT", "Deep Space", "Aerospace"],
    image: "/images/projects/spacedrone.jpg"
  },
  {
    id: "depin-dashboard",
    title: "DePIN Sector Intelligence Dashboard",
    company: "DPIN Foundation",
    category: "Data & Dashboards",
    dates: "Aug 2025 – Dec 2025",
    description: "Live dashboard for the decentralized physical infrastructure sector: market cap and token moves from CoinGecko, device counts, sector revenue and project mix, built to support DPIN Foundation's strategy work.",
    tags: ["React", "Netlify Functions", "CoinGecko API", "Claude Code"],
    url: "https://dpin-combined-governance-dashboard.netlify.app",
    image: "/images/projects/depin-dashboard.jpg"
  },
  {
    id: "wild-roots",
    title: "Wild Roots E-commerce",
    company: "Parker Dewey",
    category: "Web Dev",
    description: "Full-stack e-commerce application with React frontend, Node.js backend, MongoDB database, secure authentication, and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "E-commerce"],
    image: "/images/projects/wildroots.jpg"
  },
  {
    id: "myloop-gtm",
    title: "MyLoop GTM Strategy",
    company: "Parker Dewey",
    category: "Marketing",
    description: "Mobile app launch strategy including market research, user personas, and cross-channel campaigns. Client feedback: 'executing like an industry veteran.'",
    tags: ["GTM", "Mobile App", "Marketing Strategy"],
    image: "/images/projects/myloop.jpg"
  },
  {
    id: "build-grant",
    title: "BUILD Grant Analysis",
    company: "Parker Dewey",
    category: "Consulting",
    description: "$2.5M grant application support with comprehensive benefit-cost analysis for Southeast Kansas Regional Planning Commission.",
    tags: ["Grant Analysis", "Government", "Economic Development"],
    image: "/images/projects/build-grant.jpg"
  }
];
