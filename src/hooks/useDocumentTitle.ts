import { useEffect } from 'react'

export interface DocumentMetaOptions {
  description?: string
  canonicalUrl?: string
  ogTitle?: string
  ogDescription?: string
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector)
  if (el) {
    el.setAttribute('content', content)
  }
}

function setLinkHref(selector: string, href: string) {
  const el = document.querySelector<HTMLLinkElement>(selector)
  if (el) {
    el.setAttribute('href', href)
  }
}

export function useDocumentTitle(title: string, meta?: DocumentMetaOptions) {
  const hasMeta = Boolean(meta)
  const description = meta?.description
  const canonicalUrl = meta?.canonicalUrl
  const ogTitle = meta?.ogTitle
  const ogDescription = meta?.ogDescription

  useEffect(() => {
    const prevTitle = document.title
    const formattedTitle = title.includes('| Ahmed Hussain') ? title : `${title} | Ahmed Hussain`
    document.title = formattedTitle

    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    const ogTitleEl = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    const ogDescEl = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')

    const prevDesc = descEl?.getAttribute('content') || ''
    const prevCanonical = canonicalEl?.getAttribute('href') || ''
    const prevOgUrl = ogUrlEl?.getAttribute('content') || ''
    const prevOgTitle = ogTitleEl?.getAttribute('content') || ''
    const prevOgDesc = ogDescEl?.getAttribute('content') || ''

    if (description) {
      setMetaTag('meta[name="description"]', description)
      setMetaTag('meta[name="twitter:description"]', ogDescription || description)
    }
    if (canonicalUrl) {
      setLinkHref('link[rel="canonical"]', canonicalUrl)
      setMetaTag('meta[property="og:url"]', canonicalUrl)
      setMetaTag('meta[name="twitter:url"]', canonicalUrl)
    }
    if (ogTitle) {
      setMetaTag('meta[property="og:title"]', ogTitle)
      setMetaTag('meta[name="twitter:title"]', ogTitle)
    } else if (hasMeta) {
      setMetaTag('meta[property="og:title"]', formattedTitle)
      setMetaTag('meta[name="twitter:title"]', formattedTitle)
    }
    if (ogDescription || description) {
      setMetaTag('meta[property="og:description"]', ogDescription || description || '')
    }

    return () => {
      document.title = prevTitle
      if (description && prevDesc) {
        setMetaTag('meta[name="description"]', prevDesc)
        setMetaTag('meta[name="twitter:description"]', prevDesc)
      }
      if (canonicalUrl && prevCanonical) {
        setLinkHref('link[rel="canonical"]', prevCanonical)
        setMetaTag('meta[property="og:url"]', prevOgUrl || prevCanonical)
        setMetaTag('meta[name="twitter:url"]', prevOgUrl || prevCanonical)
      }
      if (hasMeta && prevOgTitle) {
        setMetaTag('meta[property="og:title"]', prevOgTitle)
        setMetaTag('meta[name="twitter:title"]', prevOgTitle)
      }
      if ((ogDescription || description) && prevOgDesc) {
        setMetaTag('meta[property="og:description"]', prevOgDesc)
      }
    }
  }, [title, hasMeta, description, canonicalUrl, ogTitle, ogDescription])
}
