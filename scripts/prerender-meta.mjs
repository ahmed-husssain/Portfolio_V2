import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PROJECTS } from '../src/data/projects.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const templatePath = path.join(distDir, 'index.html')

const BASE_URL = 'https://ahmeddev.web.app'

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function injectRouteMeta(html, { title, description, canonicalUrl }) {
  const safeTitle = escapeHtml(title)
  const safeTitleAttr = escapeAttr(title)
  const safeDescAttr = escapeAttr(description)
  const safeUrlAttr = escapeAttr(canonicalUrl)

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i, `<meta name="title" content="${safeTitleAttr}" />`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDescAttr}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${safeUrlAttr}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeUrlAttr}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitleAttr}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDescAttr}" />`)
    .replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${safeUrlAttr}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitleAttr}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDescAttr}" />`)
}

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing build template at ${templatePath}`)
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8')

for (const project of PROJECTS) {
  const title =
    project.slug === 'hookpulse'
      ? 'HookPulse — Local Webhook Debugger & Replay CLI | Ahmed Hussain'
      : `${project.title} — Case Study | Ahmed Hussain`

  const description =
    project.slug === 'hookpulse'
      ? 'HookPulse is a local-first Node.js CLI and browser dashboard to capture webhooks, inspect payloads, verify signatures, and replay requests.'
      : project.shortDescription || project.description

  const canonicalUrl = `${BASE_URL}/work/${project.slug}`
  const routeHtml = injectRouteMeta(templateHtml, { title, description, canonicalUrl })

  const outDir = path.join(distDir, 'work', project.slug)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), routeHtml, 'utf-8')
}

console.log(`[prerender-meta] Generated static route HTML for ${PROJECTS.length} case studies.`)
