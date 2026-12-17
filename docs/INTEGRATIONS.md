# Fuá integrations

Public integration settings live in [content.js](../frontend/src/content.js). Treat source documents, original photography and account credentials as private references. Keep copies under the ignored `client-references/` directory or outside the project. Public event IDs and PayLinks identify hosted resources.

## Luma events

The Events page loads the live **Fuá Apéros** calendar iframe directly in the page. Publish new public events to that calendar to have them appear automatically. Luma controls the layout, event links and empty state within the calendar. The event cards in its feed open individual event pages in a new tab. [Luma embed documentation](https://help.luma.com/p/embed-luma-on-your-website)

Home shows the published opening event and two undated “Coming soon” slots. The opening-event actions on Home, Events and Get Involved open the single-event iframe directly in a Fuá dialog. Attendees can register in the dialog. After the embedded Luma checkout signals a completed registration, the dialog shows Google Calendar and Apple Calendar buttons. The Apple button delivers an importable calendar file. Opening or importing it depends on the device and browser. The checkout signal is used locally to reveal the buttons. Those shortcuts are copies of the public event details, while Luma sends its own calendar invite upon registration. If the opening event changes, update the event title, start, end and venue in `content.js`. [Luma calendar syncing](https://help.luma.com/p/ical-syncing)

The Home feature card and its two “Coming soon” slots are maintained separately from the live calendar. For automatic Home updates, the existing calendar embed can also be placed on Home using Luma's layout and event covers. To retain the Fuá card layout with live titles, dates and event covers, use a server-side listing through the official Luma API, which requires Luma Plus. [Luma API documentation](https://help.luma.com/p/luma-api)

The iframe loads automatically on Events and when a visitor opens the opening-event dialog. Fuá shows an inline retry if a load failure is detectable. Browser iframe load events can also fire on an error page, so some provider failures are rendered by Luma itself.

## RaiseNow donations

Donate uses the provider’s `SolutionEmbed` module served by jsDelivr. The same localized form loads automatically in the Donate page and in the donation dialog opened from Home or Get Involved. The website shows an inline retry if loading fails. RaiseNow controls the payment experience inside its form.

If the donation solution changes, update `raiseNow.payLink` from RaiseNow Hub and check that both language variants display the correct recipient, currency and enabled methods. Review the newly generated embed code for changes to the supported module or settings. Use the provider’s test environment if end-to-end payment testing is needed. [RaiseNow sharing options](https://support.raisenow.com/hc/en-us/articles/7984739206045-How-to-promote-your-Touchpoint-Solution-online)

The configured hosted form showed TWINT in both languages during a read-only browser check. It displayed CHF amounts and the Fuá donation flow.

## Volunteer form and social links

Set `publicDetails.volunteerFormUrl` to the public Google Form responder URL when Fuá supplies it. Until then the button opens an email to `hello@fua-ch.com`. Check the public form in a signed-out browser before releasing it. Add the form’s data-handling information once its questions and settings are final. Footer and Contact use the official LinkedIn and Instagram links from the same configuration.

## Privacy before public launch

Luma and RaiseNow receive external requests when the visitor opens Events or Donate, or opens the corresponding dialog. The RaiseNow integration module loads from jsDelivr. Requests can share IP address, browser metadata and referrer information. Provider interfaces can use cookies or browser storage, and checkout or registration may bring in additional services. Their behavior can depend on browser settings, location and the payment or registration stage. The hosted RaiseNow form made requests to RaiseNow asset, configuration, API, widget and beacon hosts and to jsDelivr. Chrome showed no RaiseNow cookies during the initial hosted form check. After opening the Luma iframe, Chrome showed cookies with Cloudflare names on `luma.com` and `lumacdn.com`. The live form includes optional newsletter consent that mentions newsletter tracking. Include that provider-managed opt-in and its wording in the client’s privacy review.

The site uses local fonts and images and adds no analytics, advertising tags or tracking parameters. The Luma checkout-button script and RaiseNow Paylink Button script remain unused.

Before the public launch, confirm the provider and processor disclosures, data purposes and transfers, cookie or storage behavior during the relevant user flows, and whether further consent controls are required. Include the contact and volunteer flows in the privacy notice.
