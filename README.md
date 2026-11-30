# Daria Khmeliovska — Between Logic and Art

A Ukrainian/English, single-page personal portfolio exploring the intersection of computer science, mathematics, graphic design and creative interests. The visual direction, **A study in contrasts**, combines expressive typography with original mathematical ribbon illustrations and cinematic compositions. See [DESIGN.md](DESIGN.md) for the three concepts and design decisions.

## Run locally

From this folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. No installation or build step is required.

## Technologies and structure

HTML5, CSS Grid/Flexbox/custom properties, and vanilla JavaScript. No frameworks, npm packages, backend, analytics, remote assets or contact-form services.

- `index.html`: semantic content, navigation and social metadata.
- `css/style.css`: local fonts, light/dark themes, responsive layouts and reduced motion.
- `js/theme.js`: system preference and optional localStorage persistence, with storage-failure fallback.
- `js/script.js`: accessible mobile navigation, current section, selective reveals and footer year.
- `assets/images/`: original SVG illustrations. These are decorative studies, not completed portfolio projects or photographs of the owner.
- `assets/icons/favicon.svg`: DK identity.
- `assets/fonts/`: Cormorant Garamond and Manrope, downloaded from Google Fonts; their SIL Open Font License texts are included.
- `404.html`: self-contained error page; `/` links correctly from nested nonexistent paths on the custom domain.
- `CNAME`: existing domain, preserved unchanged.
- `DESIGN.md`: art direction and content constraints.

## Replace the portrait

Supply an owner-approved photo, optimized as WebP or AVIF, in `assets/images/`. Replace the `.portrait img` source, set its real width/height, write a factual alt description, and update or remove the illustration caption. The SVG currently shown is explicitly a placeholder, not a likeness. Do not replace it with another person's photo or a generated portrait presented as Daria.

## Add projects

Replace `.project-state` with confirmed work only. Each project should have a factual title, Daria's role, a short description, an optimized image with dimensions and descriptive alt text, and a verified destination. Do not claim outcomes, clients or technical skills without confirmation. The potential rental database project is intentionally not presented as completed work.

## Add contact links

Replace the pending contact paragraph with verified, owner-approved public Email, GitHub, Instagram, Telegram and/or LinkedIn links. Use descriptive link text. Omit services without confirmed URLs. There is no form and no simulated delivery. Prefer same-tab navigation; if opening a new tab, use `rel="noopener noreferrer"`.

## Accessibility and behavior

The site includes a skip link, semantic landmarks, visible keyboard focus, localized labels, a menu with Escape support, active section links and a native back-to-top anchor. Content and navigation remain available without JavaScript; script-dependent controls stay hidden. The menu is an expandable navigation region, not a modal. Theme follows the system until a visitor makes an explicit choice. Reduced motion disables smooth scrolling and reveal animations.

## Publication checklist

This is an unpublished local draft. Obtain the owner's approval for name, student status, interests, tool list, English level, first-person copy and metadata before publication. The owner confirmed third-year study, specialty 122 Computer Science, and the Faculty of Physics and Mathematics at Kamianets-Podilskyi Ivan Ohiienko National University. Programming proficiency, tutoring, completed projects, authentic portrait and public contact details remain unconfirmed.

Only after explicit deployment authorization: commit reviewed files and configure GitHub Pages to serve the repository root on the chosen branch. Keep `CNAME` as `khmeliovska-daria.itkamianets.com`, configure the domain's DNS for GitHub Pages and enable HTTPS when available. Metadata already uses this domain. Root-based 404 navigation assumes this custom-domain deployment; adjust it if hosting under a repository subpath. Python's basic server serves `404.html` directly but does not automatically use it for missing URLs; GitHub Pages does.

No publishing or git push has been performed. See `QA.md` for checks actually run and remaining limits.

## Language switching

The UA/EN control switches all page copy, accessible labels, document language, title and description metadata. Ukrainian uses the standard `uk` language code; UA is the displayed label. Ukrainian is the initial scripted language, with the visitor’s choice saved under `dk-language` when storage is available. Without JavaScript, the English source document and navigation remain usable. The 404 page shares the language control through a root-relative script path. Translation entries live in `js/language.js`, keyed by English source text; update the matching entry when editing copy. The language switch stays on the same page and preserves menu state and theme; text reflow may change the scroll position.

The user’s bilingual request supersedes the original English-only project instruction. Education details above were provided directly by the owner.
