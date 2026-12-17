export const routes = {
  home: '/',
  about: '/about',
  events: '/events',
  'get-involved': '/get-involved',
  donate: '/donate',
  contact: '/contact',
}

export const navigation = ['home', 'about', 'events', 'get-involved', 'contact']
export const pillars = ['connect', 'belong', 'thrive']
export const waysToJoin = ['events', 'story', 'spread', 'member', 'support']

export const publicDetails = {
  email: 'hello@fua-ch.com',
  volunteerFormUrl: 'https://form.typeform.com/to/RvL6MW6p',
  linkedin: 'https://www.linkedin.com/company/fu%C3%A1',
  instagram: 'https://www.instagram.com/fua_switzerland/',
}

const lumaEventId = 'evt-2lE1ALyLI0piRo8'
export const luma = {
  eventStart: '2027-01-23T17:00:00Z',
  eventEnd: '2027-01-23T21:00:00Z',
  eventLocation: 'Vastela Books',
  eventTitle: 'Fuá Opening Apéro: Let’s Make Some Noise 🥂',
  eventUrl: `https://luma.com/event/${lumaEventId}`,
  eventEmbedUrl: `https://luma.com/embed/event/${lumaEventId}/simple`,
  calendarEmbedUrl: 'https://luma.com/embed/calendar/cal-DloTzUNiJ4cYmir/events',
}

export const raiseNow = {
  membershipLink: 'https://pay.raisenow.io/kxncg',
  payLink: 'https://donate.raisenow.io/ntynx',
  embedModule: 'https://cdn.jsdelivr.net/npm/@raisenow/solution-embed@1/dist/index.js',
}

export function donationUrl(language) {
  return `${raiseNow.payLink}?lng=${language === 'de' ? 'de' : 'en'}`
}
