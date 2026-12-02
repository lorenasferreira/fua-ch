# Fuá design system

The brand board defines five brand colors, a rounded display serif, a clean geometric sans serif, and the Fuá wordmark with multicolored rays. The Home page follows the approved visual direction.

## Color

| Brand color | Hex | CSS token | Website use |
| --- | --- | --- | --- |
| Fuá Green | `#0B3D2E` | `--green` | Text, logo, primary actions, support section |
| Community Orange | `#E76F2E` | `--orange` | Decorative dots and rays |
| Together Yellow | `#F4B400` | `--yellow` | Participation section, donation actions, photo backing |
| Belonging Pink | `#F6A6B8` | `--pink` | About section, event labels and decorative accents |
| Swiss Cream | `#FAF7F0` | `--cream` | Page background and light text on green |

[Design tokens](../frontend/src/tokens.css) also define supporting colors for secondary text, borders, hover states and the darker orange used for hero text on cream.

## Typography

The brand board cites Cooper as a display reference and Montserrat for body text. The website uses the self-hosted **Fraunces Variable** soft axis for headings and **Montserrat Variable** for body copy, labels and controls. Keep the three-part hero headline prominent and allow translated text to wrap naturally.

## Logo and photography

- Use the original wordmark proportions and preserve the colored rays. The Home page uses the green wordmark on cream in the header and footer, with display widths of 5.55rem and 6rem.
- The brand board also shows a reversed lockup on green, a standalone accented character and a circular profile mark. Use the corresponding original artwork when needed.
- Keep the existing organic hero crop and rounded event images. The current WebP images are illustrative and should be replaced when approved photos become available. Supply translated alt text for informative images.

## Spacing and layout

- The shared wrapper caps content at 91rem and uses fluid side gutters from 1.4rem to 5rem.
- Section padding and grid gaps scale with viewport width. The hero, About and Get Involved grids stack at 590px. Event cards switch from three columns to one at the same width.
- The header uses a disclosure menu at widths of 920px and below. Controls retain visible focus and the page respects reduced-motion preferences.

## Reusable components

- The wordmark link, navigation, language selector and footer share the same palette and type hierarchy.
- Pill buttons use solid green, outline or yellow treatments. Inline text actions use an underline and a decorative arrow.
- Event cards use an image, category label, title, status and detail link. A native dialog presents event and donation information.
- Colored section backgrounds, curved edges and the ray motif carry the identity through the page.
