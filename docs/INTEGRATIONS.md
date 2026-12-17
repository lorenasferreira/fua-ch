# Fuá integrations

Public integration settings live in [content.js](../frontend/src/content.js). Treat source documents, original photography and account credentials as private references. Keep copies under the ignored `client-references/` directory or outside the project. Public event IDs and PayLinks identify hosted resources.

## Luma events

The Events page loads the live **Fuá Apéros** calendar iframe directly in the page. Publish new public events to that calendar to have them appear automatically. Luma controls the layout, event links and empty state within the calendar. The event cards in its feed open individual event pages in a new tab. [Luma embed documentation](https://help.luma.com/p/embed-luma-on-your-website)

Home shows the published opening event and two undated “Coming soon” slots. The opening-event actions on Home, Events and Get Involved open the single-event iframe directly in a Fuá dialog. Attendees can register in the dialog. After the embedded Luma checkout signals a completed registration, the dialog shows Google Calendar and Apple Calendar buttons. The Apple button delivers an importable calendar file. Opening or importing it depends on the device and browser. The checkout signal is used locally to reveal the buttons. Those shortcuts are copies of the public event details, while Luma sends its own calendar invite upon registration. If the opening event changes, update the event title, start, end and venue in `content.js`. [Luma calendar syncing](https://help.luma.com/p/ical-syncing)

The Home feature card and its two “Coming soon” slots are maintained separately from the live calendar. For automatic Home updates, the existing calendar embed can also be placed on Home using Luma's layout and event covers. To retain the Fuá card layout with live titles, dates and event covers, use a server-side listing through the official Luma API, which requires Luma Plus. [Luma API documentation](https://help.luma.com/p/luma-api)

The iframe loads automatically on Events and when a visitor opens the opening-event dialog. Fuá shows an inline retry if a load failure is detectable. Browser iframe load events can also fire on an error page, so some provider failures are rendered by Luma itself.

### Opening Apéro and Home layout

The [public listing](https://luma.com/event/evt-2lE1ALyLI0piRo8) matched 23 January 2027, 18:00–22:00 Europe/Zurich (17:00–21:00 UTC), Vastela Books, Zürich. It showed a waitlist at review time. Keep availability live. Home formats the shared start time in Zürich time. Google Calendar uses the Zürich zone and the Apple file uses UTC. The preview displays the live Luma details. Book Club has no published listing.

Both supplied embeds were compared temporarily on Home at 1440 and 390 px. The standard URL already used on Events showed a dated row with a small cover, title, time, venue and waitlist. Adding `?compact=true` removed the cover and condensed the details. Both loaded within the available width and left space below the single listing at 450 px height. The standard event link opened Luma in a new tab. Neither layout reproduces the three custom cards or Fuá dialog. Keep Home manual and Events automatic. The calendar was populated, so the provider’s empty state could not be tested.

[Calendar settings](https://help.luma.com/p/embed-luma-on-your-website) offer layout, appearance and optional tag filters. The host can size and frame the iframe. No event count limit, internal typography controls or language override are documented there. Labels remained English on the German Home preview in the test browser. See [future options](FUTURE_ENHANCEMENTS.md).

## RaiseNow donations

Donate uses the provider’s `SolutionEmbed` module served by jsDelivr. The same localized form loads automatically in the Donate page and in the donation dialog opened from Home or Get Involved. The website shows an inline retry if loading fails. RaiseNow controls the payment experience inside its form.

If the donation solution changes, update `raiseNow.payLink` from RaiseNow Hub and check that both language variants display the correct recipient, currency and enabled methods. Review the newly generated embed code for changes to the supported module or settings. Use the provider’s test environment if end-to-end payment testing is needed. [RaiseNow sharing options](https://support.raisenow.com/hc/en-us/articles/7984739206045-How-to-promote-your-Touchpoint-Solution-online)

The configured hosted form showed TWINT in both languages during a read-only browser check. It displayed CHF amounts and the Fuá donation flow.

## Annual membership

Get Involved opens the shared dialog with the separate membership solution `raiseNow.membershipLink` (kxncg). Donations retain `raiseNow.payLink` (ntynx). Both use the same dynamically imported module with English or German selected by `lng`. RaiseNow manages amounts, frequency, payment methods and billing. Use the external membership link if the embed fails. No separate payment button script is needed.

## Volunteer form and social links

The supplied live embed `01M9ZGSKRBERS8KYDKFFP61WNF` was checked against [the public form](https://form.typeform.com/to/RvL6MW6p). It resolves to widget RvL6MW6p. The [official widget SDK](https://www.typeform.com/developers/embed/configuration/) uses the form ID from `publicDetails.volunteerFormUrl`, not the live snippet ID. It loads on demand and unmounts on close. Inline mobile mode avoids a second popup. Recheck the configuration if the client changes the embed mode. The direct link opens in a new tab. Footer and Contact retain the configured social links.

Fuá translates the dialog controls. Typeform manages its questions, language and styling. The welcome screen was English in both site languages. Luma also controls its own interface. Keyboard handling inside external frames depends on the provider. The native dialog has a close button, Escape support and backdrop dismissal by mouse or touch when the press and click both occur outside the dialog bounds.

## MailerLite newsletter

`NewsletterForm` in `frontend/src/Integrations.jsx` loads the Universal script for public account ID `2872594` and renders `.ml-embedded` with form ID `FyAqSl`. No private credentials are used. `main.jsx` passes Contact visibility to `Newsletter` in `Pages.jsx`. The form mounts on first Contact access and remains hidden on other routes to preserve the reCAPTCHA iframe and avoid duplicate initialisation. Language changes update the surrounding copy. A loading failure offers a page reload. Later provider or CAPTCHA errors are handled by their respective services.

The supplied Fuá Compass form showed English copy, a labelled email field, Google reCAPTCHA and Subscribe in both site languages. No separate consent checkbox or privacy link was visible. In MailerLite, open [Forms → Embedded forms](https://www.mailerlite.com/video-tutorials/embedded-forms-overview), select Fuá Compass and review copy, field labels, styling, privacy information and success messages. Supply a German variant if required. Verify [double opt-in](https://www.mailerlite.com/help/how-to-use-double-opt-in-when-collecting-subscribers) and confirmation emails in the account. The public snippet does not establish whether it is enabled. No subscriptions were submitted.

## Privacy before public launch

Opening the volunteer dialog contacts Typeform and its asset providers. Membership opens a separate RaiseNow payment flow. Review application data retention, payment processing, cookies, storage and cross-border transfers with the client. Contact loads MailerLite, external fonts and Google reCAPTCHA. Review their cookies, browser metadata, tracking, transfers and any required consent before launch. The script remains loaded after leaving Contact within the SPA.

Luma and RaiseNow receive external requests when the visitor opens Events or Donate, or opens the corresponding dialog. The RaiseNow integration module loads from jsDelivr. Requests can share IP address, browser metadata and referrer information. Provider interfaces can use cookies or browser storage, and checkout or registration may bring in additional services. Their behavior can depend on browser settings, location and the payment or registration stage. The hosted RaiseNow form made requests to RaiseNow asset, configuration, API, widget and beacon hosts and to jsDelivr. Chrome showed no RaiseNow cookies during the initial hosted form check. After opening the Luma iframe, Chrome showed cookies with Cloudflare names on `luma.com` and `lumacdn.com`. The live form includes optional newsletter consent that mentions newsletter tracking. Include that provider-managed opt-in and its wording in the client’s privacy review.

The site uses local fonts and images and adds no analytics, advertising tags or tracking parameters. The Luma checkout-button script and RaiseNow Paylink Button script remain unused.

Before the public launch, confirm the provider and processor disclosures, data purposes and transfers, cookie or storage behavior during the relevant user flows, and whether further consent controls are required. Include the contact and volunteer flows in the privacy notice.
