import {
  ExternalLink,
  FileText,
  Calendar,
  Github,
  Mail,
} from 'pixelarticons/react'
import Container from '../components/ui/Container'
import Reveal from '../components/motion/Reveal'
import PageHeader from '../components/ui/PageHeader'
import ContinuityBridge from '../components/ui/ContinuityBridge'
import CopyButton from '../components/ui/CopyButton'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { CONTACT_CONFIG } from '../data/contact'
import { STATIC_PAGE_META } from '../data/pageMeta'

export default function About() {
  const aboutMeta = STATIC_PAGE_META.about
  useDocumentTitle(aboutMeta.title, {
    description: aboutMeta.description,
    canonicalUrl: aboutMeta.canonicalUrl,
    ogTitle: aboutMeta.title,
    ogDescription: aboutMeta.description,
  })

  const timelineItems = [
    {
      period: 'MAY 2026 – AUG 2026',
      role: 'Software Developer (Contract, Remote)',
      entity: 'Shifa Home Health Care',
      badge: 'COMPLETED CONTRACT · REMOTE',
      points: [
        'Built clinical operations workflows, dynamic fee billing, and 14-day care plan renewal alerts.',
        'Engineered automated WhatsApp invoice PDF generation & verified API dispatch pipeline.',
        'Implemented PostgreSQL row-level security and row locking to protect patient data and prevent duplicate invoices.',
      ],
      tag: 'C# · Flutter · Supabase · PostgreSQL · Riverpod',
    },
    {
      period: 'JAN 2025',
      role: 'Runner-Up – Aptech Vision 2025',
      entity: 'Aptech Vision Software Competition',
      badge: 'COMPETITIVE AWARD · SINDH',
      points: [
        'Awarded Runner-Up out of competing regional software engineering teams across Sindh.',
        'Engineered Mockrithm: AI technical interview platform with speech evaluation and in-browser code editor.',
      ],
      tag: 'AI Simulator · Aptech Vision Award · Next.js · TypeScript',
    },
    {
      period: 'PRESENT · IN PROGRESS',
      role: 'BS Software Engineering',
      entity: 'Virtual University of Pakistan',
      badge: 'CURRENT STUDIES',
      points: [
        'Currently pursuing a bachelor’s degree in Software Engineering.',
      ],
      tag: 'Software Engineering · Undergraduate',
    },
    {
      period: 'IN PROGRESS · EXPECTED 2027',
      role: 'Aptech Certified Computer Professional (ACCP)',
      entity: 'Aptech Computer Education Karachi',
      badge: 'CURRENT STUDIES',
      points: [
        'Rigorous diploma training in C#, object-oriented programming, and ASP.NET Core MVC/API.',
        'Extensive practice in relational database design (3NF), SQL Server indexing, and ACID transactions.',
      ],
      tag: 'C# · ASP.NET Core · SQL Server · RDBMS Modeling',
    },
    {
      period: 'PRESENT',
      role: 'Available for Engineering Roles',
      entity: 'Full-Stack & Backend Positions',
      badge: 'STATUS: AVAILABLE',
      points: [
        'Open for full-time backend and full-stack software engineering positions.',
        'Available for remote roles and scoped freelance projects.',
      ],
      tag: 'Remote · Full-Time / Contract',
    },
  ]

  return (
    <div className="pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-20">
      <Container>
        {/* ─── 1. Header (Profile & Vitals) ─── */}
        <PageHeader
          className="mb-8 sm:mb-10 pb-6 border-b border-border"
          titleSize="display"
          eyebrow={
            <>
              <span className="text-foreground font-semibold shrink-0">ABOUT</span>
              <span className="text-border-strong shrink-0" aria-hidden="true">·</span>
              <span className="shrink-0">SOFTWARE DEVELOPER</span>
              <span className="text-border-strong shrink-0" aria-hidden="true">·</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold shrink-0">
                KARACHI, PK (UTC+5)
              </span>
            </>
          }
          title="Ahmed Hussain"
          description="Backend and software developer building dependable APIs, relational databases, and full-stack web applications. Delivered a healthcare operations and billing application for Shifa Home Health Care during a completed four-month paid contract."
        />

        {/* ─── 2. Current Status & Vitals (Open & Immediate) ─── */}
        <Reveal>
          <section className="mb-14 sm:mb-20">
            <div className="border border-border bg-surface rounded-sm overflow-hidden pixel-corners shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-surface-subtle/50 px-4 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-foreground font-semibold">DEVELOPER SUMMARY</span>
                  <span className="text-border-strong">·</span>
                  <span>CURRENT SETUP</span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-2xs">
                  ● ACTIVE DEV
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-4 rounded-xs bg-page/60 space-y-1">
                    <span className="text-[10px] text-muted uppercase tracking-widest block">
                      PROFESSIONAL EXPERIENCE
                    </span>
                    <span className="text-foreground font-semibold text-sm block">
                      Software Developer (Contract)
                    </span>
                    <span className="text-blue-600 dark:text-blue-400 text-xs font-medium block">
                      Shifa Home Health Care (May – Aug 2026)
                    </span>
                  </div>

                  <div className="p-4 rounded-xs bg-page/60 space-y-1">
                    <span className="text-[10px] text-muted uppercase tracking-widest block">
                      LOCATION & TIMEZONE
                    </span>
                    <span className="text-foreground font-semibold text-sm block">
                      Karachi, Pakistan (PK)
                    </span>
                    <span className="text-secondary text-xs block">
                      PKT (UTC+5) · Remote
                    </span>
                  </div>

                  <div className="p-4 rounded-xs bg-page/60 space-y-1">
                    <span className="text-[10px] text-muted uppercase tracking-widest block">
                      CORE SPECIALIZATION
                    </span>
                    <span className="text-foreground font-semibold text-sm block">
                      Backend & Full-Stack Systems
                    </span>
                    <span className="text-secondary text-xs block">
                      C#, ASP.NET Core, SQL Server, PostgreSQL, Flutter
                    </span>
                  </div>

                  <div className="p-4 rounded-xs bg-page/60 space-y-1">
                    <span className="text-[10px] text-muted uppercase tracking-widest block">
                      EMPLOYMENT AVAILABILITY
                    </span>
                    <span className="text-foreground font-semibold text-sm block flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                      Open for Engineering Roles
                    </span>
                    <span className="text-secondary text-xs block">
                      Remote · Full-Time or Contract
                    </span>
                  </div>
                </div>

                {/* 1-Click Verification Links & Copy Email */}
                <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xs bg-foreground text-page font-semibold hover:bg-secondary active:scale-[0.96] transition-all shadow-2xs"
                  >
                    <FileText className="w-4 h-4 pixel-icon" />
                    <span>OFFICIAL RESUME (PDF)</span>
                    <span className="text-[10px]">↓</span>
                  </a>

                  <CopyButton
                    text={CONTACT_CONFIG.email}
                    label="COPY EMAIL"
                    copiedLabel="EMAIL COPIED ✓"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs border border-border bg-page text-foreground font-semibold hover:border-border-strong active:scale-[0.96] transition-all cursor-pointer"
                  />

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs border border-border bg-page text-secondary hover:text-foreground font-semibold hover:border-border-strong active:scale-[0.96] transition-all"
                  >
                    <span>DIRECT CHANNELS</span>
                    <span className="text-blue-500 font-mono">↓</span>
                  </a>

                  <a
                    href="https://github.com/ahmed-husssain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs border border-border bg-page text-secondary hover:text-foreground font-semibold hover:border-border-strong active:scale-[0.96] transition-all"
                  >
                    <Github className="w-3.5 h-3.5 pixel-icon" />
                    <span>GITHUB @ahmed-husssain</span>
                    <ExternalLink className="w-3 h-3 text-muted" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="mb-14 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">
              Open Source Contributions
            </h2>
            <p className="text-secondary text-sm sm:text-base mb-6">
              Selected upstream fixes and regression tests merged into public repositories.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { name: 'Recordly', description: 'Audio/video sync, decoding and caption fixes', url: 'https://github.com/webadderallorg/Recordly/pulls?q=is%3Apr+author%3Aahmed-husssain+is%3Amerged' },
                { name: 'create-clubedge-app', description: 'CLI diagnostics and safer scaffolding rollback', url: 'https://github.com/Clubedge/create-clubedge-app/pulls?q=is%3Apr+author%3Aahmed-husssain+is%3Amerged' },
                { name: 'rea', description: 'CLI JSON input and code analysis fixes', url: 'https://github.com/morluto/rea/pulls?q=is%3Apr+author%3Aahmed-husssain+is%3Amerged' },
                { name: 'ai-job-search', description: 'Hidden-content detection, scraper and CLI fixes', url: 'https://github.com/ai-job-search-dev/ai-job-search/pulls?q=is%3Apr+author%3Aahmed-husssain+is%3Amerged' },
              ].map((contribution) => (
                <a key={contribution.name} href={contribution.url} target="_blank" rel="noopener noreferrer" className="border border-border bg-surface rounded-sm p-4 hover:border-border-strong">
                  <div className="flex items-center justify-between gap-2 font-mono text-sm font-semibold text-foreground">
                    {contribution.name}<ExternalLink className="w-4 h-4 pixel-icon text-muted" aria-hidden="true" />
                  </div>
                  <p className="text-secondary text-xs sm:text-sm mt-2">{contribution.description}</p>
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ─── 3. Verifiable Career & Credential Timeline ─── */}
        <Reveal>
          <section className="mb-16 sm:mb-24">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
                <Calendar className="w-3.5 h-3.5 pixel-icon text-blue-500" />
                <span className="text-foreground font-semibold">CAREER TRAJECTORY</span>
                <span>·</span>
                <span>VERIFIABLE MILESTONES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Experience & Credentials
              </h2>
            </div>

            {/* Vertical Timeline Stream */}
            <div className="relative pl-6 sm:pl-8 border-l border-border/80 space-y-8 sm:space-y-10">
              {timelineItems.map((item, idx) => (
                <div key={item.period} className="relative group">
                  {/* Glowing Timeline Node */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-page ${
                      idx === 0
                        ? 'bg-blue-500 ring-4 ring-blue-500/20'
                        : idx === 1
                        ? 'bg-amber-500'
                        : 'bg-border-strong'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Card Container */}
                  <div className="border border-border bg-surface rounded-sm p-5 sm:p-6 hover:border-border-strong transition-all pixel-corners">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3 mb-3 text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">
                          {item.period}
                        </span>
                        <span className="text-border-strong">·</span>
                        <span className="text-muted text-[10px] uppercase font-semibold">
                          {item.badge}
                        </span>
                      </div>
                      <span className="text-[10px] text-muted">{item.tag}</span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground tracking-tight mb-0.5">
                      {item.role}
                    </h3>
                    <p className="text-xs font-mono text-secondary mb-3">
                      {item.entity}
                    </p>

                    <ul className="space-y-1.5 text-xs font-mono text-secondary">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="text-blue-500 shrink-0 select-none">›</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ─── 4. Connect & Direct Channels (2x2 Bento Grid) ─── */}
        <Reveal>
          <section id="contact" className="mb-16 sm:mb-24 pt-8 border-t border-border scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-muted uppercase tracking-wider mb-1">
                  <span className="text-blue-500 font-bold">// 04</span>
                  <span className="text-border-strong">·</span>
                  <span className="text-foreground font-semibold">CONNECT & DIRECT CHANNELS</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                  Get in Touch
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted">
                <span>📍 {CONTACT_CONFIG.location.city}, {CONTACT_CONFIG.location.country} (PKT / UTC+5)</span>
                <span className="text-border-strong hidden sm:inline">·</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded-2xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" aria-hidden="true" />
                  Active Inbox &lt; 24H
                </span>
              </div>
            </div>

            {/* 2x2 Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              {/* Bento Card 1: Direct Email */}
              <div className="p-5 border border-border bg-surface rounded-xs pixel-corners flex flex-col justify-between h-44 hover:border-border-strong transition-all">
                <div>
                  <div className="flex items-center justify-between text-[10px] text-muted uppercase tracking-wider mb-2 font-semibold">
                    <span className="text-foreground">PRIMARY DIRECT CHANNEL</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 pixel-icon" aria-hidden="true" />
                      FASTEST
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground tracking-tight">Direct Email</h3>
                  <p className="text-[11px] text-secondary mt-1 truncate" title={CONTACT_CONFIG.email}>
                    {CONTACT_CONFIG.email}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="flex-1 py-2 text-center bg-foreground text-page font-bold text-xs rounded-xs hover:bg-secondary transition-colors"
                  >
                    SEND MAIL ↗
                  </a>
                  <CopyButton
                    text={CONTACT_CONFIG.email}
                    label="COPY"
                    copiedLabel="COPIED ✓"
                    className="px-4 py-2 border border-border bg-page text-foreground hover:border-border-strong text-xs font-semibold rounded-xs active:scale-95 transition-all cursor-pointer"
                  />
                </div>
              </div>

              {/* Bento Card 2: LinkedIn */}
              <a
                href={CONTACT_CONFIG.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 border border-border bg-surface rounded-xs pixel-corners flex flex-col justify-between h-44 group hover:border-border-strong transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-muted uppercase tracking-wider mb-2 font-semibold">
                    <span className="text-foreground">RECRUITMENT & NETWORK</span>
                    <span className="text-foreground font-mono font-bold text-xs">in</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-blue-500 transition-colors tracking-tight">
                    LinkedIn Profile
                  </h3>
                  <p className="text-[11px] text-secondary mt-1">
                    {CONTACT_CONFIG.linkedin.handle} · Open for full-time backend roles
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border text-xs font-semibold text-foreground">
                  <span>View Experience & Message</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-500 pixel-icon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </a>

              {/* Bento Card 3: GitHub */}
              <a
                href={CONTACT_CONFIG.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 border border-border bg-surface rounded-xs pixel-corners flex flex-col justify-between h-44 group hover:border-border-strong transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-muted uppercase tracking-wider mb-2 font-semibold">
                    <span className="text-foreground">CODE & REPOSITORIES</span>
                    <Github className="w-3.5 h-3.5 text-foreground pixel-icon" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-blue-500 transition-colors tracking-tight">
                    GitHub Repositories
                  </h3>
                  <p className="text-[11px] text-secondary mt-1">
                    {CONTACT_CONFIG.github.handle} · Production code, commits & projects
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border text-xs font-semibold text-foreground">
                  <span>Inspect Source Repositories</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-500 pixel-icon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </a>

              {/* Bento Card 4: Official Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 border border-blue-500/20 bg-blue-500/5 rounded-xs pixel-corners flex flex-col justify-between h-44 group hover:border-blue-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
                    <span>VERIFIED CREDENTIALS</span>
                    <span className="font-mono text-[9px] px-1 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-2xs">PDF</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-blue-500 transition-colors tracking-tight">
                    Official Resume (CV)
                  </h3>
                  <p className="text-[11px] text-secondary mt-1">
                    C#, ASP.NET Core, SQL Server, PostgreSQL, Flutter
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-blue-500/20 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <span>Download Official PDF</span>
                  <span className="text-xs transition-transform group-hover:translate-y-0.5" aria-hidden="true">↓</span>
                </div>
              </a>
            </div>
          </section>
        </Reveal>

        {/* ─── 5. Forward Continuity Bridge to Work ─── */}
        <ContinuityBridge
          kicker="PROJECT CATALOG"
          title="Explore Production Systems & Case Studies"
          description="Inspect live systems, SignalR concurrency diagrams, and clinical workflows built by Ahmed."
          to="/work"
          actionLabel="EXPLORE PRODUCTION CODE"
          className="mt-10 sm:mt-14"
        />
      </Container>
    </div>
  )
}
