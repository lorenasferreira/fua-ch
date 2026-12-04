import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

export function useSectionReveals(main, page) {
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sections = main.current.querySelectorAll('[data-reveal]')
    let observer

    function observeSections() {
      observer?.disconnect()
      if (motionPreference.matches) return

      observer = new IntersectionObserver((entries, activeObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.dataset.revealed = ''
          activeObserver.unobserve(entry.target)
        }
      })

      for (const section of sections) {
        if (!section.hasAttribute('data-revealed')) observer.observe(section)
      }
    }

    observeSections()
    motionPreference.addEventListener('change', observeSections)
    return () => {
      observer?.disconnect()
      motionPreference.removeEventListener('change', observeSections)
    }
  }, [main, page])
}

export function BackToTop({ header, footerEnd }) {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [footerEndVisible, setFooterEndVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      setScrolled(window.scrollY > Math.min(480, window.innerHeight * .6))
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => setFooterEndVisible(entry.isIntersecting), {
      rootMargin: '0px 0px 12px',
    })
    observer.observe(footerEnd.current)
    return () => observer.disconnect()
  }, [footerEnd])

  function returnToTop() {
    header.current.querySelector('a[href="/"]').focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <button type="button" className="back-to-top" aria-label={t('nav.backToTop')} hidden={!scrolled} data-footer-visible={footerEndVisible} onClick={returnToTop}>
      <span aria-hidden="true">↑</span>
    </button>
  )
}
