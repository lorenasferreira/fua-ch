import React from 'react'
import { useTranslation } from 'react-i18next'
import { publicDetails, routes, waysToJoin } from './content'
import { Rays } from './Homepage'
import styles from './Pages.module.css'

function Intro({ page, children }) {
  const { t } = useTranslation()
  return (
    <header className={styles.intro} data-reveal>
      <p className={styles.label}>{t(`nav.${page}`)}</p>
      <h1>{t(`pages.${page}.title`)}</h1>
      <p className={styles.lead}>{t(`pages.${page}.intro`)}</p>
      {children}
    </header>
  )
}

function About() {
  const { t } = useTranslation()
  return (
    <>
      <div className={styles.aboutHero}>
        <div className={`wrap ${styles.aboutHeading}`}><Intro page="about" /><Rays className={styles.aboutRays} /></div>
      </div>
      <div className={`wrap ${styles.aboutBody}`}>
        <div className={styles.purpose} data-reveal>
          {['mission', 'vision'].map((item) => (
            <section key={item}>
              <h2>{t(`pages.about.${item}.title`)}</h2>
              <p>{t(`pages.about.${item}.body`)}</p>
            </section>
          ))}
        </div>
        <section className={styles.values} data-reveal>
          <h2>{t('pages.about.values')}</h2>
          <ul>{['community', 'dialogue', 'diversity', 'inclusion'].map((value) => (
            <li key={value}>{t(`pages.about.${value}`)}</li>
          ))}</ul>
        </section>
        <section className={styles.team} data-reveal>
          <h2>{t('pages.about.team.title')}</h2>
          <p>{t('pages.about.team.body')}</p>
        </section>
      </div>
    </>
  )
}

function Events() {
  const { t } = useTranslation()
  return (
    <div className={`wrap ${styles.eventsPage}`}>
      <Intro page="events" />
      <section className={styles.agenda} data-reveal>
        <h2>{t('events.title')}</h2>
        <div>
          {publicDetails.eventsUrl
            ? <a className="button" href={publicDetails.eventsUrl}>{t('pages.events.calendar')}</a>
            : <p>{t('events.empty')}</p>}
        </div>
      </section>
      <a className="button button-outline" href={routes['get-involved']}>{t('hero.join')}</a>
    </div>
  )
}

function GetInvolved() {
  const { t } = useTranslation()
  return (
    <div className={styles.involved}>
      <div className={`wrap ${styles.involvedLayout}`}>
        <Intro page="get-involved">
          <a className="button" href={routes.contact}>{t('pages.contact.action')}</a>
        </Intro>
        <div className={styles.involvedRows}>
          {waysToJoin.map((way) => (
            <section key={way} data-reveal>
              <h2>{t(`involved.${way}.title`)}</h2>
              <p>{t(`involved.${way}.description`)}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

const donationMethods = [
  ['donationFormUrl', 'form'],
  ['paymentUrl', 'payment'],
  ['twintUrl', 'twint'],
]

function Donate() {
  const { t } = useTranslation()
  const availableMethods = donationMethods.filter(([key]) => publicDetails[key])
  return (
    <div className={styles.donate}>
      <div className={`wrap ${styles.donateLayout}`}>
        <Intro page="donate"><Rays className={styles.donateRays} /></Intro>
        <section className={styles.donationPanel} data-reveal>
          <h2>{t('pages.donate.methods')}</h2>
          {availableMethods.length ? (
            <ul>{availableMethods.map(([key, label]) => (
              <li key={key}><a className="button" href={publicDetails[key]}>{t(`pages.donate.${label}`)}</a></li>
            ))}</ul>
          ) : <p>{t('pages.donate.unavailable')}</p>}
        </section>
      </div>
    </div>
  )
}

function Contact() {
  const { t } = useTranslation()
  return (
    <div className={`wrap ${styles.contact}`}>
      <Intro page="contact" />
      <section className={styles.contactPanel} data-reveal>
        <h2>{t('pages.contact.email')}</h2>
        {publicDetails.email
          ? <a className="button" href={`mailto:${publicDetails.email}`}>{publicDetails.email}</a>
          : <p>{t('pages.contact.unavailable')}</p>}
        <p className={styles.location}>{t('footer.location')}</p>
        <Rays className={styles.contactRays} />
      </section>
    </div>
  )
}

function NotFound() {
  const { t } = useTranslation()
  return (
    <div className={`wrap ${styles.notFound}`} data-reveal>
      <p className={styles.label}>404</p>
      <h1>{t('pages.notFound.title')}</h1>
      <p className={styles.lead}>{t('pages.notFound.intro')}</p>
      <a className="button" href={routes.home}>{t('pages.notFound.home')}</a>
    </div>
  )
}

export const pages = { about: About, events: Events, 'get-involved': GetInvolved, donate: Donate, contact: Contact, notFound: NotFound }
