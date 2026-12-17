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

function RaiseNowForm({ url, onStatus }) {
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

let typeformScript

function loadTypeform() {
  if (!typeformScript) {
    typeformScript = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://embed.typeform.com/next/embed.js'
      script.onload = () => resolve(window.tf)
      script.onerror = () => {
        script.remove()
        typeformScript = undefined
        reject(new Error('Typeform unavailable'))
      }
      document.head.append(script)
    })
  }
  return typeformScript
}

function VolunteerForm({ onStatus }) {
  const mount = useRef(null)
  useEffect(() => {
    let active = true
    let widget
    const timeout = window.setTimeout(() => onStatus('failed'), loadTimeout)
    loadTypeform().then((tf) => {
      if (!active) return
      const formId = publicDetails.volunteerFormUrl.split('/').pop()
      widget = tf.createWidget(formId, {
        container: mount.current,
        inlineOnMobile: true,
        autoFocus: false,
        onReady() {
          window.clearTimeout(timeout)
          if (active) onStatus('ready')
        },
      })
    }).catch(() => {
      if (active) onStatus('failed')
    })
    return () => {
      active = false
      window.clearTimeout(timeout)
      widget?.unmount()
    }
  }, [onStatus])
  return <div className={styles.volunteerForm} ref={mount} />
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
    ctz: 'Europe/Zurich',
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
      {(setStatus) => <RaiseNowForm key={url} url={url} onStatus={setStatus} />}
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

const dialogTitles = {
  events: 'events.title',
  donate: 'pages.donate.methods',
  membership: 'pages.get-involved.member.title',
  volunteer: 'pages.get-involved.volunteerAction',
}

function externalFormUrl(provider, language) {
  if (provider === 'membership') return `${raiseNow.membershipLink}?lng=${language === 'de' ? 'de' : 'en'}`
  if (provider === 'volunteer') return publicDetails.volunteerFormUrl
}

const IntegrationContext = createContext(null)

export function IntegrationAction({ provider, children, className }) {
  const open = useContext(IntegrationContext)
  const { i18n } = useTranslation()
  const external = externalFormUrl(provider, i18n.resolvedLanguage)
  return (
    <a className={className} href={external || routes[provider]}
      target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
      aria-haspopup="dialog" onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        open(provider, event.currentTarget)
      }}>{children}</a>
  )
}

function onBackdrop(event) {
  const dialog = event.currentTarget
  if (event.target !== dialog) return false
  const rect = dialog.getBoundingClientRect()
  return event.clientX < rect.left || event.clientX >= rect.right ||
    event.clientY < rect.top || event.clientY >= rect.bottom
}

export function IntegrationDialogs({ children, location }) {
  const { t, i18n } = useTranslation()
  const [request, setRequest] = useState(null)
  const provider = request?.provider
  const external = externalFormUrl(provider, i18n.resolvedLanguage)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const requestId = useRef(0)
  const titleId = useId()
  const startedOutside = useRef(false)

  function open(nextProvider, link) {
    trigger.current = link
    setRequest({ provider: nextProvider, id: ++requestId.current })
  }

  useLayoutEffect(() => {
    if (request && !dialog.current.open) {
      dialog.current.showModal()
      dialog.current.scrollTop = 0
    }
  }, [request])

  useLayoutEffect(() => {
    if (dialog.current.open) dialog.current.close()
  }, [location])

  return (
    <IntegrationContext.Provider value={open}>
      {children}
      <dialog ref={dialog} className={styles.integrationDialog} aria-labelledby={titleId}
        onPointerDown={(event) => { startedOutside.current = event.button === 0 && onBackdrop(event) }}
        onPointerCancel={() => { startedOutside.current = false }}
        onClick={(event) => {
          if (startedOutside.current && onBackdrop(event)) event.currentTarget.close()
          startedOutside.current = false
        }}
        onClose={() => {
          if (dialog.current.open) return
          setRequest(null)
          if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true })
        }}>
        <form method="dialog">
          <button autoFocus className="button button-outline" type="submit">{t('nav.close')} <span aria-hidden="true">×</span></button>
        </form>
        {provider && <>
          <h2 id={titleId}>{t(dialogTitles[provider])}</h2>
          {provider === 'events' && <LumaEvents key={request.id} />}
          {provider === 'donate' && <DonationEmbed key={request.id} />}
          {external && <>
            <a className={styles.externalForm} href={external} target="_blank" rel="noopener noreferrer">
              {t(`embed.${provider}`)}
            </a>
            <ProviderEmbed key={request.id} copy="embed">
              {(setStatus) => provider === 'membership'
                ? <RaiseNowForm url={external} onStatus={setStatus} />
                : <VolunteerForm onStatus={setStatus} />}
            </ProviderEmbed>
          </>}
        </>}
      </dialog>
    </IntegrationContext.Provider>
  )
}

export function NewsletterForm() {
  const { t } = useTranslation()
  const host = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const target = host.current
    const timeout = window.setTimeout(() => setStatus('failed'), loadTimeout)
    const observer = new MutationObserver(() => {
      if (!target.querySelector('form')) return
      window.clearTimeout(timeout)
      observer.disconnect()
      setStatus('ready')
    })
    observer.observe(target, { subtree: true, childList: true })

    const src = 'https://assets.mailerlite.com/js/universal.js'
    if (!document.querySelector(`script[src="${src}"]`)) {
      window.ml ||= function () {
        (window.ml.q ||= []).push(arguments)
      }
      const script = document.createElement('script')
      script.async = true
      script.src = src
      script.onerror = () => setStatus('failed')
      document.head.append(script)
      window.ml('account', '2872594')
    }
    return () => {
      window.clearTimeout(timeout)
      observer.disconnect()
    }
  }, [])

  return (
    <div className={styles.newsletterForm}>
      <div role="status">{status !== 'ready' && <p>{t(`embed.${status}`)}</p>}</div>
      {status === 'failed' && <button type="button" className="button button-outline"
        onClick={() => window.location.reload()}>{t('embed.retry')}</button>}
      <div ref={host} className="ml-embedded" data-form="FyAqSl" lang="en" />
    </div>
  )
}
