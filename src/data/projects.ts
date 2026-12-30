export interface ProjectSlide {
  image: string
  title: string
  description?: string
  tag?: string
}

export interface Project {
  slug: string
  title: string
  shortDescription: string
  description: string
  category: string
  technologies: string[]
  featured: boolean
  status?: 'live' | 'in-progress' | 'completed'
  year?: string
  lastCommitDate?: string
  lastCommitLabel?: string
  liveUrl?: string
  githubUrl?: string
  packageUrl?: string
  articleUrl?: string
  installCommand?: string
  imageAlt?: string
  imageCaption?: string
  image?: string
  workflowDiagram?: string
  workflowDiagramAlt?: string
  workflowDiagramCaption?: string
  gallery?: string[]
  gallerySlides?: ProjectSlide[]
  role?: string
  problem?: string
  solution?: string
  highlights?: string[]
  architecture?: string[]
  challenges?: string[]
  outcome?: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'hookpulse',
    title: 'HookPulse',
    category: 'Developer Tools / Webhooks',
    shortDescription: 'Local-first webhook debugging: capture, inspect, verify supported signatures and replay requests.',
    description: 'A Node.js CLI and local browser dashboard for debugging webhook handlers. Capture requests even before your application is running, inspect their headers, body and response, then replay after fixing your handler.',
    technologies: ['Node.js', 'TypeScript', 'CLI', 'HTTP', 'Webhooks'],
    featured: true,
    status: 'completed',
    year: '2026',
    lastCommitDate: '2026-12-30T20:00:00Z',
    role: 'Creator & Developer',
    packageUrl: 'https://www.npmjs.com/package/@ahmedhusssain/hookpulse',
    articleUrl: 'https://dev.to/syed_ahmed_66418e99b34665/capture-once-replay-after-fixing-your-webhook-handler-mb',
    installCommand: 'npm install -g @ahmedhusssain/hookpulse',
    image: '/projects/hookpulse/dashboard.png',
    imageAlt: 'HookPulse local dashboard showing a captured POST /webhooks/stripe?env=test request (200 OK, 35ms), Replay and Verify tabs, and the JSON payload for evt_demo_001',
    imageCaption: 'HookPulse local dashboard inspecting a captured POST /webhooks/stripe?env=test webhook (200, 35ms), with Replay, Copy cURL, Verify, and JSON body tabs.',
    workflowDiagram: '/projects/hookpulse/workflow.svg',
    workflowDiagramAlt: 'Conceptual workflow diagram showing the four-step HookPulse local debugging loop: Capture HTTP request, Inspect body and headers, Fix local handler, and Replay the same capture',
    workflowDiagramCaption: 'Capture-to-replay workflow diagram (conceptual overview): capture a webhook once locally, inspect headers and raw body, fix your handler, and replay the saved capture.',
    problem: 'When a signed webhook fails during development, triggering a fresh event after every code change slows debugging.',
    solution: 'Capture a request locally, inspect and verify the supported signature with a test secret, fix your handler and replay the captured request without triggering another provider event.',
    architecture: [
      'Capture in catch-only mode or forward to a local application',
      'Inspect request headers, raw body and handler response',
      'Verify supported signatures and replay captured requests locally',
    ],
    challenges: ['A replay can repeat side effects. Use sandbox events and test handlers; do not use production secrets or customer data.'],
    outcome: 'Published @ahmedhusssain/hookpulse on npm and verified the end-to-end local loop against an Express webhook handler with simulated signed requests: capture a test webhook, inspect the failing handler response and raw payload in the dashboard, fix the handler code, and click Replay to re-send the exact captured request and confirm a 200 response without triggering a new provider event.',
  },
  {
    slug: 'shifamanagement',
    title: 'ShifaManagement',
    category: 'Healthcare / Cross-Platform',
    shortDescription:
      'Home healthcare clinical operations, billing, and care plan renewal platform.',
    description:
      'Clinical operations system automating patient intake, diagnostic logs, dynamic fee schedules, 14-day care plan renewals, and WhatsApp PDF dispatch.',
    technologies: [
      'Flutter',
      'Dart',
      'Supabase',
      'PostgreSQL',
      'Row Level Security (RLS)',
      'Riverpod',
    ],
    featured: true,
    status: 'completed',
    year: '2026',
    lastCommitDate: '2026-10-31T15:52:57Z',
    lastCommitLabel: 'Oct 31, 2026',
    role: 'Cross-Platform Systems Developer',
    githubUrl: 'https://github.com/ahmed-husssain/ShifaMangementSystem',
    image: '/projects/shifamanagement/preview.webp',
    gallery: [
      '/projects/shifamanagement/slide-1.webp',
      '/projects/shifamanagement/slide-2.webp',
      '/projects/shifamanagement/slide-3.webp',
      '/projects/shifamanagement/slide-4.webp',
      '/projects/shifamanagement/slide-5.webp',
    ],
    gallerySlides: [
      {
        image: '/projects/shifamanagement/slide-1.webp',
        title: 'Clinical Operations Dashboard (System 2.0)',
        tag: 'CLINICAL CORE',
        description:
          'Cross-platform Flutter operating dashboard tracking active patients, 14-day renewal alerts, and real-time clinical activity logs.',
      },
      {
        image: '/projects/shifamanagement/slide-2.webp',
        title: '1-Click WhatsApp Invoice Dispatch',
        tag: 'AUTOMATION PIPELINE',
        description:
          'Automated invoice PDF generation with instantaneous WhatsApp API dispatch and verified delivery status.',
      },
      {
        image: '/projects/shifamanagement/slide-3.webp',
        title: 'Intelligent Care Alerts & Expiration Monitoring',
        tag: 'REACTIVE CDC ENGINE',
        description:
          'PostgreSQL CDC replication stream monitoring 7-day care plan expirations with priority clinician notifications.',
      },
      {
        image: '/projects/shifamanagement/slide-4.webp',
        title: 'Soft-Delete & Audit History',
        tag: 'COMPLIANCE & AUDIT',
        description:
          'Row Level Security-governed patient records with immutable audit logs preventing accidental medical data loss.',
      },
      {
        image: '/projects/shifamanagement/slide-5.webp',
        title: 'Cloud Infrastructure & Database',
        tag: 'INFRASTRUCTURE',
        description:
          'High-availability Supabase and PostgreSQL configuration maintaining zero infrastructure operational costs.',
      },
    ],
    architecture: [
      'Multi-platform Flutter architecture with Riverpod reactive state management',
      'Database-level invoice generation with PostgreSQL row locking (FOR UPDATE) to prevent duplicates',
      'Row Level Security (RLS) enforcing strict staff vs admin patient privacy at the database level',
      'Real-time PostgreSQL CDC replication stream for 7-day care plan expiration countdowns',
    ],
    outcome:
      'High-reliability clinical management and billing system deployed across mobile and desktop with zero duplicate invoices.',
  },
  {
    slug: 'online-art-gallery',
    title: 'Online Art Gallery',
    category: 'E-Commerce / .NET Full-Stack',
    shortDescription:
      'Real-time art marketplace with live bidding and automatic auction settlement.',
    description:
      'Online art marketplace built with ASP.NET Core and SQL Server. Features optimistic concurrency control (RowVersion), SignalR WebSocket bid streams, and in-memory duplicate submission checks.',
    technologies: [
      'C#',
      '.NET',
      'ASP.NET Core MVC',
      'CQRS / MediatR',
      'SignalR WebSockets',
      'EF Core',
      'SQL Server',
      'OAuth 2.0',
      'IMemoryCache',
      'BackgroundService',
    ],
    featured: true,
    status: 'live',
    year: '2026',
    lastCommitDate: '2026-10-11T07:36:14Z',
    lastCommitLabel: 'Oct 11, 2026',
    role: 'Full-Stack .NET Developer',
    liveUrl: 'https://gallrex.runasp.net',
    githubUrl: 'https://github.com/ahmed-husssain/Online-Art-Gallery',
    image: '/projects/online-art-gallery/slide-1.webp',
    gallery: [
      '/projects/online-art-gallery/slide-1.webp',
      '/projects/online-art-gallery/slide-2.webp',
      '/projects/online-art-gallery/slide-3.webp',
    ],
    gallerySlides: [
      {
        image: '/projects/online-art-gallery/slide-1.webp',
        title: 'Hero & Curated Artwork Showcase',
        tag: 'VISUAL SHOWCASE',
        description:
          'Interactive artwork catalog built with responsive layouts and fast database queries.',
      },
      {
        image: '/projects/online-art-gallery/slide-2.webp',
        title: 'Curated Catalog & Live Bidding Arena',
        tag: 'LIVE AUCTION FLOOR',
        description:
          'Live auction floor powered by ASP.NET Core SignalR and EF Core concurrency checks to prevent conflicting bids.',
      },
      {
        image: '/projects/online-art-gallery/slide-3.webp',
        title: 'Multi-Provider OAuth 2.0 & Identity Gateway',
        tag: 'IDENTITY & AUTH',
        description:
          'Glassmorphic authentication gateway supporting Google OAuth 2.0, secure session persistence, and ASP.NET Core Identity credential store.',
      },
    ],
    architecture: [
      'Optimistic concurrency control with EF Core RowVersion to prevent simultaneous bid conflicts',
      'In-memory caching to catch double-clicks and prevent duplicate bid submissions',
      'Real-time price updates pushed to active rooms via ASP.NET Core SignalR (AuctionHub)',
      'Background worker (BackgroundService) that checks and closes expired auctions every 15 seconds',
    ],
    outcome:
      'Smooth live bidding with instant price updates and reliable conflict resolution.',
  },
  {
    slug: 'mockrithm',
    title: 'Mockrithm',
    category: 'AI / Web Application',
    shortDescription:
      'AI-driven interview preparation web platform designed to help students practice technical interviews.',
    description:
      'Conversational technical interview simulator featuring real-time audio analysis, Monaco in-browser code evaluation, and automated competency scoring.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Firebase',
      'REST APIs',
      'Tailwind CSS',
    ],
    featured: false,
    status: 'live',
    year: '2026',
    lastCommitDate: '2026-09-20T10:44:19Z',
    lastCommitLabel: 'Sep 20, 2026',
    role: 'Lead Full-Stack Developer',
    liveUrl: 'https://mockrithm.me/',
    githubUrl: 'https://github.com/ahmed-husssain/Mockrithm',
    image: '/projects/mockrithm/slide-1.webp',
    gallery: [
      '/projects/mockrithm/slide-1.webp',
      '/projects/mockrithm/slide-2.webp',
    ],
    gallerySlides: [
      {
        image: '/projects/mockrithm/slide-1.webp',
        title: 'Editorial Discovery Stage & Aptech Recognition',
        tag: 'PLATFORM HERO',
        description:
          'Conversational landing page with starry celestial canvas introducing voice-driven mock interviews.',
      },
      {
        image: '/projects/mockrithm/slide-2.webp',
        title: 'Calibration Dashboard & Competency Scoring',
        tag: 'ANALYTICS ENGINE',
        description:
          'Real-time candidate calibration hub with voice pacing breakdown, filler-word elimination metrics, and code evaluation progression.',
      },
    ],
    architecture: [
      'Real-time voice and conversational interview simulator with speech-to-text',
      'In-browser code editor with syntax highlighting for technical problem solving',
      'Role-based competency scoring and structured evaluation summaries',
    ],
    outcome:
      'Awarded Runner-Up at Aptech Vision 2025 out of multiple competing software projects.',
  },
  {
    slug: 'hotelms',
    title: 'Stayza — Hotel Management System',
    category: 'Hospitality / Full-Stack',
    shortDescription:
      'Hotel booking and operations platform across 4 properties (18 suites) with 5-minute checkout holds, 30% Safepay deposits, and live room tracking.',
    description:
      'A full-stack hotel booking, guest stay portal, and property operations platform built with the MERN stack. Manages 18 suites across Sindh Coast, Hunza, Lahore, and Murree with 5-minute booking holds, 30% Safepay advance payments, PDF invoices, Socket.IO live updates, and separate portals for Guests, Reception, Housekeeping, and Admin.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.IO',
      'Safepay',
      'PDFKit',
      'Tailwind CSS',
    ],
    featured: false,
    status: 'live',
    year: '2026',
    lastCommitDate: '2026-12-03T12:59:55Z',
    lastCommitLabel: 'Dec 3, 2026',
    role: 'Full-Stack Developer',
    liveUrl: 'https://stayza.web.app',
    githubUrl: 'https://github.com/ahmed-husssain/HotelMS',
    image: '/projects/hotelms/slide-1.webp',
    gallery: [
      '/projects/hotelms/slide-1.webp',
      '/projects/hotelms/slide-2.webp',
      '/projects/hotelms/slide-3.webp',
      '/projects/hotelms/slide-4.webp',
      '/projects/hotelms/slide-5.webp',
    ],
    gallerySlides: [
      {
        image: '/projects/hotelms/slide-1.webp',
        title: 'Landing Page & Suite Discovery',
        tag: 'GUEST BOOKING',
        description:
          'Main landing page for browsing suites across 4 locations (Sindh Coast, Hunza, Lahore, and Murree) and starting a reservation.',
      },
      {
        image: '/projects/hotelms/slide-2.webp',
        title: 'Suite Details & 30% Safepay Deposit',
        tag: 'PRICING & CHECKOUT',
        description:
          'Suite specification drawer (SC-204 The Courtyard Villa) showing photo gallery, nightly rate, and the 30% Safepay online advance deposit.',
      },
      {
        image: '/projects/hotelms/slide-3.webp',
        title: 'Front Desk Check-In Queue & Room Summary',
        tag: 'RECEPTION (/reception)',
        description:
          'Reception dashboard tracking daily arrivals, Safepay 30% verified deposits, balance due at desk, 1-click PDF receipt emails, and room status.',
      },
      {
        image: '/projects/hotelms/slide-4.webp',
        title: 'Housekeeping Floor Plan & 4-Step Checklist',
        tag: 'HOUSEKEEPING (/housekeeping)',
        description:
          'Housekeeping portal filtering all 18 rooms across 4 cities with a 4-step cleaning checklist, maintenance tickets, and linen inventory.',
      },
      {
        image: '/projects/hotelms/slide-5.webp',
        title: 'General Manager Suites & Tariffs Console',
        tag: 'ADMIN (/admin)',
        description:
          'Admin dashboard for managing all 18 suites, nightly rates, revenue analytics, staff accounts, guest profiles, and system activity logs.',
      },
    ],
    architecture: [
      '5-minute temporary room holds in MongoDB (AWAITING_PAYMENT) to prevent double-booking during checkout',
      'Server-side pricing and 30% Safepay advance deposit verification with webhook support',
      'Socket.IO real-time sync between Guest Portal, Reception Room Rack, and Housekeeping',
      'In-memory PDF receipt and checkout invoice generation via PDFKit and Nodemailer',
    ],
    outcome:
      'Deployed live on Firebase Hosting and Vercel with working bookings, Safepay sandbox payments, PDF receipts, and 4 role-based dashboards.',
  },
  {
    slug: 'e-books',
    title: 'E-Books Platform',
    category: 'Digital Library / Full-Stack',
    shortDescription:
      'Responsive digital library web application featuring user registration and secure session management.',
    description:
      'Digital library web application featuring normalized relational schemas, session-based authentication, and mobile reader layouts.',
    technologies: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'REST APIs'],
    featured: false,
    status: 'live',
    year: '2026',
    lastCommitDate: '2026-10-26T08:22:08Z',
    lastCommitLabel: 'Oct 26, 2026',
    role: 'Backend & Web Developer',
    liveUrl: 'https://eboooks.infinityfree.io',
    githubUrl: 'https://github.com/ahmed-husssain/E-books',
    image: '/projects/e-books/slide-1.webp',
    gallery: [
      '/projects/e-books/slide-1.webp',
      '/projects/e-books/slide-2.webp',
      '/projects/e-books/slide-3.webp',
      '/projects/e-books/slide-4.webp',
      '/projects/e-books/slide-5.webp',
    ],
    gallerySlides: [
      {
        image: '/projects/e-books/slide-1.webp',
        title: 'Hero & Reading Community Portal',
        tag: 'DISCOVERY PORTAL',
        description:
          'Reader acquisition landing page featuring clean typography, direct book discovery pathways, and reading competition gateway.',
      },
      {
        image: '/projects/e-books/slide-2.webp',
        title: 'Faceted Catalog Search & Filtering',
        tag: 'INDEXED QUERY ENGINE',
        description:
          'Multi-category faceted navigation across genres (History, Fiction, Islamic, Education) with real-time format toggles (PDF, CD, Hardcopy) and price filters.',
      },
      {
        image: '/projects/e-books/slide-3.webp',
        title: 'Book Specification & Inventory Allocation',
        tag: 'COMMERCE PIPELINE',
        description:
          'Granular book specification sheet featuring multi-format selection (Hardcover $55.00), real-time stock allocation (77 available), and cart checkout pipeline.',
      },
      {
        image: '/projects/e-books/slide-4.webp',
        title: 'Platform Story & Community Milestones',
        tag: 'COMMUNITY & IMPACT',
        description:
          'About section detailing platform mission, community growth metrics (Founded 2020, 62 active readers, 46 titles), and digital library vision.',
      },
      {
        image: '/projects/e-books/slide-5.webp',
        title: 'Relational MySQL Schema & 9-Table Architecture',
        tag: 'DATABASE SCHEMA',
        description:
          'Normalized relational schema hosted on InfinityFree MySQL (InnoDB) managing users, books, orders, submissions, categories, and competition winners with zero redundancy.',
      },
    ],
    architecture: [
      'Modular PHP backend with secure session handling and user authentication',
      'Normalized MySQL relational database schema managing user collections and book data',
      'Clean, responsive Tailwind CSS reader interface for desktop and mobile screens',
    ],
    outcome:
      'Reliable catalog browsing operating with minimal server memory overhead.',
  },
]
