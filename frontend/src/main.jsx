import React, { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import './global.css'
import './i18n'
import { routes } from './content'
import { Footer, Header, Homepage } from './Homepage'
import { pages } from './Pages'
import { BackToTop, useSectionReveals } from './ScrollInteractions'

function currentPage() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return Object.keys(routes).find((page) => routes[page] === path) ?? 'notFound'
}

function App() {
  const { t } = useTranslation()
  const [location, setLocation] = useState(() => ({ page: currentPage(), navigated: false }))
  const { page, navigated } = location
  const header = useRef(null)
  const main = useRef(null)
  const footerEnd = useRef(null)
  const Page = page === 'home' ? Homepage : pages[page]

  useSectionReveals(main, page)

  useLayoutEffect(() => {
    if (!window.ResizeObserver) return
    const node = header.current
    const root = document.documentElement

    function updateHeaderHeight() {
      root.style.setProperty('--sticky-header-height', `${node.offsetHeight}px`)
    }

    updateHeaderHeight()
    const observer = new ResizeObserver(updateHeaderHeight)
    observer.observe(node)
    return () => observer.disconnect()
  }, [page])

  useLayoutEffect(() => {
    let pathname = window.location.pathname

    function updateRoute() {
      pathname = window.location.pathname
      setLocation({ page: currentPage(), navigated: true })
    }

    function followLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href]')
      if (!link || link.target || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || !Object.values(routes).includes(url.pathname)) return
      if (url.hash && url.pathname === window.location.pathname) return

      event.preventDefault()
      if (url.href !== window.location.href) window.history.pushState(null, '', url)
      updateRoute()
    }

    function followHistory() {
      if (pathname !== window.location.pathname) updateRoute()
    }

    document.addEventListener('click', followLink)
    window.addEventListener('popstate', followHistory)
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      document.removeEventListener('click', followLink)
      window.removeEventListener('popstate', followHistory)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    const hash = window.location.hash
    let anchor = null
    if (hash) {
      try {
        anchor = document.getElementById(decodeURIComponent(hash.slice(1)))
      } catch {
        // Malformed fragments fall back to the normal page position.
      }
    }
    if (navigated) main.current.focus({ preventScroll: true })
    if (anchor) anchor.scrollIntoView({ behavior: 'instant' })
    else if (navigated) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location])

  useLayoutEffect(() => {
    document.title = page === 'home' ? t('meta.title') : `${t(page === 'notFound' ? 'pages.notFound.title' : `nav.${page}`)} | Fuá`
    document.querySelector('meta[name="description"]').content = t(page === 'home' ? 'meta.description' : `pages.${page}.intro`)
  }, [page, t])

  return (
    <>
      <Header key={page} page={page} ref={header} />
      <main id="main" ref={main} tabIndex={-1}><Page /></main>
      <Footer page={page} endRef={footerEnd} />
      <BackToTop header={header} footerEnd={footerEnd} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
