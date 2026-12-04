import React, { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import './global.css'
import './i18n'
import { routes } from './content'
import { Footer, Header, Homepage } from './Homepage'
import { pages } from './Pages'

function currentPage() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return Object.keys(routes).find((page) => routes[page] === path) ?? 'notFound'
}

function App() {
  const { t } = useTranslation()
  const [location, setLocation] = useState(() => ({ page: currentPage(), navigated: false }))
  const { page, navigated } = location
  const Page = page === 'home' ? Homepage : pages[page]

  useLayoutEffect(() => {
    function updateRoute() {
      setLocation({ page: currentPage(), navigated: true })
    }

    function followLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href]')
      if (!link || link.target || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || url.hash || !Object.values(routes).includes(url.pathname)) return

      event.preventDefault()
      if (url.href !== window.location.href) window.history.pushState(null, '', url)
      updateRoute()
    }

    document.addEventListener('click', followLink)
    window.addEventListener('popstate', updateRoute)
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      document.removeEventListener('click', followLink)
      window.removeEventListener('popstate', updateRoute)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    if (!navigated) return
    document.getElementById('main').focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location])

  useLayoutEffect(() => {
    document.title = page === 'home' ? t('meta.title') : `${t(page === 'notFound' ? 'pages.notFound.title' : `nav.${page}`)} | Fuá`
    document.querySelector('meta[name="description"]').content = t(page === 'home' ? 'meta.description' : `pages.${page}.intro`)
  }, [page, t])

  return (
    <>
      <Header key={page} page={page} />
      <main id="main" tabIndex={-1}><Page /></main>
      <Footer page={page} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
