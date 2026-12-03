export type ProjectTier = "enterprise" | "live" | "archived" | "concept";

export interface ProjectChallenge {
  title: string;
  rootCause: string;
  resolution: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  tierLabel: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  architectureSteps?: string[];
  challenges?: ProjectChallenge[];
  metrics: string[];
  techStack: string[];
  liveUrl?: string;
  liveNote?: string;
  accentColor: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
  startingScope: string;
  techStack: string[];
  proofReference: {
    title: string;
    metric: string;
    link: string;
  };
  faqs: ServiceFAQ[];
}

export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  series: string;
  author: string;
  format: string;
  amazonUrl: string;
  description: string;
  topics: string[];
  rating?: {
    score: string;
    count: number;
    highlightQuote: string;
    reviewerLocation: string;
  };
}

export const SITE_CONFIG = {
  name: "SK Digital Services",
  tagline: "Software Development · Web Platforms · Digital Products",
  description:
    "SK Digital Services engineers custom web applications, enterprise portals, high-converting websites, and standalone software products like SKCAD.",
  url: "https://skdigitalservices.online",
  email: "skdigitalservicesindia@gmail.com",
  whatsappNumber: "917877273718",
  location: "Ajmer, Rajasthan, India",
  calUrl: "https://cal.com/skdigitalservices/15min", // Apna actual Cal.com link yahan daalein
};

export const FOUNDER_PROFILE = {
  name: "Saddam Kathat",
  role: "Founder & Lead Full-Stack Engineer",
  penName: "TechSaddam",
  location: "Ajmer, Rajasthan, India",
  bio: "Full-stack software engineer, project lead, creator of SKCAD, and published technical author. With hands-on experience architecting high-concurrency university enrollment & payment portals (processing 5,600+ enrollments and ₹1.85 Cr+ in transactions), Saddam founded SK Digital Services to bridge custom client software engineering with in-house digital product creation.",
  highlights: [
    "Architected & reconciled ₹1.85 Cr+ in live SBI ePay university transactions",
    "Engineered SKCAD — a browser-based 2D civil & architectural CAD studio",
    "Published technical author on Amazon KDP (Salesforce Career Path Series)",
    "Full-stack specialist across Next.js, React, TypeScript, PHP (PDO) & SQL",
  ],
  socials: [
    {label:"Portfolio", handle:"Founder Portfolio", url:"https://saddam.skdigitalservices.online"},
    {
      label: "GitHub",
      handle: "@techsaddam",
      url: "https://github.com/techsaddam",
    },
    {
      label: "LinkedIn",
      handle: "Saddam Kathat",
      url: "https://www.linkedin.com/in/saddam-kathat",
    },
    {
      label: "Amazon Author",
      handle: "amazon.com/author/techsaddam",
      url: "https://www.amazon.com/author/techsaddam",
    },
    {
      label: "X (Twitter)",
      handle: "@techsaddam",
      url: "https://x.com/techsaddam",
    },
    {
      label: "Live SKCAD App",
      handle: "https://skcad.skdigitalservices.online/",
      url: "https://skcad.skdigitalservices.online/",
    },
  ],
};

export const PROFICIENCY_STACK = [
  {
    category: "Frontend & Interactive UI",
    description:
      "Fast, accessible, mobile-first interfaces and complex browser graphics engines.",
    skills: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5 Canvas (2D CAD)",
      "Framer Motion",
    ],
  },
  {
    category: "Backend & Relational Databases",
    description:
      "Normalized schemas, server-side validation, and high-concurrency APIs.",
    skills: [
      "PHP (PDO)",
      "Node.js / Next.js Server Actions",
      "MySQL",
      "PostgreSQL",
      "RESTful APIs",
      "Sanity Headless CMS",
    ],
  },
  {
    category: "Payment Gateways & Security",
    description:
      "Zero-trust financial pipelines, encryption, and immutable transaction logs.",
    skills: [
      "AES-128 / OpenSSL Encryption",
      "SBI ePay Aggregator API",
      "Razorpay / PayU",
      "Server-Side Fee Engines",
      "Immutable Audit Logging",
      "OWASP Input Hardening",
    ],
  },
  {
    category: "Cloud, DevOps & Technical SEO",
    description:
      "Zero-downtime deployments, search engine indexing, and domain migrations.",
    skills: [
      "Vercel",
      "Git & GitHub CI/CD",
      "Linux / cPanel / SSL",
      "Next.js Metadata & JSON-LD",
      "301 SEO Migrations",
      "Google Search Console & GA4",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-web-saas-development",
    title: "Custom Web & SaaS Development",
    tagline:
      "Full-stack web applications and interactive browser software built for speed and scale.",
    shortDesc:
      "Scalable full-stack web applications, SaaS platforms, and interactive browser tools engineered with Next.js, React, and TypeScript.",
    overview:
      "Off-the-shelf templates break down the moment your business logic gets unique. We architect custom React and Next.js applications from the database schema up—whether you are launching a multi-user SaaS product, an interactive browser tool like SKCAD, or a high-traffic web platform.",
    deliverables: [
      "Next.js (App Router) & React TypeScript architecture",
      "Relational database modeling (PostgreSQL / MySQL) & secure REST APIs",
      "Role-based authentication, user dashboards & cloud deployment",
      "Core Web Vitals optimization & dynamic technical SEO metadata",
    ],
    idealFor: "Startups, SaaS founders & growing digital businesses",
    timeline: "3 – 8 Weeks",
    startingScope: "Milestone-based fixed quote after technical scoping",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "MySQL",
      "Vercel",
    ],
    proofReference: {
      title: "SKCAD — Browser-Based 2D CAD Studio",
      metric: "Built & shipped in-house using React & HTML5 Canvas",
      link: "/products/skcad",
    },
    faqs: [
      {
        question: "Do we own 100% of the source code and repositories?",
        answer:
          "Yes. All code is pushed to your GitHub repository with full documentation, environment setup guides, and zero vendor lock-in.",
      },
      {
        question:
          "Can you integrate third-party APIs or custom backend logic?",
        answer:
          "Yes—we regularly integrate payment gateways, email automation (Resend/SMTP), headless CMS platforms, and custom REST/SQL backends.",
      },
    ],
  },
  {
    slug: "business-portals-automation",
    title: "Enterprise Portals & Workflow Automation",
    tagline:
      "High-concurrency administrative portals, fee engines, and encrypted payment pipelines.",
    shortDesc:
      "Mission-critical enrollment systems, payment gateway integrations, billing dashboards, and ERP workflows that eliminate manual bottlenecks.",
    overview:
      "Manual spreadsheets, disconnected challans, and fragile payment callbacks cost institutions time and money. Proven through our production deployment handling 5,600+ student enrollments and ₹1.85 Cr+ in online reconciliations, we build auditable portals with zero-trust server validation.",
    deliverables: [
      "Custom admin, student, or customer self-service portals",
      "AES-128 encrypted payment gateway integration (SBI ePay, Razorpay, PayU)",
      "Rule-driven dynamic fee calculators, PDF receipts & immutable audit logs",
      "Legacy PHP/MySQL system hardening or migration to modern Next.js",
    ],
    idealFor: "Educational institutions, enterprises & operations teams",
    timeline: "4 – 10 Weeks",
    startingScope: "Custom enterprise architecture & phased milestone delivery",
    techStack: [
      "PHP (PDO)",
      "MySQL",
      "Next.js",
      "OpenSSL / AES-128",
      "SBI ePay",
      "Razorpay",
    ],
    proofReference: {
      title: "University Enrollment & Payment Reconciliation Portal",
      metric:
        "5,600+ enrollments & ₹1.85 Cr+ reconciled with zero discrepancies",
      link: "/work/university-enrollment-erp",
    },
    faqs: [
      {
        question:
          "How do you prevent payment tampering or lost callback transactions?",
        answer:
          "We calculate all fees strictly server-side before encryption and use an insert-first audit log table so every encrypted and decrypted bank response is recorded before database updates occur.",
      },
      {
        question:
          "Can you upgrade an existing PHP/MySQL portal without losing data?",
        answer:
          "Yes. We audit your existing relational tables, preserve historical records, and either harden the current backend or build a modern React/Next.js frontend over your existing database.",
      },
    ],
  },
  {
    slug: "website-redesign-ui-ux",
    title: "Modern Website Design & Redesign",
    tagline:
      "Fast, mobile-first corporate and institutional websites built to convert visitors into leads.",
    shortDesc:
      "Transforming outdated static websites into fast, mobile-first, conversion-engineered digital storefronts that build immediate buyer trust.",
    overview:
      "Most local and B2B websites lose credible buyers within seconds due to slow load times, broken mobile layouts, or vague messaging. We rebuild your web presence with clean typography, structured service pages, instant WhatsApp/inquiry hooks, and an easy-to-edit content setup.",
    deliverables: [
      "Conversion-focused UI/UX wireframing & responsive mobile-first build",
      "Modern React / Next.js or clean static HTML/Tailwind architecture",
      "Direct lead capture forms, WhatsApp integration & Google Maps setup",
      "Safe domain migration with 301 redirects to protect existing search rankings",
    ],
    idealFor:
      "B2B companies, coaching institutes, schools, retail & hospitality",
    timeline: "1 – 3 Weeks",
    startingScope: "Transparent fixed-price package based on page count",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5 / CSS3",
      "Sanity CMS",
    ],
    proofReference: {
      title: "SuptaTech, SabkaHub & TechBharta",
      metric: "Live production deployments engineered for speed & clarity",
      link: "/work",
    },
    faqs: [
      {
        question:
          "Will redesigning our old website hurt our current Google rankings?",
        answer:
          "No—we map every existing indexed URL before launch and configure permanent 301 redirects along with improved metadata so you retain and grow your search visibility.",
      },
      {
        question:
          "Will I be able to update text or blog posts myself after launch?",
        answer:
          "Yes. We can connect a user-friendly headless CMS (like Sanity Studio) so you can publish blogs, update services, or add portfolio items without touching code.",
      },
    ],
  },
  {
    slug: "technical-seo-digital-growth",
    title: "Technical SEO & Performance Engineering",
    tagline:
      "Clean semantic architecture, structured schema, and Core Web Vitals optimization.",
    shortDesc:
      "Structured metadata, schema markup, page speed optimization, and local search architecture to capture high-intent organic leads.",
    overview:
      "Good design means nothing if buyers cannot find you on Google. Instead of spammy backlink schemes, we focus on verifiable technical foundations: fast server rendering, clean URL hierarchy, JSON-LD structured data, and local search optimization.",
    deliverables: [
      "Technical site audit, crawlability fixes & XML sitemap generation",
      "JSON-LD Organization, Service & LocalBusiness structured data",
      "Google Business Profile alignment & regional keyword targeting",
      "Lighthouse performance, accessibility & mobile usability tuning",
    ],
    idealFor: "Service businesses looking for sustainable organic leads",
    timeline: "2-Week Audit & Setup / Ongoing",
    startingScope: "One-time technical overhaul or monthly growth retainer",
    techStack: [
      "Next.js Metadata API",
      "JSON-LD Schema",
      "Google Search Console",
      "GA4",
    ],
    proofReference: {
      title: "SK Digital Services & Client Web Architecture",
      metric:
        "Built around strict semantic HTML & Lighthouse best practices",
      link: "/about",
    },
    faqs: [
      {
        question:
          "How long does technical SEO take to show measurable results?",
        answer:
          "Crawlability, page speed, and rich-snippet indexing improvements typically reflect in Google Search Console within 2 to 6 weeks, while competitive keyword rankings compound over 3 to 6 months.",
      },
      {
        question:
          "Do you provide transparent reporting without vanity metrics?",
        answer:
          "Yes. You get direct access to Google Search Console and GA4 metrics showing real search impressions, clicks, and actual form/WhatsApp inquiries.",
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: "university-enrollment-erp",
    title: "University Enrollment & Payment Reconciliation Portal",
    subtitle: "High-Concurrency Academic ERP & SBI ePay Gateway Integration",
    tier: "enterprise",
    tierLabel: "Enterprise Case Study",
    category: "Enterprise Portals & FinTech",
    year: "2025–26 Session",
    summary:
      "Architected an end-to-end student enrollment, dynamic late-fee engine, online document verification, and AES-128 encrypted SBI ePay reconciliation platform.",
    problem:
      "Managing 5,600+ annual university enrollments with rule-based late fees, document discrepancy checks, and online fee collections risked duplicate payments, frontend amount tampering, and manual bank reconciliation bottlenecks.",
    solution:
      "Engineered a relational PHP (PDO) & MySQL enrollment workflow paired with a zero-trust SBI ePay integration. Fees are computed strictly server-side, encrypted via AES-128 (OpenSSL), and recorded in an insert-first immutable audit log before updating enrollment records.",
    architectureSteps: [
      "Unique Enrollment ID & Session Authentication",
      "State-Aware Print Preview & Duplicate Payment Lock",
      "Rule-Driven Dynamic Base + Late Fee Engine",
      "AES-128 Encrypted SBI ePay Payload Transmission",
      "Insert-First Audit Log & Automated Reconciliation",
    ],
    challenges: [
      {
        title: "HTTPS Callback Mixed-Content Security Blocks",
        rootCause:
          "Redirecting from SBI's secure https:// gateway to a dynamic return URL configured with an http:// base constant triggered browser security warnings.",
        resolution:
          "Enforced strict HTTPS protocol resolution across all callback constants and server headers.",
      },
      {
        title: "Silent Gateway Handshake & Encryption Failures",
        rootCause:
          "Auto-submitting encrypted forms masked whether failures originated from OpenSSL configuration, payload formatting, or bank IP whitelisting.",
        resolution:
          "Built an isolated Environment Health Diagnostic (loopback AES test + cURL reachability) and Pre-Payment Payload Inspector to verify decimal formatting before live transmission.",
      },
      {
        title: "Zero-Trust Financial & Audit Integrity",
        rootCause:
          "Needed strict protection against client-side fee tampering, double-charging paid forms, and losing callback payloads during database exceptions.",
        resolution:
          "Implemented server-side fee recalculation on POST, idempotent payment status locks, PDO prepared statements, and insert-first transaction logging.",
      },
    ],
    metrics: [
      "5,600+ Student Enrollments",
      "₹1.85 Cr+ Reconciled Online",
      "Zero Financial Discrepancies",
    ],
    techStack: [
      "PHP (PDO)",
      "MySQL",
      "AES-128 / OpenSSL",
      "SBI ePay API",
      "JavaScript",
    ],
    liveNote:
      "Internal institutional portal — live URL withheld for student data privacy & confidentiality.",
    accentColor: "indigo",
  },
  {
    slug: "suptatech",
    title: "SuptaTech",
    subtitle: "Corporate Technology & Digital Presence Platform",
    tier: "live",
    tierLabel: "Live Production",
    category: "Corporate Web Development",
    year: "Live",
    summary:
      "Designed and engineered a fast, authoritative web presence for SuptaTech, focusing on clear service communication, mobile responsiveness, and technical SEO.",
    problem:
      "Needed a credible, fast-loading corporate website capable of clearly presenting technical capabilities to prospective B2B clients across desktop and mobile devices.",
    solution:
      "Built a clean, responsive architecture with structured service sections, direct inquiry pathways, semantic HTML5 markup, and optimized asset delivery.",
    architectureSteps: [
      "Information Architecture & B2B Messaging Hierarchy",
      "Mobile-First Responsive Layout & Component System",
      "On-Page Technical SEO & Performance Tuning",
      "Production Domain Deployment & SSL Configuration",
    ],
    metrics: [
      "Live Production Site",
      "Mobile-First Architecture",
      "SEO Indexed",
    ],
    techStack: ["HTML5 / CSS3", "JavaScript", "Responsive UI", "Technical SEO"],
    liveUrl: "https://suptatech.com",
    accentColor: "emerald",
  },
  {
    slug: "sabkahub",
    title: "SabkaHub",
    subtitle: "Multi-Category Digital Platform & Web Portal",
    tier: "live",
    tierLabel: "Live Production",
    category: "Web Platform",
    year: "Live",
    summary:
      "Built a structured, scalable web platform designed for seamless user navigation, fast page loads, and clear information architecture.",
    problem:
      "Organizing diverse digital offerings into an intuitive, lightweight web experience that loads quickly even on slower mobile networks.",
    solution:
      "Engineered a clean, modular web interface with predictable navigation paths, lightweight styling, and clear call-to-action funnels.",
    architectureSteps: [
      "Category Taxonomy & Navigation Blueprint",
      "Lightweight Frontend Engineering",
      "Cross-Browser & Mobile Viewport Testing",
      "Live Hosting & Uptime Optimization",
    ],
    metrics: ["Live Production Site", "Fast Page Delivery", "Clean UX"],
    techStack: ["Web Architecture", "Responsive CSS", "JavaScript", "SEO"],
    liveUrl: "https://sabkahub.com",
    accentColor: "emerald",
  },
  {
    slug: "techbharta",
    title: "TechBharta",
    subtitle: "Technology Media & Digital Solutions Portal",
    tier: "live",
    tierLabel: "Live Production",
    category: "Digital Media & Web",
    year: "Live",
    summary:
      "Developed a clean, reader-friendly technology portal engineered for organic search visibility, structured content delivery, and cross-device performance.",
    problem:
      "Required a high-readability publishing and digital tech platform optimized for organic search discovery and fast content consumption.",
    solution:
      "Implemented clean typographic hierarchy, structured article templates, and technical SEO best practices to support sustainable organic traffic.",
    architectureSteps: [
      "Editorial Layout & Typography System",
      "Search-Engine Friendly URL & Metadata Structure",
      "Responsive Card & Article Templates",
      "Production Deployment & Analytics Setup",
    ],
    metrics: [
      "Live Production Site",
      "Search-Engine Ready",
      "High Readability",
    ],
    techStack: ["Web Architecture", "CMS Workflows", "On-Page SEO"],
    liveUrl: "https://techbharta.com",
    accentColor: "emerald",
  },
  {
    slug: "rd-classes",
    title: "RD Classes",
    subtitle: "Coaching Institute Portal & Student Lead System",
    tier: "archived",
    tierLabel: "Archived Deployment",
    category: "EdTech & Institutional",
    year: "Completed",
    summary:
      "Created a structured academic showcase featuring course schedules, faculty highlights, and direct parent/student inquiry workflows.",
    problem:
      "Local coaching institute needed a clear online presence so students and parents could inspect batch details, results, and submit admission inquiries from mobile phones.",
    solution:
      "Designed and launched a mobile-first institutional website with structured course cards, location integration, and direct inquiry capture.",
    architectureSteps: [
      "Academic Course & Batch Structuring",
      "Mobile-First Student & Parent UI",
      "Admission Inquiry & Contact Integration",
    ],
    metrics: ["Delivered Client Project", "Mobile-First Academic UI"],
    techStack: ["HTML5 / CSS3", "JavaScript", "Responsive UI"],
    liveNote:
      "Client domain registration subsequently expired; preserved as an archived delivery case study.",
    accentColor: "amber",
  },
  {
    slug: "kesar-sweets",
    title: "Kesar Sweets — Digital Storefront",
    subtitle: "Modern E-Commerce & Hospitality UI/UX Redesign Prototype",
    tier: "concept",
    tierLabel: "Live GitHub Prototype",
    category: "UI/UX Concept",
    year: "Concept Build",
    summary:
      "A modern digital storefront prototype built to demonstrate high-impact visual merchandising, festival catalog browsing, and mobile-first ordering UX.",
    problem:
      "Traditional sweet and hospitality brands often rely on outdated static pages that fail to showcase festive gift boxes and specialty items effectively.",
    solution:
      "Engineered a vibrant, responsive storefront prototype hosted on GitHub Pages featuring curated product grids, gift box highlights, and seamless mobile browsing.",
    architectureSteps: [
      "Visual Merchandising & Brand Palette System",
      "Responsive Product & Festive Catalog Grids",
      "GitHub Pages Continuous Deployment",
    ],
    metrics: ["Live GitHub Demo", "Mobile-First Storefront"],
    techStack: ["HTML5", "Modern CSS", "Interactive JS", "GitHub Pages"],
    liveUrl: "https://github.com",
    accentColor: "sky",
  },
  {
    slug: "jiwatram-furnitures",
    title: "Jiwatram Furnitures — Showroom Concept",
    subtitle: "Interior & Custom Furniture Catalog UI/UX Concept",
    tier: "concept",
    tierLabel: "UI/UX Concept",
    category: "Retail & Interior UI",
    year: "Concept Build",
    summary:
      "A clean, editorial catalog concept designed for custom furniture showrooms to display wood finishes, room collections, and showroom consultation bookings.",
    problem:
      "Furniture buyers need high-clarity visual galleries and dimension/material breakdowns before visiting a physical showroom.",
    solution:
      "Crafted a minimalist, image-forward showroom interface organized by living spaces with direct WhatsApp catalog inquiry triggers.",
    metrics: ["Editorial Showroom UI", "Catalog Architecture"],
    techStack: ["UI/UX Design", "Responsive Grid", "Modern CSS"],
    liveNote: "In-house UI/UX concept & design system showcase.",
    accentColor: "sky",
  },
  {
    slug: "maheshwari-school-portal",
    title: "Maheshwari Public School — Academic Concept",
    subtitle: "K–12 Institutional Website & Admissions Portal Concept",
    tier: "concept",
    tierLabel: "UI/UX Concept",
    category: "School & Education UI",
    year: "Concept Build",
    summary:
      "A structured K–12 school web concept streamlining parent access to academic calendars, admission guidelines, campus facilities, and notice boards.",
    problem:
      "School websites frequently bury critical parent notices and admission steps behind cluttered menus.",
    solution:
      "Designed an accessible, high-trust institutional interface prioritizing parent announcements, admissions checklists, and campus transparency.",
    metrics: ["Parent-First Navigation", "Admissions UX"],
    techStack: ["UI/UX Architecture", "HTML5 / Tailwind", "Accessibility"],
    liveNote: "In-house institutional design concept.",
    accentColor: "sky",
  },
  {
    slug: "hospitality-restaurant-concept",
    title: "Modern Dining & Table Reservation Concept",
    subtitle: "Restaurant Menu, Ambiance & Direct Table Booking UI",
    tier: "concept",
    tierLabel: "UI/UX Concept",
    category: "Hospitality UI",
    year: "Concept Build",
    summary:
      "A conversion-oriented restaurant web concept combining interactive menu filtering, chef specials, and friction-free table reservation requests.",
    problem:
      "Restaurants lose direct bookings when customers are forced to download heavy PDF menus on mobile devices.",
    solution:
      "Built a fast, mobile-native interactive menu and reservation experience designed to convert local search visitors into diners.",
    metrics: ["Interactive Mobile Menu", "Zero-PDF UX"],
    techStack: ["React / Next.js UI", "Tailwind CSS", "Responsive Design"],
    liveNote: "In-house hospitality UI/UX concept.",
    accentColor: "sky",
  },
];

export const PRODUCTS_DATA = {
  skcad: {
    name: "SKCAD",
    badge: "Flagship Software · Live Beta",
    tagline: "Browser-Based 2D CAD Drafting & Civil Drawing Studio",
    liveAppUrl: "https://skcad.skdigitalservices.online/",
    description:
      "Engineered in-house by SK Digital Services, SKCAD brings precision 2D drafting, layer management, snap-to-grid geometry, and civil layout tools directly into the browser—no heavy desktop installation required.",
    highlights: [
      "Zero-install browser CAD workspace built with React, Next.js & HTML5 Canvas",
      "Precision coordinate snapping, layer controls & geometric primitives",
      "Designed for civil engineers, architects & technical drawing students",
    ],
    features: [
      {
        title: "Precision 2D Drafting Engine",
        desc: "Draw lines, polylines, circles, rectangles, arcs, and civil layout primitives with real-time coordinate feedback.",
      },
      {
        title: "Object Snapping & Grid Controls",
        desc: "Endpoint, midpoint, center, and ortho-mode constraints ensure engineering-grade drafting accuracy inside the browser.",
      },
      {
        title: "Layer & Property Management",
        desc: "Organize complex structural and architectural drawings across color-coded, toggleable layers.",
      },
      {
        title: "Instant Browser Access",
        desc: "Runs directly on modern desktop browsers without multi-gigabyte AutoCAD downloads or high-end GPU requirements.",
      },
    ],
    techStack: ["React", "Next.js", "TypeScript", "HTML5 Canvas", "Tailwind CSS"],
    url: "/products/skcad",
  },
  authorProfile: {
    name: "Saddam Kathat",
    penName: "TechSaddam",
    amazonAuthorUrl: "https://www.amazon.com/author/techsaddam",
    bio: "Founder of SK Digital Services, full-stack software engineer, and published technical author simplifying enterprise CRM and web development for learners worldwide.",
  },
  books: [
    {
      id: "salesforce-for-beginners-2026",
      title: "Salesforce for Beginners (2026)",
      subtitle:
        "The Complete Step-by-Step Guide to Start Your CRM Career (Salesforce Career Path Series Book 1)",
      series: "Salesforce Career Path Series · Book 1",
      author: "Saddam Kathat",
      format: "Kindle Edition",
      amazonUrl: "https://a.co/d/03fipNrf",
      description:
        "A practical, jargon-free starting roadmap for aspiring Salesforce Administrators and Developers—using everyday real-world analogies to explain cloud CRM objects, security, automation, and career preparation.",
      topics: [
        "Salesforce Cloud & CRM Fundamentals",
        "Objects, Fields, Relationships & Data Modeling",
        "Security Model, Profiles & Permission Sets",
        "Step-by-Step Career Roadmap for Beginners",
      ],
      rating: {
        score: "4.6",
        count: 3,
        highlightQuote:
          "I thought he did a good job of simplifying Salesforce by describing main features and the analogies to real world items that most people are familiar with.",
        reviewerLocation: "Verified Reader · United States",
      },
    },
    {
      id: "salesforce-career-series-book-2",
      title: "Salesforce Career Path Series — Book 2",
      subtitle: "Practical Workflows, Platform Automation & Technical Deep-Dive",
      series: "Salesforce Career Path Series · Book 2",
      author: "Saddam Kathat",
      format: "Kindle Edition",
      amazonUrl: "https://a.co/d/0gljr1Oy",
      description:
        "The next step in the Salesforce Career Path Series—bridging foundational admin concepts with real-world business automation, data management, and platform development workflows.",
      topics: [
        "Business Process Automation & Flow Concepts",
        "Data Management, Reports & Dashboards",
        "Real-World Scenario Walkthroughs",
        "Interview & Certification Readiness",
      ],
    },
  ] as BookItem[],
};