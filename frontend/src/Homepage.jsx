import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from './i18n'
import logo from './assets/fua-logo.png'
import { events, navigation, publicDetails, routes, waysToJoin } from './content'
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

export function Header({ page }) {
  const { t, i18n } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)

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
    <header id="home" tabIndex={-1} className={styles.header}>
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
          <div className={styles.languageControl}>
            <span aria-hidden="true" className={styles.languageIcon} />
            <select className={styles.language} aria-label={t('nav.language')} value={i18n.resolvedLanguage}
              onChange={(event) => i18n.changeLanguage(event.target.value)}>
              {languages.map(({ code, name }) => <option key={code} value={code} lang={code}>{name}</option>)}
            </select>
          </div>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const { t } = useTranslation()
  return (
    <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {t('hero.label')}</p>
        <h1 id="hero-title"><span>{t('hero.first')}</span>{' '}<span>{t('hero.second')}</span>{' '}<span>{t('hero.third')}</span></h1>
        <p className={styles.intro}>{t('meta.description')}</p>
        <div className={styles.actions}>
          <a href={routes['get-involved']} className="button">{t('hero.join')} <Arrow /></a>
          <a href={routes.events} className="button button-outline">{t('hero.events')} <Arrow diagonal /></a>
        </div>
      </div>
      <figure className={styles.heroFigure}>
        <div className={styles.heroFrame}>
          <img src={imagePath('community-hero.webp')} width="1120" height="840" fetchPriority="high"
            alt={t('hero.alt')} />
          <Rays className={styles.heroRays} />
        </div>
      </figure>
    </section>
  )
}

function About() {
  const { t } = useTranslation()
  return (
    <section id="about" tabIndex={-1} className={styles.about} aria-labelledby="about-title">
      <div className={`wrap ${styles.aboutInner}`}>
        <div>
          <p className={styles.eyebrow}>{t('about.label')}</p>
          <h2 id="about-title">{t('about.first')} <br className={styles.desktopBreak} />{t('about.second')}</h2>
        </div>
        <div className={styles.aboutCopy}>
          <p>{t('about.intro')}</p>
          <details>
            <summary className={styles.textLink}>{t('about.more')} <Arrow /></summary>
            <p className={styles.aboutDetails}>{t('about.details')}</p>
          </details>
        </div>
        <Rays className={styles.aboutRays} />
      </div>
    </section>
  )
}

function EventCard({ event, onView }) {
  const { t } = useTranslation()
  return (
    <article className={styles.eventCard}>
      <div className={styles.eventImage}>
        <img src={imagePath(event.image)} width="680" height="454" loading="lazy" decoding="async" alt="" />
        <span className={styles.category} data-color={event.color}>{t(`events.${event.id}.category`)}</span>
      </div>
      <h3>{t(`events.${event.id}.title`)}</h3>
      <p>{t('events.date')}</p>
      <a href={`#${event.id}`} aria-haspopup="dialog" onClick={(click) => {
        if (click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return
        click.preventDefault()
        onView(event, click.currentTarget)
      }} className={styles.textLink} aria-label={t('events.viewNamed', { title: t(`events.${event.id}.title`) })}>{t('events.view')} <Arrow diagonal /></a>
    </article>
  )
}

function Events({ onView }) {
  const { t } = useTranslation()
  return (
    <section id="events" tabIndex={-1} className={`wrap ${styles.events}`} aria-labelledby="events-title">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}><span className={styles.dot} /> {t('events.label')}</p>
          <h2 id="events-title">{t('events.title')}</h2>
        </div>
        <a href="#event-examples" className="button button-outline">{t('events.seeAll')} <Arrow /></a>
      </div>
      <div id="event-examples" tabIndex={-1} className={styles.eventGrid}>
        {events.map((event) => <div key={event.id} id={event.id}><EventCard event={event} onView={onView} /></div>)}
      </div>
    </section>
  )
}

function GetInvolved() {
  const { t } = useTranslation()
  return (
    <section id="get-involved" tabIndex={-1} className={styles.involved} aria-labelledby="involved-title">
      <div className={`wrap ${styles.involvedInner}`}>
        <div>
          <p className={styles.eyebrow}>{t('hero.join')}</p>
          <h2 id="involved-title">{t('involved.first')} <br className={styles.desktopBreak} />{t('involved.second')}</h2>
        </div>
        <div className={styles.ways}>
          {waysToJoin.map((id) => (
            <a key={id} href={routes.contact} className={styles.way}>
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
    <section className={styles.donation} id="donate" tabIndex={-1} aria-labelledby="donation-title">
      <div className={`wrap ${styles.donationInner}`}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {t('donate.label')}</p>
        <h2 id="donation-title">{t('donate.title')}</h2>
        <p>{t('donate.description')}</p>
        <a href={`mailto:${publicDetails.email}`} className="button button-yellow">{t('donate.learn')} <Arrow diagonal /></a>
        <Rays className={styles.donationRays} />
      </div>
    </section>
  )
}

export function Footer({ page }) {
  const { t } = useTranslation()
  return (
    <footer id="contact" tabIndex={-1} className={styles.footer}>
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
          {publicDetails.email && <a className={styles.footerEmail} href={`mailto:${publicDetails.email}`}>{publicDetails.email}</a>}
        </div>
      </div>
      <div className={`wrap ${styles.footerBottom}`}>
        <span>Fuá · {t('footer.location')}</span><a href="https://lorenaferreira.dev">{t('footer.credit', { name: 'Lorena Ferreira' })}</a>
      </div>
    </footer>
  )
}

function EventPreview({ event, onClose }) {
  const { t } = useTranslation()
  const dialog = useRef(null)

  useEffect(() => {
    if (event && !dialog.current.open) dialog.current.showModal()
  }, [event])

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="event-preview-title" onClose={onClose}>
      {event && <>
        <form method="dialog"><button autoFocus className="button button-outline">{t('nav.close')} <span aria-hidden="true">×</span></button></form>
        <h2 id="event-preview-title">{t(`events.${event.id}.title`)}</h2>
        <p className={styles.eyebrow}>{t(`events.${event.id}.category`)}</p>
        <p>{t(`events.${event.id}.description`)}</p>
        <p>{t('events.date')}</p>
      </>}
    </dialog>
  )
}

export function Homepage() {
  const [preview, setPreview] = useState(null)
  const trigger = useRef(null)

  return (
    <>
      <Hero />
      <About />
      <Events onView={(event, link) => {
        trigger.current = link
        setPreview(event)
      }} />
      <GetInvolved />
      <Donation />
      <EventPreview event={preview} onClose={() => {
        setPreview(null)
        trigger.current?.focus()
      }} />
    </>
  )
}
