import React from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { pillars, publicDetails, routes, waysToJoin } from './content'
import { Rays } from './Homepage'
import { DonationEmbed, IntegrationAction, LumaEvents, NewsletterForm, SocialLinks } from './Integrations'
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

const founders = { lys: 'Lys Silva', roman: 'Roman Bogach' }
const imageBase = import.meta.env.BASE_URL + 'images/'

function EditorialImage({ name, className = '' }) {
  return <div className={`${styles.editorialImage} ${className}`} data-reveal>
    <img src={imageBase + name} alt="" width="680" height="454" loading="lazy" decoding="async" />
  </div>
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
          <section>
            <h2>{t('pages.about.story')}</h2>
            <p>{t('pages.about.history.0')}</p>
            <p><Trans i18nKey="pages.about.history.1" components={{ origin: <em lang="pt-BR" /> }} /></p>
          </section>
          <section>
            <h2>{t('pages.about.approach')}</h2>
            <p>{t('pages.about.criteria')}</p>
          </section>
        </div>
        <section className={styles.values} data-reveal>
          <h2>{t('pages.about.pillars')}</h2>
          <div className={styles.pillarGrid}>
            {pillars.map((id) => (
              <article key={id} className={styles.pillarCard} data-reveal>
                <EditorialImage name={`pillar-${id}.webp`} />
                <h3>{t(`pillars.${id}.title`)}</h3>
                <p>{t(`pillars.${id}.body`)}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.team} data-reveal>
          <h2>{t('pages.about.founders')}</h2>
          <div className={styles.foundersPhoto}>
            <img src={imageBase + 'fua-founders.webp'}
              srcSet={`${imageBase}fua-founders-small.webp 640w, ${imageBase}fua-founders.webp 1280w`}
              sizes="(max-width: 820px) 90vw, 45vw" width="1280" height="854"
              loading="lazy" decoding="async" alt={t('pages.about.photo')} />
          </div>
          <div className={styles.bios}>
            {Object.entries(founders).map(([id, name]) => (
              <div key={id}>
                <h3>{name}</h3>
                <p className={styles.role}>{t(`pages.about.${id}.role`)}</p>
                <p>{t(`pages.about.${id}.bio`)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

function Events() {
  const { t } = useTranslation()
  return (
    <div className={`wrap ${styles.eventsPage}`}>
      <div className={styles.eventsHeading}>
        <Intro page="events" />
        <EditorialImage name="community-table.webp" />
      </div>
      <section className={styles.agenda} data-reveal>
        <div className={styles.agendaHeader}>
          <h2>{t('events.calendar')}</h2>
          <IntegrationAction provider="events" className="button button-outline">{t('events.openingAction')}</IntegrationAction>
        </div>
        <LumaEvents calendar />
      </section>
      <a className="button button-outline" href={routes['get-involved']}>{t('hero.join')}</a>
    </div>
  )
}

function GetInvolved() {
  const { t } = useTranslation()
  const key = 'pages.get-involved'
  const email = `mailto:${publicDetails.email}`
  const participationLinks = {
    story: [email, 'pages.contact.action'],
    spread: [routes.contact + '#social', 'social.follow'],
  }
  const actions = {
    events: ['events', 'hero.events'],
    member: ['membership', key + '.member.action'],
    support: ['donate', 'nav.donate'],
  }

  return (
    <>
      <div className={styles.involved}>
        <div className={`wrap ${styles.involvedLayout}`}>
          <Intro page="get-involved" />
          <EditorialImage name="making-together.webp" />
        </div>
      </div>
      <div className={`wrap ${styles.participationContent}`}>
        <section className={styles.involvedRows} data-reveal>
          <h2>{t(`${key}.ways`)}</h2>
          {waysToJoin.map((way) => {
            const link = participationLinks[way]
            return (
              <div key={way} className={styles.participationRow} data-reveal>
                <h3>{t(`${key}.${way}.title`)}</h3>
                <p>{t(`${key}.${way}.body`)}</p>
                {way === 'member' && <ul>{t(`${key}.member.benefits`, { returnObjects: true }).map((item) => <li key={item}>{item}</li>)}</ul>}
                {link
                  ? <a href={link[0]}>{t(link[1])}</a>
                  : <IntegrationAction provider={actions[way][0]}>
                      {t(actions[way][1])}
                    </IntegrationAction>}
              </div>
            )
          })}
        </section>
        <section id="volunteer" data-reveal>
          <h2>{t(`${key}.volunteer`)}</h2>
          <p>{t(`${key}.volunteerBody`)}</p>
          <IntegrationAction className="button" provider="volunteer">{t(`${key}.volunteerAction`)}</IntegrationAction>
        </section>
        <section id="partners" data-reveal>
          <h2>{t(`${key}.partners`)}</h2>
          <p>{t(`${key}.partnersIntro`)}</p>
          <ul>{t(`${key}.partnerList`, { returnObjects: true }).map((item) => <li key={item}>{item}</li>)}</ul>
          <a className="button button-outline" href={email}>{t(`${key}.partnerAction`)}</a>
        </section>
      </div>
    </>
  )
}

function Donate() {
  const { t } = useTranslation()
  return (
    <div className={styles.donate}>
      <div className={`wrap ${styles.donateLayout}`}>
        <div className={styles.donateIntro}>
          <Intro page="donate" />
          <EditorialImage name="many-voices.webp" />
        </div>
        <section className={styles.donationPanel} data-reveal>
          <h2>{t('pages.donate.methods')}</h2>
          <DonationEmbed />
        </section>
      </div>
    </div>
  )
}

// Moving or remounting the provider iframe interrupts reCAPTCHA.
export function Newsletter({ active }) {
  const [visited, setVisited] = React.useState(active)
  React.useEffect(() => {
    if (active) setVisited(true)
  }, [active])
  const { t } = useTranslation()
  return (
    <div className="wrap" hidden={!active}>
      {(visited || active) && <section className={`${styles.contactPanel} ${styles.newsletter}`} aria-labelledby="newsletter-title">
        <div>
          <h2 id="newsletter-title">{t('pages.contact.newsletter.title')}</h2>
          <p>{t('pages.contact.newsletter.intro')}</p>
        </div>
        <NewsletterForm />
      </section>}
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
        <a className="button" href={`mailto:${publicDetails.email}`}>{publicDetails.email}</a>
        <p className={styles.location}>{t('footer.location')}</p>
        <div id="social"><SocialLinks /></div>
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
