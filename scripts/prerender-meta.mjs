import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import { PROJECTS } from '../src/data/projects.ts'
import { SITE_BASE_URL, STATIC_PAGE_META } from '../src/data/pageMeta.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const templatePath = path.join(distDir, 'index.html')
const writingDir = path.join(rootDir, 'src', 'content', 'writing')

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

function writeRouteHtml(templateHtml, routePath, meta) {
  const relPath = routePath.replace(/^\/+/, '')
  const outDir = path.join(distDir, relPath)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), injectRouteMeta(templateHtml, meta), 'utf-8')
}

function getPublishedArticlesMeta() {
  if (!fs.existsSync(writingDir)) return []
  const entries = fs.readdirSync(writingDir).filter((file) => file.endsWith('.mdx'))
  const articles = []

  for (const file of entries) {
    const content = fs.readFileSync(path.join(writingDir, file), 'utf-8')
    const match = content.match(/export\s+const\s+metadata\s*=\s*(\{[\s\S]*?\n\})/)
    if (!match) continue
    const meta = vm.runInNewContext(`(${match[1]})`, Object.create(null))
    if (meta && meta.published === true && meta.slug && meta.title && meta.description) {
      articles.push(meta)
    }
  }

  return articles
}

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing build template at ${templatePath}`)
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8')
let count = 0

for (const page of Object.values(STATIC_PAGE_META)) {
  writeRouteHtml(templateHtml, page.path, page)
  count++
}

for (const project of PROJECTS) {
  const title =
    project.slug === 'hookpulse'
      ? 'HookPulse — Local Webhook Debugger & Replay CLI | Ahmed Hussain'
      : `${project.title} — Case Study | Ahmed Hussain`

  const description =
    project.slug === 'hookpulse'
      ? 'HookPulse is a local-first Node.js CLI and browser dashboard to capture webhooks, inspect payloads, verify signatures, and replay requests.'
      : project.shortDescription || project.description

  writeRouteHtml(templateHtml, `/work/${project.slug}`, {
    title,
    description,
    canonicalUrl: `${SITE_BASE_URL}/work/${project.slug}`,
  })
  count++
}

for (const article of getPublishedArticlesMeta()) {
  writeRouteHtml(templateHtml, `/writing/${article.slug}`, {
    title: `${article.title} — Ahmed Hussain`,
    description: article.description,
    canonicalUrl: `${SITE_BASE_URL}/writing/${article.slug}`,
  })
  count++
}

console.log(`[prerender-meta] Generated static route HTML for ${count} routes.`)
