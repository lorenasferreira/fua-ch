import React, { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { donationUrl, luma, publicDetails, raiseNow, routes } from './content'
import styles from './Pages.module.css'

const loadTimeout = 15000

function LumaFrame({ src, title, onStatus, loading, onRegistration }) {
  const frame = useRef(null)

  useEffect(() => {
    if (!onRegistration) return
    const origin = new URL(src).origin

    function confirmRegistration(event) {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow) return
      if (event.data?.type === 'luma:purchase') onRegistration(true)
    }

    window.addEventListener('message', confirmRegistration)
    return () => window.removeEventListener('message', confirmRegistration)
  }, [src, onRegistration])

  useEffect(() => {
    if (!loading) return
    const timeout = window.setTimeout(() => onStatus('failed'), loadTimeout)
    return () => window.clearTimeout(timeout)
  }, [loading, onStatus])

  return <iframe ref={frame} className={styles.lumaFrame} src={src} title={title}
    allow="fullscreen; payment" referrerPolicy="strict-origin-when-cross-origin"
    onLoad={() => onStatus('ready')} onError={() => onStatus('failed')} />
}

function DonationForm({ url, onStatus }) {
  const mount = useRef(null)

  useEffect(() => {
    const container = mount.current
    let active = true
    onStatus('loading')
    // The provider expands its host only after receiving the embedded form's size.
    const observer = new ResizeObserver(() => {
      if (container.offsetHeight > 0) {
        window.clearTimeout(timeout)
        onStatus('ready')
      }
    })
    const timeout = window.setTimeout(() => onStatus('failed'), loadTimeout)
    observer.observe(container)

    async function load() {
      try {
        const { SolutionEmbed } = await import(/* @vite-ignore */ raiseNow.embedModule)
        if (active) SolutionEmbed.render(container, { url, info: false })
      } catch {
        if (active) onStatus('failed')
      }
    }

    load()
    return () => {
      active = false
      observer.disconnect()
      window.clearTimeout(timeout)
      container.replaceChildren()
    }
  }, [url, onStatus])

  return <div ref={mount} className={styles.formMount} />
}

function ProviderEmbed({ copy, children, className }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState('loading')

  return (
    <div className={className}>
      <div role="status">{status !== 'ready' && <p>{t(`${copy}.${status}`)}</p>}</div>
      <div aria-busy={status === 'loading'}>
        {status !== 'failed' && children(setStatus, status)}
      </div>
      {status === 'failed' && <button type="button" className="button button-outline"
        onClick={() => setStatus('loading')}>{t('embed.retry')}</button>}
    </div>
  )
}

function CalendarLinks() {
  const { t } = useTranslation()
  const asCalendarDate = (value) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const start = asCalendarDate(luma.eventStart)
  const end = asCalendarDate(luma.eventEnd)
  const googleUrl = new URL('https://calendar.google.com/calendar/render')
  googleUrl.search = new URLSearchParams({
    action: 'TEMPLATE',
    text: luma.eventTitle,
    dates: `${start}/${end}`,
    details: luma.eventUrl,
    location: luma.eventLocation,
  })

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fua//Events//EN',
    'BEGIN:VEVENT',
    'UID:opening-apero-2027@fua-ch.com',
    `DTSTAMP:${asCalendarDate(Date.now())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${luma.eventTitle.replace(/[\\,;]/g, (character) => '\\' + character)}`,
    `LOCATION:${luma.eventLocation}`,
    `URL:${luma.eventUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')

  return (
    <div className={styles.calendarLinks} role="group" aria-label={t('events.addCalendar')}>
      <span>{t('events.addCalendar')}</span>
      <div className={styles.calendarActions}>
        <a className="button button-outline" href={googleUrl.href} target="_blank"
          rel="noopener noreferrer">Google Calendar</a>
        <a className="button button-outline" href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`}
          download="fua-opening-apero.ics">Apple Calendar</a>
      </div>
    </div>
  )
}

export function LumaEvents({ calendar = false }) {
  const { t } = useTranslation()
  const [registered, setRegistered] = useState(false)
  const url = calendar ? luma.calendarEmbedUrl : luma.eventEmbedUrl

  return (
    <>
      <ProviderEmbed copy="events">
        {(setStatus, status) => <LumaFrame loading={status === 'loading'} src={url}
          title={t(calendar ? 'events.calendar' : 'events.title')} onStatus={setStatus}
          onRegistration={calendar ? undefined : setRegistered} />}
      </ProviderEmbed>
      {!calendar && registered && <CalendarLinks />}
    </>
  )
}

export function DonationEmbed() {
  const { i18n } = useTranslation()
  const url = donationUrl(i18n.resolvedLanguage)
  return (
    <ProviderEmbed copy="pages.donate" className={styles.donationEmbed}>
      {(setStatus) => <DonationForm key={url} url={url} onStatus={setStatus} />}
    </ProviderEmbed>
  )
}

export function SocialLinks() {
  return (
    <ul className={styles.socialLinks}>
      <li><a href={publicDetails.linkedin} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M4 8h3v12H4zm1.5-5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 8h3v1.5A4 4 0 0 1 20 12v8h-3v-7a2 2 0 0 0-4 0v7h-3z" />
        </svg>
        LinkedIn
      </a></li>
      <li><a href={publicDetails.instagram} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        Instagram
      </a></li>
    </ul>
  )
}

const IntegrationContext = createContext(null)

export function IntegrationAction({ provider, children, className }) {
  const open = useContext(IntegrationContext)
  return (
    <a className={className} href={provider === 'events' ? routes.events : routes.donate}
      aria-haspopup="dialog" onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        open(provider, event.currentTarget)
      }}>{children}</a>
  )
}

export function IntegrationDialogs({ children, location }) {
  const { t } = useTranslation()
  const [request, setRequest] = useState(null)
  const provider = request?.provider
  const dialog = useRef(null)
  const trigger = useRef(null)
  const requestId = useRef(0)
  const titleId = useId()

  function open(nextProvider, link) {
    trigger.current = link
    setRequest({ provider: nextProvider, id: ++requestId.current })
  }

  useLayoutEffect(() => {
    if (request && !dialog.current.open) dialog.current.showModal()
  }, [request])

  useLayoutEffect(() => {
    if (dialog.current.open) dialog.current.close()
  }, [location])

  return (
    <IntegrationContext.Provider value={open}>
      {children}
      <dialog ref={dialog} className={styles.integrationDialog} aria-labelledby={titleId}
        onClose={() => {
          if (dialog.current.open) return
          setRequest(null)
          if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true })
        }}>
        <form method="dialog">
          <button autoFocus className="button button-outline" type="submit">{t('nav.close')} <span aria-hidden="true">×</span></button>
        </form>
        {provider && <>
          <h2 id={titleId}>{t(provider === 'events' ? 'events.title' : 'pages.donate.methods')}</h2>
          {provider === 'events' ? <LumaEvents key={request.id} /> : <DonationEmbed key={request.id} />}
        </>}
      </dialog>
    </IntegrationContext.Provider>
  )
}
