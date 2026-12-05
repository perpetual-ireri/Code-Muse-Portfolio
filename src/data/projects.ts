import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "satima-airbnb",
    title: "Satima Airbnb",
    category: "Hospitality / Booking",
    year: "2023",
    status: "live",
    role: "Full-Stack Developer · Lead UI/UX",
    shortDescription:
      "A high-converting property listing platform for holiday rentals in Kenya, featuring per-night and per-guest rental models.",
    overview:
      "Satima is a property listing and booking platform presenting holiday rentals across Kenya. Featured listings, category badges (Top Rated, Verified, Rare Find, New Listing) and pricing per night or per guest are core to the experience.",
    problem:
      "Property hosts needed a trustworthy, conversion-focused listing platform that made discovery and pricing transparent for prospective guests.",
    solution:
      "Designed and built the UI/UX and full-stack flows: browse featured listings, filter by price model, view listing detail with amenities, and reach booking. Emphasized trust signals throughout.",
    objectives: [
      "Deliver a high-converting listing surface with clear pricing.",
      "Establish trust via verification and rating signals.",
      "Support both per-night and per-guest rental models.",
    ],
    technicalApproach: [
      "Full-stack architecture with property listing data model.",
      "UI/UX system for listing cards, badges and detail views.",
      "Booking inquiry flow integrated with host contact.",
    ],
    features: [
      "Featured listings with badges (Top Rated, Verified, Rare Find)",
      "Per-night and per-guest pricing",
      "Category-based listing discovery",
      "Responsive listing detail pages",
    ],
    technologies: ["Full-Stack Development", "UI/UX", "Booking Systems"],
    images: ["/images/projects/satima-1.webp"],
    liveUrl: "https://satima.co.ke/",
  },
  {
    slug: "solo-african-safaris",
    title: "Solo African Safaris",
    category: "Travel & Tourism",
    year: "2023",
    status: "live",
    role: "Senior Software Developer & IT Administrator",
    shortDescription:
      "A safari and travel platform showcasing East African destinations and personalized safari itineraries.",
    overview:
      "Solo African Safaris presents curated safari experiences across Kenya, Tanzania, Uganda and Rwanda — with expert-guided itineraries, destination showcases and multi-country safari programs.",
    problem:
      "An East African safari operator needed a modern, trustworthy digital platform to present multi-country safari offerings and convert interest into inquiries.",
    solution:
      "Delivered the digital platform with destination showcases, tour listings and inquiry-driven conversion paths, backed by ongoing IT administration and hosting support.",
    objectives: [
      "Present East African safari itineraries clearly.",
      "Establish credibility via expert-guide positioning.",
      "Drive inquiries from international travelers.",
    ],
    technicalApproach: [
      "Content-forward travel site with itinerary pages.",
      "Inquiry and contact flows integrated into conversion paths.",
      "IT administration, hosting and ongoing operations support.",
    ],
    features: [
      "Multi-country safari itineraries",
      "Destination showcase pages",
      "Guided tour program presentation",
      "Travel inquiry contact flows",
    ],
    technologies: ["Web Development", "IT Administration", "Inquiry Flows"],
    images: ["/images/projects/solo-1.webp"],
    liveUrl: "https://soloafricansafaris.com/",
  },
  {
    slug: "dream-package-adventures",
    title: "Dream Package Adventures",
    category: "Travel Technology",
    year: "2023",
    status: "live",
    role: "Full-Stack Developer",
    shortDescription:
      "A travel agency website with a tour booking management system, built with React.js, Laravel and MySQL.",
    overview:
      "Dream Package Adventures is a travel agency platform combining a customer-facing tour website with a backend tour booking management system.",
    problem:
      "The agency needed both a customer-facing tour presentation site and an internal system to manage tour packages and bookings.",
    solution:
      "Built a React.js frontend for tour discovery, backed by a Laravel + MySQL application handling tour packages, booking requests and administrative management.",
    objectives: [
      "Present tour packages to travelers.",
      "Enable booking requests through a managed backend.",
      "Give administrators a system for tour and booking management.",
    ],
    technicalApproach: [
      "React.js frontend for tour discovery and booking requests.",
      "Laravel backend with MySQL for tour and booking management.",
      "Separated customer-facing flows from admin management.",
    ],
    features: [
      "Tour package listings",
      "Tour booking request flow",
      "Administrative tour management",
      "MySQL-backed booking records",
    ],
    technologies: ["React.js", "Laravel", "MySQL"],
    images: ["/images/projects/dream-package-1.webp"],
    liveUrl: "http://dreampackageadventures.com/",
  },
  {
    slug: "lex-media",
    title: "Lex Media",
    category: "Media & Digital Marketing",
    year: "2023",
    status: "live",
    role: "Software Developer",
    shortDescription:
      "Website for a leading Kenyan media production and digital marketing company.",
    overview:
      "Lex Media is a media production and digital marketing company in Kenya. The site positions the brand as Trusted. Creative. Innovative. Reliable. and presents its services and portfolio.",
    problem:
      "A media production brand needed a polished digital presence matching its creative and marketing positioning.",
    solution:
      "Developed the marketing site with strong brand positioning, service showcases and conversion-oriented structure.",
    objectives: [
      "Establish a compelling brand presence online.",
      "Showcase services and portfolio work.",
      "Support lead generation for marketing services.",
    ],
    technicalApproach: [
      "Modern web stack optimized for brand presentation.",
      "Service and portfolio layout.",
      "Deployment on Vercel.",
    ],
    features: [
      "Brand positioning and hero",
      "Service showcase",
      "Portfolio and contact flows",
    ],
    technologies: ["Web Development", "Digital Marketing", "Vercel"],
    images: ["/images/projects/lex-media-1.webp"],
    liveUrl: "https://lex-media-chi.vercel.app/",
  },
  {
    slug: "signal-africa-safaris",
    title: "Signal Africa Safaris",
    category: "Travel & Tourism",
    year: "2024",
    status: "live",
    role: "Software Developer",
    shortDescription:
      "A Next.js + TypeScript safari platform for Kenya and African wildlife tours.",
    overview:
      "Signal Africa Safaris is a Next.js, TypeScript and Tailwind CSS travel site focused on Kenyan safari experiences, wildlife tours and African tourism discovery.",
    problem:
      "A safari operator needed a modern, high-performance travel site to present Kenyan and African wildlife tour offerings.",
    solution:
      "Built the platform in Next.js with TypeScript and Tailwind for performance, clarity and responsive presentation across destinations and tours.",
    objectives: [
      "Deliver a fast, modern safari discovery experience.",
      "Present wildlife and tourism content cleanly.",
      "Maintain strong Core Web Vitals with Next.js.",
    ],
    technicalApproach: [
      "Next.js App Router for performance.",
      "TypeScript for type-safe content and components.",
      "Tailwind CSS for responsive design system.",
    ],
    features: [
      "Safari and wildlife tour showcase",
      "Responsive travel presentation",
      "Fast Next.js delivery",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    images: ["/images/projects/signal-1.webp"],
    liveUrl: "https://signal-africa-safaris.vercel.app/",
  },
  {
    slug: "waraka-homes",
    title: "Waraka Homes Kenya",
    category: "Real Estate / Operations",
    year: "2023",
    status: "development",
    role: "IT Manager",
    shortDescription:
      "IT leadership and technology operations for a Kenya-based property and homes organization.",
    overview:
      "Waraka Homes Kenya is a property/homes organization where I served as IT Manager, overseeing technology operations and digital systems supporting the business.",
    problem:
      "The organization required managed IT infrastructure, technology systems and digital tooling to support its operations.",
    solution:
      "Provided IT management covering infrastructure operations, digital systems oversight and technology support for the property business.",
    objectives: [
      "Maintain reliable IT systems for business operations.",
      "Support and oversee digital property tooling.",
      "Guide technology decisions as the organization scales.",
    ],
    technicalApproach: [
      "IT administration and systems oversight.",
      "Support for property-related digital platforms.",
      "Technology coordination with business stakeholders.",
    ],
    features: [
      "IT infrastructure management",
      "Digital systems oversight",
      "Technology decision support",
    ],
    technologies: ["IT Administration", "Systems Oversight", "Digital Operations"],
    images: ["/images/projects/waraka-1.webp"],
  },
  {
    slug: "spa-booking-review",
    title: "Spa Booking & Review",
    category: "Booking Systems",
    year: "In development",
    status: "development",
    role: "Architect",
    shortDescription:
      "A booking and review platform for spa services — currently in development.",
    overview:
      "A spa service platform currently in development, combining online booking flows with a customer review system.",
    problem:
      "Spa businesses need a streamlined booking surface combined with review-based trust building.",
    solution:
      "An in-progress platform combining reservation flows and verified review presentation for spa services.",
    objectives: [
      "Enable online booking for spa services.",
      "Support customer reviews and ratings.",
      "Deliver an elegant, trustworthy booking experience.",
    ],
    technicalApproach: [
      "Booking flow and reservation data modeling (in progress).",
      "Review system with rating structure (in progress).",
    ],
    features: [
      "Online booking (planned)",
      "Customer reviews (planned)",
      "Service catalog (planned)",
    ],
    technologies: ["Booking Systems", "Reviews", "Web Development"],
    images: ["/images/projects/spa-1.webp"],
  },
  {
    slug: "perpetual-serene-travel",
    title: "Perpetual Serene Travel",
    category: "Travel Technology",
    year: "In development",
    status: "development",
    role: "Developer",
    shortDescription:
      "A travel and trip scheduling platform with e-commerce — currently in development.",
    overview:
      "Perpetual Serene Travel is a travel platform in development, focused on trip scheduling and e-commerce flows for travel services.",
    problem:
      "Travel customers need a smooth way to schedule trips and purchase travel offerings online.",
    solution:
      "An in-progress platform combining trip scheduling with travel e-commerce.",
    objectives: [
      "Enable trip scheduling online.",
      "Support travel e-commerce.",
      "Deliver a smooth planning-to-booking experience.",
    ],
    technicalApproach: [
      "Trip scheduling workflows (in progress).",
      "E-commerce travel product flows (in progress).",
    ],
    features: [
      "Trip scheduling (planned)",
      "Travel e-commerce (planned)",
      "Booking flow (planned)",
    ],
    technologies: ["Travel Technology", "E-commerce", "Booking"],
    images: ["/images/projects/serene-1.webp"],
  },
  {
    slug: "algorynth",
    title: "Algorynth",
    category: "Experimental Technology",
    year: "In development",
    status: "development",
    role: "Founder / Developer",
    shortDescription:
      "An experimental algorithmic trading technology initiative — automated market scanning, strategy backtesting and broker integration. Initial target: Deriv.",
    overview:
      "Algorynth is an envisioned platform in development, focused on automated trading tools, market scanning, trading strategy backtesting and broker integration. It is an experimental initiative and not yet an established commercial product.",
    problem:
      "Discretionary and semi-manual trading workflows struggle with consistent rule-based evaluation and backtesting.",
    solution:
      "Algorynth aims to provide structured backtesting first, then demo trading, then live automation — with Deriv as the initial integration target.",
    objectives: [
      "Provide trading strategy backtesting.",
      "Support demo trading before live automation.",
      "Integrate with Deriv as an initial broker target.",
    ],
    technicalApproach: [
      "Phase 1 — Backtesting engine.",
      "Phase 2 — Demo trading environment.",
      "Phase 3 — Live automation with broker integration.",
    ],
    features: [
      "Automated market scanning (planned)",
      "Strategy backtesting (in development)",
      "Broker integration target: Deriv (planned)",
    ],
    technologies: ["Backtesting", "Trading Algorithms", "Broker APIs"],
    images: ["/images/projects/algorynth-1.webp"],
  },
];
