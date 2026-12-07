import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguagePicker } from './LanguagePicker'
import logo from './assets/fua-logo.png'
import { luma, navigation, publicDetails, routes } from './content'
import { IntegrationAction, SocialLinks } from './Integrations'
import styles from './Homepage.module.css'

const imagePath = (name) => import.meta.env.BASE_URL + 'images/' + name

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

export function Rays({ className = '' }) {
  return <span aria-hidden="true" className={`${styles.rays} ${className}`}><i /><i /><i /><i /></span>
}

function Brand({ footer = false }) {
  const { t } = useTranslation()
  return (
    <a className={footer ? styles.footerLogo : styles.logo} href={routes.home} aria-label={t('nav.brand')}>
      <img src={logo} width="371" height="207" alt="Fuá" />
    </a>
  )
}

export function Header({ page, ref }) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const [scrollingDown, setScrollingDown] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    let previous = Math.max(0, window.scrollY)
    function onScroll() {
      const next = Math.max(0, window.scrollY)
      if (next < 80 || Math.abs(next - previous) >= 5) {
        setScrollingDown(next >= 80 && next > previous)
        previous = next
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(width > 920px)')
    function closeOnDesktop(event) {
      if (event.matches) setExpanded(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!expanded) return

    function dismissOutside(event) {
      if (nav.current?.contains(event.target) || toggle.current?.contains(event.target)) return
      if (nav.current?.contains(document.activeElement)) toggle.current?.focus()
      setExpanded(false)
    }

    function dismissOnEscape(event) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      setExpanded(false)
      toggle.current?.focus()
    }

    document.addEventListener('click', dismissOutside)
    document.addEventListener('keydown', dismissOnEscape)
    return () => {
      document.removeEventListener('click', dismissOutside)
      document.removeEventListener('keydown', dismissOnEscape)
    }
  }, [expanded])

  return (
    <header ref={ref} className={styles.header} data-hidden={scrollingDown && !expanded}>
      <a className={styles.skip} href="#main">{t('nav.skip')}</a>
      <div className={`wrap ${styles.headerInner}`}>
        <Brand />
        <button ref={toggle} type="button" className={styles.menu} aria-expanded={expanded}
          aria-controls="main-nav" onClick={() => setExpanded((value) => !value)}>
          {t(expanded ? 'nav.close' : 'nav.menu')} <span aria-hidden="true">{expanded ? '×' : '☰'}</span>
        </button>
        <nav ref={nav} id="main-nav" aria-label={t('nav.primary')} className={styles.nav} data-expanded={expanded}
          onClick={(event) => {
            if (event.target.closest('a') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setExpanded(false)
          }}>
          {navigation.map((id) => <a key={id} href={routes[id]} aria-current={page === id ? 'page' : undefined}>{t(`nav.${id}`)}</a>)}
          <a href={routes.donate} aria-current={page === 'donate' ? 'page' : undefined} className={`button ${styles.donateNav}`}>{t('nav.donate')} <Arrow diagonal /></a>
          <LanguagePicker />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const { t } = useTranslation()
  return (
    <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title" data-reveal>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {t('hero.label')}</p>
        <h1 id="hero-title"><span>{t('hero.first')}</span>{' '}<span>{t('hero.second')}</span>{' '}<span>{t('hero.third')}</span></h1>
        <p className={styles.intro}>{t('meta.description')}</p>
        <div className={styles.actions}>
          <a href={routes['get-involved']} className="button">{t('hero.join')} <Arrow /></a>
          <IntegrationAction provider="events" className="button button-outline">{t('hero.events')} <Arrow diagonal /></IntegrationAction>
        </div>
      </div>
      <figure className={styles.heroFigure}>
        <div className={styles.heroFrame}>
          <div className={styles.heroPhoto}>
            <img src={imagePath('community-hero.webp')} width="1120" height="840" fetchPriority="high"
              alt={t('hero.alt')} />
          </div>
          <Rays className={styles.heroRays} />
        </div>
      </figure>
    </section>
  )
}

function About() {
  const { t } = useTranslation()
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`wrap ${styles.aboutInner}`} data-reveal>
        <div>
          <p className={styles.eyebrow}>{t('about.label')}</p>
          <h2 id="about-title">{t('about.first')} <br className={styles.desktopBreak} />{t('about.second')}</h2>
        </div>
        <div className={styles.aboutCopy}>
          <p>{t('about.intro')}</p>
          <a href={routes.about} className={styles.textLink}>{t('about.more')} <Arrow /></a>
        </div>
        <Rays className={styles.aboutRays} />
      </div>
    </section>
  )
}

const homeEventPhotos = ['community-table.webp', 'making-together.webp', 'many-voices.webp']

function Events() {
  const { t, i18n } = useTranslation()
  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'de' ? 'de-CH' : 'en-CH', {
    dateStyle: 'long', timeZone: 'Europe/Zurich',
  }).format(new Date(luma.eventStart))

  return (
    <section id="events" className={`wrap ${styles.events}`} aria-labelledby="events-title">
      <div className={styles.sectionHead} data-reveal>
        <div>
          <p className={styles.eyebrow}><span className={styles.dot} /> {t('events.label')}</p>
          <h2 id="events-title">{t('homeEvents.title')}</h2>
        </div>
        <a href={routes.events} className="button button-outline">{t('events.seeAll')} <Arrow /></a>
      </div>
      <div className={styles.eventGrid}>
        <article className={styles.eventCard} data-reveal>
          <div className={styles.eventImage}>
            <img src={imagePath(homeEventPhotos[0])} width="680" height="454" loading="lazy" decoding="async" alt="" />
            <span className={styles.category}>{t('homeEvents.opening')}</span>
          </div>
          <h3 lang="en">{luma.eventTitle}</h3>
          <p><time dateTime={luma.eventStart}>{date}</time></p>
          <IntegrationAction provider="events" className={styles.textLink}>{t('homeEvents.view')} <Arrow diagonal /></IntegrationAction>
        </article>
        {homeEventPhotos.slice(1).map((photo) => (
          <div key={photo} className={styles.eventCard} data-reveal>
            <div className={styles.eventImage}>
              <img src={imagePath(photo)} width="680" height="454" loading="lazy" decoding="async" alt="" />
              <span className={styles.category} data-upcoming>{t('homeEvents.comingSoon')}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const homeParticipation = {
  community: routes['get-involved'],
  volunteer: routes['get-involved'] + '#volunteer',
  partner: routes['get-involved'] + '#partners',
}

function GetInvolved() {
  const { t } = useTranslation()
  return (
    <section id="get-involved" className={styles.involved} aria-labelledby="involved-title">
      <div className={`wrap ${styles.involvedInner}`} data-reveal>
        <div>
          <p className={styles.eyebrow}>{t('hero.join')}</p>
          <h2 id="involved-title">{t('involved.first')} <br className={styles.desktopBreak} />{t('involved.second')}</h2>
        </div>
        <div className={styles.ways}>
          {Object.entries(homeParticipation).map(([id, href]) => (
            <a key={id} href={href} className={styles.way}>
              <div><h3>{t(`involved.${id}.title`)}</h3><p>{t(`involved.${id}.description`)}</p></div>
              <span className={styles.wayArrow}><Arrow diagonal /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Donation() {
  const { t } = useTranslation()
  return (
    <section className={styles.donation} id="donate" aria-labelledby="donation-title">
      <div className={`wrap ${styles.donationInner}`} data-reveal>
        <p className={styles.eyebrow}><span className={styles.dot} /> {t('donate.label')}</p>
        <h2 id="donation-title">{t('donate.title')}</h2>
        <p>{t('donate.description')}</p>
        <IntegrationAction provider="donate" className="button button-yellow">{t('nav.donate')} <Arrow diagonal /></IntegrationAction>
        <Rays className={styles.donationRays} />
      </div>
    </section>
  )
}

export function Footer({ page, endRef }) {
  const { t } = useTranslation()
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`wrap ${styles.footerGrid}`}>
        <div><Brand footer /><p className={styles.footerTagline}>{t('hero.first')} {t('hero.second')} {t('hero.third')}</p></div>
        <div>
          <h2>{t('footer.explore')}</h2>
          <nav aria-label={t('nav.footer')}>
            {navigation.map((id) => <a key={id} href={routes[id]} aria-current={page === id ? 'page' : undefined}>{t(`nav.${id}`)}</a>)}
            <a href={routes.donate} aria-current={page === 'donate' ? 'page' : undefined}>{t('nav.donate')}</a>
          </nav>
        </div>
        <div>
          <h2>{t('nav.contact')}</h2>
          <p>{t('footer.location')}</p>
          <a className={styles.footerEmail} href={`mailto:${publicDetails.email}`}>{publicDetails.email}</a>
          <SocialLinks />
        </div>
      </div>
      <div ref={endRef} className={`wrap ${styles.footerBottom}`}>
        <span>Fuá · {t('footer.location')}</span><a href="https://lorenaferreira.dev" target="_blank" rel="noopener noreferrer">{t('footer.credit', { name: 'Lorena Ferreira' })}</a>
      </div>
    </footer>
  )
}

export function Homepage() {
  return (
    <>
      <Hero />
      <About />
      <Events />
      <GetInvolved />
      <Donation />
    </>
  )
}
