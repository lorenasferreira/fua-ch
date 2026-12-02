import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { languages } from './i18n'
import logo from './assets/fua-logo.png'
import { events, navigation, waysToJoin } from './content'
import styles from './Homepage.module.css'

const imagePath = (name) => import.meta.env.BASE_URL + 'images/' + name

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function Rays({ className = '' }) {
  return <span aria-hidden="true" className={`${styles.rays} ${className}`}><i /><i /><i /><i /></span>
}

function Brand({ footer = false }) {
  const { t } = useTranslation()
  return (
    <a className={footer ? styles.footerLogo : styles.logo} href="#home" aria-label={t('nav.brand')}>
      <img src={logo} width="371" height="207" alt="Fuá" />
    </a>
  )
}

function Header() {
  const { t, i18n } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const desktop = window.matchMedia('(width > 920px)')
    function closeOnDesktop(event) {
      if (event.matches) setExpanded(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function selectSection(event) {
    if (!expanded || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(event.currentTarget.hash.slice(1))
    target?.focus({ preventScroll: true })
    setExpanded(false)
  }

  return (
    <header className={styles.header} id="home" tabIndex={-1} onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false)
        toggle.current.focus()
      }
    }}>
      <a className={styles.skip} href="#main">{t('nav.skip')}</a>
      <div className={`wrap ${styles.headerInner}`}>
        <Brand />
        <button ref={toggle} type="button" className={styles.menu} aria-expanded={expanded}
          aria-controls="main-nav" onClick={() => setExpanded((value) => !value)}>
          {t(expanded ? 'nav.close' : 'nav.menu')} <span aria-hidden="true">{expanded ? '×' : '☰'}</span>
        </button>
        <nav id="main-nav" aria-label={t('nav.primary')} className={styles.nav} data-expanded={expanded}>
          {navigation.map((id) => <a key={id} href={`#${id}`} onClick={selectSection}>{t(`nav.${id}`)}</a>)}
          <a href="#donate" className={`button ${styles.donateNav}`} onClick={selectSection}>{t('nav.donate')} <Arrow diagonal /></a>
          <select className={styles.language} aria-label={t('nav.language')} value={i18n.resolvedLanguage}
            onChange={(event) => i18n.changeLanguage(event.target.value)}>
            {languages.map(({ code, name }) => <option key={code} value={code} lang={code}>{name}</option>)}
          </select>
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
          <a href="#get-involved" className="button">{t('hero.join')} <Arrow /></a>
          <a href="#events" className="button button-outline">{t('hero.events')} <Arrow diagonal /></a>
        </div>
      </div>
      <figure className={styles.heroFigure}>
        <div className={styles.heroFrame}>
          <img src={imagePath('community-hero.webp')} width="1120" height="840" fetchPriority="high"
            alt={t('hero.alt')} />
          <Rays className={styles.heroRays} />
        </div>
        <figcaption className={styles.photoCaption}>{t('hero.caption')}</figcaption>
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
            <p>{t('about.details')}</p>
          </details>
          <small>{t('about.note')}</small>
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
        if (click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return
        click.preventDefault()
        onView(event)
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
        <button type="button" className="button button-outline" aria-haspopup="dialog" onClick={() => onView('events')}>{t('events.seeAll')} <Arrow /></button>
      </div>
      <p className={styles.sectionNote}>{t('events.note')}</p>
      <div className={styles.eventGrid}>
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
          <p className={styles.sectionNote}>{t('involved.note')}</p>
        </div>
        <div className={styles.ways}>
          {waysToJoin.map((id) => (
            <a key={id} href="#contact" className={styles.way}>
              <div><h3>{t(`involved.${id}.title`)}</h3><p>{t(`involved.${id}.description`)}</p></div>
              <span className={styles.wayArrow}><Arrow diagonal /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Donation({ onView }) {
  const { t } = useTranslation()
  return (
    <section className={styles.donation} id="donate" tabIndex={-1} aria-labelledby="donation-title">
      <div className={`wrap ${styles.donationInner}`}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {t('donate.label')}</p>
        <h2 id="donation-title">{t('donate.title')}</h2>
        <p>{t('donate.description')}</p>
        <button type="button" className="button button-yellow" aria-haspopup="dialog" onClick={() => onView('donation')}>{t('donate.label')} <Arrow diagonal /></button>
        <small>{t('donate.note')}</small>
        <Rays className={styles.donationRays} />
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useTranslation()
  return (
    <footer id="contact" tabIndex={-1} className={styles.footer}>
      <div className={`wrap ${styles.footerGrid}`}>
        <div><Brand footer /><p className={styles.footerTagline}>{t('hero.first')} {t('hero.second')} {t('hero.third')}</p></div>
        <div>
          <h2>{t('footer.explore')}</h2>
          <nav aria-label={t('nav.footer')}>
            {navigation.map((id) => <a key={id} href={`#${id}`}>{t(`nav.${id}`)}</a>)}
            <a href="#donate">{t('nav.donate')}</a>
          </nav>
        </div>
        <div>
          <h2>{t('nav.contact')}</h2>
          <p>{t('footer.location')}</p>
          <p>{t('footer.contactPending')}</p>
          <p>{t('footer.socialPending')}</p>
        </div>
      </div>
      <div className={`wrap ${styles.footerBottom}`}>
        <span>Fuá · {t('footer.location')}</span><a href="https://lorenaferreira.dev">{t('footer.credit', { name: 'Lorena Ferreira' })}</a>
      </div>
    </footer>
  )
}

function PreviewDialog({ preview, setPreview }) {
  const { t } = useTranslation()
  const dialog = useRef(null)
  const heading = useRef(null)

  useEffect(() => {
    if (!preview) return
    if (dialog.current.open) heading.current.focus()
    else dialog.current.showModal()
  }, [preview])

  const title = preview === 'events' ? t('events.examples') : preview === 'donation' ? t('donate.label') : preview && t(`events.${preview.id}.title`)

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="preview-title" onClose={(event) => {
      if (!event.currentTarget.open) setPreview(null)
    }}>
      <form method="dialog"><button className="button button-outline">{t('nav.close')} <span aria-hidden="true">×</span></button></form>
      {preview && <>
        <h2 ref={heading} id="preview-title" tabIndex={-1}>{title}</h2>
        {preview === 'donation' ? <p>{t('donate.details')}</p> :
          preview === 'events' ? <>
            <p>{t('events.details')}</p>
            <ul>{events.map((event) => <li key={event.id}><button className={styles.textLink} type="button" onClick={() => setPreview(event)}>{t(`events.${event.id}.title`)} <Arrow /></button></li>)}</ul>
          </> : <>
            <p className={styles.eyebrow}>{t('events.example', { category: t(`events.${preview.id}.category`) })}</p>
            <p>{t(`events.${preview.id}.description`)}</p>
            <p>{t('events.date')}</p>
          </>}
      </>}
    </dialog>
  )
}

export function Homepage() {
  const [preview, setPreview] = useState(null)
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Events onView={setPreview} />
        <GetInvolved />
        <Donation onView={setPreview} />
      </main>
      <Footer />
      <PreviewDialog preview={preview} setPreview={setPreview} />
    </>
  )
}
