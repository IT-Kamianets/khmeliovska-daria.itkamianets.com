# Verification — 2026-11-30

## Completed

- Browser checks in the Codex in-app browser at widths **320, 375, 480, 768, 1024, 1440 and 1920 CSS pixels**. After the final CSS changes, all had zero document horizontal overflow and zero tested text/control boxes extending beyond the viewport.
- Desktop and mobile screenshots inspected. Two refinement passes: tightened cover height and CTA treatment; then added persistent desktop navigation, reduced mobile anchor gaps and adjusted the mobile ribbon spacing. Reviewed hero, interests, project empty state, philosophy/contact and 404 compositions. Light and dark screenshots captured outside the repository.
- Mobile menu opening, Escape closing and focus restoration checked. A menu link closes the menu, updates the hash and focuses the requested section; the Interests heading region settles 24px below the viewport top on mobile.
- Desktop Interests navigation updates the current link. Back to top returns the page to scroll position zero.
- Light/dark toggle works and its choice survives browser reload. Initial system-dark preference observed. Node VM checks also verified following system changes before an explicit selection, keeping the selection afterward, and surviving localStorage get/set failures.
- Browser loaded all three SVG images and local font files successfully. Browser console inspection before the deliberate missing-page request returned no errors or warnings.
- A temporary server rendered the same document with script tags removed: all seven sections remained present, mobile navigation stayed visible, theme controls stayed hidden, and no horizontal overflow appeared.
- A temporary GitHub-Pages-like server returned `404.html` at `/missing/nested/page`. The 404 view was visually checked at mobile size and its root homepage link successfully returned to `/`.
- `node --check` passed for both JavaScript files.
- HTML checks: English language declaration, one H1, unique IDs, all anchor targets present, all HTML-referenced local assets exist, no Cyrillic in HTML.
- Text color pair calculations: light body 14.00:1, light wine 9.34:1, light muted 6.03:1, muted on tinted surface 5.37:1; dark body 15.82:1, dark muted on tinted surface 7.94:1, dark rose 10.46:1; quote emphasis 5.46:1. These exceed the normal-text AA threshold.
- CNAME still contains the exact value read before implementation: `khmeliovska-daria.itkamianets.com` (without a trailing newline). It differs from the current Git HEAD's empty file, but was not edited by this implementation. AGENTS.md was left untouched.

## Limits

This is not a comprehensive WCAG audit. No screen-reader session, physical-device testing, Safari/Firefox testing, automated accessibility engine or performance benchmark was run. Reduced-motion behavior was checked in source, not with browser preference emulation. Browser viewport screenshots are not physical-device screenshots. The temporary no-script response checks progressive enhancement without changing browser-wide settings.

The first preview process terminated during testing; it was restarted and final checks used the replacement server. Its expected missing-page HTTP 404 is intentional. Actual GitHub Pages deployment, DNS, HTTPS and live-domain routing have not been tested because publication is not authorized.

All requested external design references were available and reviewed earlier in this chat. No external skill scripts, package installers or frontend dependencies were run for this implementation. Font files and OFL licenses were downloaded from the Google Fonts repository.

## Before publication

Owner approval is still needed for personal draft copy and metadata. Supply an authentic portrait, approved project materials and verified public contact links when available. The website does not fabricate these. University/faculty, specific programming-language proficiency, tutoring and the potential database project remain unclaimed.

## Bilingual and education update

The owner subsequently requested UA/EN and confirmed third-year study, specialty 122 Computer Science, faculty and university. This supersedes the original English-only requirement and earlier education limitations.

- Ukrainian layout checked at 320, 375, 480, 768, 1024, 1440 and 1920px: no horizontal overflow or text/control boxes beyond the viewport.
- Language switch verified for page text, education, title, theme labels and mobile menu labels. English choice survives reload.
- Ukrainian mobile menu opens with the translated Close label and navigates correctly.
- Browser console showed no warnings or errors before intentional 404 testing.
- JavaScript syntax checks passed for language, theme and navigation scripts.
- Both languages verified on a nested 404 route, including localized title and a successful return to the homepage.
- Final 320px screenshot checked after widening the Ukrainian ribbon caption; no horizontal overflow.
