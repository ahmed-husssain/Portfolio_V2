import {
  ArrowLeft,
  ExternalLink,
  Check,
  Layout,
  Terminal,
  WarningDiamond,
  Cpu,
  Shield,
  Image,
  Github,
} from 'pixelarticons/react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Container from '../components/ui/Container'
import { PROJECTS } from '../data/projects'
import { CASE_STUDIES } from '../data/caseStudies'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import ArchitectureVisualizer from '../components/ArchitectureVisualizer'
import BackLink from '../components/ui/BackLink'
import CopyButton from '../components/ui/CopyButton'
import ImageLightboxModal from '../components/ui/ImageLightboxModal'
import { useGitHubCommit } from '../hooks/useGitHubCommit'
import ProjectCarousel from '../components/ProjectCarousel'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [isImageLightboxOpen, setIsImageLightboxOpen] = useState(false)
  const project = PROJECTS.find((p) => p.slug === slug)
  const caseStudy = slug ? CASE_STUDIES[slug] : undefined

  const { commitLabel } = useGitHubCommit(
    project?.githubUrl,
    project?.lastCommitLabel,
    project?.lastCommitDate
  )

  const pageTitle = project
    ? project.slug === 'hookpulse'
      ? 'HookPulse — Local Webhook Debugger & Replay CLI'
      : `${project.title} — Case Study`
    : 'Project Not Found // 404'

  const pageDescription = project
    ? project.slug === 'hookpulse'
      ? 'HookPulse is a local-first Node.js CLI and browser dashboard to capture webhooks, inspect payloads, verify signatures, and replay requests.'
      : project.shortDescription || project.description
    : undefined

  const canonicalUrl = project ? `https://ahmeddev.web.app/work/${project.slug}` : undefined

  useDocumentTitle(pageTitle, {
    description: pageDescription,
    canonicalUrl,
    ogTitle: project ? `${pageTitle} | Ahmed Hussain` : undefined,
    ogDescription: pageDescription,
  })

  if (!project) {
    return (
      <div className="py-24 sm:py-36 min-h-[60vh] flex items-center">
        <Container>
          <div className="border border-border bg-surface rounded-sm p-8 sm:p-14 max-w-2xl pixel-corners">
            <div className="flex items-center gap-2 text-xs font-mono text-muted uppercase tracking-wider mb-4">
              <span className="pixel-beacon bg-red-500" aria-hidden="true" />
              <span>ERROR 404 // CASE STUDY NOT FOUND</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-4">
              Project Record Not Found
            </h1>

            <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
              No project matching the slug <code className="text-foreground bg-page px-2 py-0.5 rounded text-xs font-mono border border-border">"{slug}"</code> exists in the central portfolio registry.
            </p>

            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold px-5 py-2.5 bg-foreground text-page hover:bg-secondary transition-colors rounded-sm"
            >
              <ArrowLeft className="w-4 h-4 pixel-icon" aria-hidden="true" />
              <span>RETURN TO WORK CATALOG</span>
            </Link>
          </div>
        </Container>
      </div>
    )
  }

  // Data-driven next project navigation derived from collection order
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  const problem = caseStudy?.problem || project.problem
  const solution = caseStudy?.solution || project.solution
  const highlights = caseStudy?.highlights || project.highlights
  const architecture = caseStudy?.architecture || project.architecture
  const challenges = caseStudy?.challenges || project.challenges
  const outcome = caseStudy?.outcome || project.outcome
  const overview = caseStudy?.overview

  const carouselSlides =
    project.gallerySlides ||
    (project.gallery
      ? project.gallery.map((img, i) => ({
          image: img,
          title: `System Specification Slide 0${i + 1}`,
          description: `Architectural and interface workflow preview for ${project.title}.`,
          tag: 'SPECIFICATION PREVIEW',
        }))
      : [])

  return (
    <article className="pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-20">
      <Container>
        {/* Navigation Breadcrumb */}
        <BackLink to="/work" label="BACK TO ALL PROJECTS" />

        {/* ─── 1. Project Header ─── */}
        <header className="border-b border-border pb-10 sm:pb-14 mb-12 sm:mb-16">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-muted uppercase tracking-wider mb-4">
            <div className="flex items-center gap-2">
              <span className="text-foreground font-semibold">PROJECT CASE STUDY</span>
              <span>·</span>
              <span>{project.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="pixel-beacon" aria-hidden="true" />
              <span>{project.status || 'PRODUCTION'}</span>
              {commitLabel ? (
                <>
                  <span>·</span>
                  <span className="text-foreground font-semibold">COMMIT: {commitLabel}</span>
                </>
              ) : project.packageUrl ? (
                <>
                  <span>·</span>
                  <span className="text-foreground font-semibold">NPM: PUBLISHED</span>
                </>
              ) : null}
              {project.year && (
                <>
                  <span>·</span>
                  <span>{project.year}</span>
                </>
              )}
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground tracking-tight leading-tight mb-6">
            {project.title}
          </h1>

          <p className="text-secondary text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mb-8">
            {project.description}
          </p>

          {/* Quick Spec Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 bg-surface border border-border rounded-sm text-xs font-mono mb-6 pixel-corners">
            <div>
              <span className="text-muted block text-[10px] uppercase tracking-wider mb-1">ROLE</span>
              <span className="text-foreground font-medium">{project.role || 'Full-Stack Developer'}</span>
            </div>
            <div>
              <span className="text-muted block text-[10px] uppercase tracking-wider mb-1">YEAR</span>
              <span className="text-foreground font-medium">{project.year || '2025'}</span>
            </div>
            <div>
              <span className="text-muted block text-[10px] uppercase tracking-wider mb-1">CATEGORY</span>
              <span className="text-foreground font-medium">{project.category}</span>
            </div>
            <div>
              <span className="text-muted block text-[10px] uppercase tracking-wider mb-1">STATUS</span>
              <span className="text-foreground font-medium uppercase">{project.status || 'PRODUCTION'}</span>
            </div>
          </div>

          {/* Quick Action Links */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.packageUrl && (
                <a href={project.packageUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-page text-xs sm:text-sm font-mono font-semibold rounded-sm hover:bg-secondary transition-colors">
                  <span>VIEW ON NPM</span><ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                </a>
              )}
              {project.articleUrl && (
                <a href={project.articleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-surface text-foreground text-xs sm:text-sm font-mono font-semibold rounded-sm hover:border-border-strong transition-colors">
                  <span>READ DEV ARTICLE</span><ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-page text-xs sm:text-sm font-mono font-semibold rounded-sm hover:bg-secondary transition-colors"
                >
                  <span>VISIT PRODUCTION SYSTEM</span>
                  <ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-surface text-foreground text-xs sm:text-sm font-mono font-semibold rounded-sm hover:border-border-strong transition-colors"
                >
                  <Github className="w-4 h-4 pixel-icon" />
                  <span>INSPECT REPOSITORY</span>
                </a>
              )}
            </div>

            {project.installCommand && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 w-full sm:w-fit max-w-full px-3 py-2.5 sm:py-2 bg-surface border border-border rounded-sm font-mono text-[11px] sm:text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-muted select-none shrink-0" aria-hidden="true">$</span>
                  <code className="text-foreground break-all sm:break-normal sm:whitespace-nowrap select-all">
                    {project.installCommand}
                  </code>
                </div>
                <CopyButton
                  text={project.installCommand}
                  label="COPY"
                  copiedLabel="COPIED"
                  title={`Copy ${project.installCommand}`}
                  className="self-end sm:self-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 border border-border bg-page text-foreground text-xs font-mono rounded-xs hover:border-border-strong active:scale-[0.96] transition-[transform,border-color,background-color] duration-100 ease-out cursor-pointer select-none"
                />
              </div>
            )}
          </div>
        </header>

        {/* Project Visual Display Banner (if image exists) */}
        {project.image && (
          <figure className="mb-14 sm:mb-20">
            <div
              className={`relative rounded-sm overflow-hidden border border-border bg-surface ${
                project.imageCaption
                  ? ''
                  : 'aspect-[16/9] sm:aspect-[21/9] max-h-[500px]'
              }`}
            >
              {project.imageCaption ? (
                <button
                  type="button"
                  onClick={() => setIsImageLightboxOpen(true)}
                  className="w-full block text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                  aria-label={`Expand ${project.title} screenshot`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} Interface & Architecture Preview`}
                    className="w-full h-auto block"
                    loading="eager"
                  />
                </button>
              ) : (
                <>
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} Interface & Architecture Preview`}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-page/90 backdrop-blur-sm border border-border text-[10px] font-mono text-muted tracking-wider uppercase rounded-sm">
                    PRODUCTION INTERFACE PREVIEW
                  </div>
                </>
              )}
            </div>
            {project.imageCaption && (
              <figcaption className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-muted leading-relaxed">
                <span>{project.imageCaption}</span>
                <button
                  type="button"
                  onClick={() => setIsImageLightboxOpen(true)}
                  className="self-start sm:self-auto shrink-0 text-[11px] font-mono font-semibold text-foreground hover:underline cursor-pointer"
                >
                  EXPAND SCREENSHOT ↗
                </button>
              </figcaption>
            )}
          </figure>
        )}

        {/* ─── Case Study Narrative Flow ─── */}
        <div className="max-w-3xl mx-auto space-y-12 sm:space-y-16">
          {/* ─── 2. Project Overview ─── */}
          {overview && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">OVERVIEW</span>
                <span className="uppercase tracking-wider">PROJECT INTENT & CONTEXT</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Project Overview
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                {overview}
              </p>
            </section>
          )}

          {/* ─── 3. Problem ─── */}
          {problem && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">01</span>
                <span className="uppercase tracking-wider">THE PROBLEM & CONTEXT</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                The Problem
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                {problem}
              </p>
            </section>
          )}

          {/* ─── 4. What I Built / Solution ─── */}
          {solution && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">02</span>
                <span className="uppercase tracking-wider">WHAT I BUILT</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Engineering Solution
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                {solution}
              </p>
            </section>
          )}

          {/* ─── 5. Key Highlights ─── */}
          {highlights && highlights.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">03</span>
                <span className="uppercase tracking-wider">KEY DELIVERABLES & FEATURES</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Key Highlights
              </h2>
              <ul className="space-y-3 pt-2">
                {highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-secondary">
                    <Check className="w-4 h-4 text-foreground shrink-0 mt-1 pixel-icon" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ─── 6. Technical Architecture / Approach ─── */}
          {architecture && architecture.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">04</span>
                <span className="uppercase tracking-wider">DATA FLOW & DESIGN CHOICES</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Technical Implementation & Approach
              </h2>

              {/* Interactive Architecture Visualizer for Gallrex & Shifa */}
              {(project.slug === 'online-art-gallery' || project.slug === 'shifamanagement') && (
                <div className="pt-2 mb-6">
                  <div className="mb-3 flex items-center justify-between text-xs font-mono">
                    <span className="text-foreground font-semibold flex items-center gap-2">
                      <span className="pixel-beacon" />
                      {project.slug === 'shifamanagement'
                        ? 'INTERACTIVE CLINICAL BILLING FLOW'
                        : 'INTERACTIVE BIDDING DATA FLOW'}
                    </span>
                    <span className="text-muted text-[11px] hidden sm:inline">
                      {project.slug === 'shifamanagement'
                        ? 'DOCUMENTED SUPABASE & POSTGRESQL FLOW'
                        : 'DOCUMENTED .NET & SQL SERVER DATA FLOW'}
                    </span>
                  </div>
                  <ArchitectureVisualizer projectSlug={project.slug} />
                </div>
              )}

              <ul className="space-y-3 pt-2">
                {architecture.map((arch, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-secondary">
                    <Cpu className="w-4 h-4 text-foreground shrink-0 mt-1 pixel-icon" aria-hidden="true" />
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>

              {project.workflowDiagram && (
                <figure className="pt-2">
                  <div className="rounded-sm overflow-hidden border border-border bg-surface">
                    <img
                      src={project.workflowDiagram}
                      alt={project.workflowDiagramAlt ?? `${project.title} capture-to-replay workflow diagram`}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </div>
                  {project.workflowDiagramCaption && (
                    <figcaption className="mt-2.5 text-xs font-mono text-muted leading-relaxed">
                      {project.workflowDiagramCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          )}

          {/* ─── 7. Challenges ─── */}
          {challenges && challenges.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">05</span>
                <span className="uppercase tracking-wider">TECHNICAL HURDLES</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Challenges & Mitigations
              </h2>
              <ul className="space-y-3 pt-2">
                {challenges.map((challenge, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-secondary">
                    <WarningDiamond className="w-4 h-4 text-foreground shrink-0 mt-1 pixel-icon" aria-hidden="true" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ─── 8. Outcome / Current Status ─── */}
          {outcome && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <span className="text-foreground font-semibold">06</span>
                <span className="uppercase tracking-wider">RESULTS & CURRENT STATUS</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Outcome & Status
              </h2>
              <div className="p-5 sm:p-6 bg-surface border border-border rounded-sm pixel-corners">
                <p className="text-foreground text-sm sm:text-base leading-relaxed font-medium">
                  {outcome}
                </p>
              </div>
            </section>
          )}

          {/* ─── 9. Visual Architecture & Specification Gallery ─── */}
          {carouselSlides.length > 0 && (
            <section className="space-y-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between pb-2 border-b border-border text-xs font-mono">
                <div className="flex items-center gap-2 text-muted">
                  <Image className="w-4 h-4 pixel-icon" aria-hidden="true" />
                  <span className="text-foreground font-semibold uppercase">SYSTEM WORKFLOWS & INTERFACE PREVIEWS</span>
                </div>
                <span className="text-blue-600 dark:text-blue-400 font-bold hidden sm:inline">
                  {carouselSlides.length} INTERACTIVE SCREENS
                </span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                  System Workflows & Interface Screens
                </h2>
                <p className="text-secondary text-sm leading-relaxed mt-1">
                  Feature walkthroughs, database-backed user flows, and core UI interfaces.
                </p>
              </div>

              <ProjectCarousel slides={carouselSlides} projectTitle={project.title} />
            </section>
          )}

          {/* ─── 10. Technology ─── */}
          {project.technologies && project.technologies.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <Terminal className="w-4 h-4 pixel-icon" aria-hidden="true" />
                <span className="text-foreground font-semibold uppercase">TECHNOLOGY STACK</span>
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                Technologies Employed
              </h2>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono bg-surface-subtle text-secondary rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* ─── 10. Links ─── */}
          {(project.packageUrl || project.articleUrl || project.liveUrl || project.githubUrl) && (
            <section className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2 text-xs font-mono text-muted pb-2 border-b border-border">
                <Shield className="w-4 h-4 pixel-icon" aria-hidden="true" />
                <span className="text-foreground font-semibold uppercase">EXTERNAL VERIFICATION & ACCESS</span>
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                Project Links
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.packageUrl && (
                  <a
                    href={project.packageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-page text-xs sm:text-sm font-mono font-semibold rounded-sm hover:bg-secondary transition-colors"
                  >
                    <span>VIEW ON NPM</span>
                    <ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                  </a>
                )}
                {project.articleUrl && (
                  <a
                    href={project.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-surface text-foreground text-xs sm:text-sm font-mono font-semibold rounded-sm hover:border-border-strong transition-colors"
                  >
                    <span>READ DEV ARTICLE</span>
                    <ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-page text-xs sm:text-sm font-mono font-semibold rounded-sm hover:bg-secondary transition-colors"
                  >
                    <span>VISIT PRODUCTION SYSTEM</span>
                    <ExternalLink className="w-4 h-4 pixel-icon" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-surface text-foreground text-xs sm:text-sm font-mono font-semibold rounded-sm hover:border-border-strong transition-colors"
                  >
                    <Github className="w-4 h-4 pixel-icon" />
                    <span>INSPECT REPOSITORY</span>
                  </a>
                )}
              </div>
            </section>
          )}

          {/* ─── 11. Next Project Navigation ─── */}
          <nav aria-label="Next Case Study" className="pt-10 border-t border-border">
            <div className="border border-border bg-surface rounded-sm p-6 sm:p-8 hover:border-border-strong transition-all pixel-corners">
              <div className="flex items-center gap-2 text-xs font-mono text-muted uppercase tracking-wider pb-3 mb-4 border-b border-border">
                <Layout className="w-4 h-4 pixel-icon" aria-hidden="true" />
                <span className="text-foreground font-semibold">NEXT CASE STUDY</span>
              </div>

              <p className="text-xs font-mono text-muted uppercase mb-1">
                {nextProject.category}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight mb-3">
                {nextProject.title}
              </h3>
              <p className="text-sm text-secondary leading-relaxed mb-6">
                {nextProject.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/work/${nextProject.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-page text-xs sm:text-sm font-mono font-semibold rounded-sm hover:bg-secondary active:scale-[0.98] transition-all"
                >
                  <span>READ NEXT CASE STUDY ({nextProject.title})</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/about#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-page text-foreground text-xs sm:text-sm font-mono font-semibold rounded-sm hover:border-border-strong active:scale-[0.98] transition-all"
                >
                  <span>DISCUSS THIS PROJECT</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </Container>

      {project.image && (
        <ImageLightboxModal
          isOpen={isImageLightboxOpen}
          onClose={() => setIsImageLightboxOpen(false)}
          src={project.image}
          alt={project.imageAlt ?? `${project.title} Interface & Architecture Preview`}
          caption={project.imageCaption}
        />
      )}
    </article>
  )
}
