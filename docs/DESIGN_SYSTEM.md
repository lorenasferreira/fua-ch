# Fuá design system

The brand board defines five brand colors, a rounded display serif, a clean geometric sans serif, and the Fuá wordmark with multicolored rays. The Home page follows the approved visual direction.

## Color

| Brand color | Hex | CSS token | Website use |
| --- | --- | --- | --- |
| Fuá Green | `#0B3D2E` | `--green` | Text, logo, primary actions, support section |
| Community Orange | `#E76F2E` | `--orange` | Decorative dots and rays |
| Together Yellow | `#F4B400` | `--yellow` | Participation section, donation actions, photo backing |
| Belonging Pink | `#F6A6B8` | `--pink` | About section, contact panel and decorative accents |
| Swiss Cream | `#FAF7F0` | `--cream` | Page background and light text on green |

[Design tokens](../frontend/src/tokens.css) also define supporting colors for secondary text, borders, hover states and the darker orange used for hero text on cream.

## Typography

The brand board cites Cooper as a display reference and Montserrat for body text. The website uses the self-hosted **Fraunces Variable** soft axis for headings and **Montserrat Variable** for body copy, labels and controls. Keep the three-part hero headline prominent and allow translated text to wrap naturally.

## Logo and photography

- Use the original wordmark proportions and preserve the colored rays. The Home page uses the green wordmark on cream in the header and footer, with display widths of 5.55rem and 6rem.
- The supplied transparent primary lockup includes the original tagline and is suitable for large display. The compact wordmark remains in the header and footer at their established sizes.
- The updated identity board confirms the existing palette and shows a reversed wordmark, a round profile mark and the brand themes **Community**, **Dialogue**, **Diversity** and **Inclusion**. Reserve the supplied LinkedIn profile mark for its profile context. Keep the board as a reference.
- The Home uses an organic hero crop and rounded illustrative photographs. The About page presents the supplied founder photograph in a responsive WebP frame with translated alt text. Keep original client references outside production assets.
- Replace illustrative review images with approved community photography when available. Provide translated alt text for informative images.

## Spacing and layout

- The shared wrapper caps content at 91rem and uses fluid side gutters from 1.4rem to 5rem.
- Section padding and grid gaps scale with viewport width. The hero, About and Get Involved grids stack at 590px. The event grid switches to one column at the same breakpoint.
- The header uses a disclosure menu at widths of 920px and below. Controls retain visible focus and the page respects reduced-motion preferences.

## Reusable components

- The wordmark link, navigation, language selector and footer share the same palette and type hierarchy.
- Pill buttons use solid green, outline or yellow treatments. Standalone text actions pair a decorative arrow with a hover underline and a visible focus ring.
- Home retains its three photographs and presents the published Luma event in the first card. The other photographs carry a “Coming soon” label. About has original paper-collage illustrations for the three pillars. Events, Get Involved and Donate also use editorial imagery. Events and Donate frame third-party content with translated controls, automatic loading and an inline retry on detectable errors. The styled language disclosure offers English and German with a globe, an inset chevron and a visible selection indicator.
- Colored section backgrounds, curved edges and the ray motif carry the identity through the page.

## Motion and interaction

- The cream header sticks at the top, hides when scrolling down, and reappears when scrolling up or when a header control receives focus. The mobile menu stays visible while expanded. The document uses its measured height as scroll padding so anchor targets clear the header. On short mobile screens the open navigation panel can scroll within the available height.
- The circular back-to-top control uses Fuá Green and Swiss Cream. It appears after the visitor scrolls past 60% of the viewport height, capped at 480px. It clears mobile safe areas and yields to the open mobile menu and footer credits. Activation returns focus to the header wordmark and follows the document’s scroll behavior.
- Reveal an editorial section once on entering the viewport with a 650ms fade and 24px upward movement. Animate opacity and transforms only. Keep the default state fully visible and clear the animation when focus enters a section.
- On devices with a fine pointer and hover, allow the hero, event and founder photographs to scale to 103.5% with a slight upward movement. Keep the original crop, proportions and clipped frame.
- With reduced motion enabled, the viewport moves instantly and the section reveals and photo transforms are disabled. Preserve visible focus indicators and translate accessible labels into English and German.

## Pillar artwork

The three `pillar-*.webp` assets were generated with built-in ImageGen. The shared prompt was:

> Wide landscape editorial illustration for Fuá, a Swiss community organization's web pillar card. Contemporary tactile cut-paper collage, richly colored matte stock with light grain and subtle physical shadows, organically rounded geometric shapes, bold clean silhouette, central composition with ample margin for wide cropping. Palette limited to forest green #0B3D2E, sunflower #F4B400, pink #F6A6B8, orange #E76F2E, and cream #FAF7F0. Full bleed, cheerful but sober. No people, text, logo, signage or watermark.

- [Connect](../frontend/public/images/pillar-connect.webp) — Two intertwined thick paper ribbon loops loosely interlocking, one forest green and one coral pink on warm sunny yellow, expressing Connect.
- [Belong](../frontend/public/images/pillar-belong.webp) — A cluster of mismatched organic paper shapes forming one coherent shared rounded composition, green and sunflower yellow on pastel pink, expressing Belong.
- [Thrive](../frontend/public/images/pillar-thrive.webp) — A sprouting stem with bold rounded leaves and one orange bloom rising from layered paper, forest green and yellow on cream, expressing Thrive.
