# Design Philosophy

Last updated: 2026-12-14

## Direction

A light, editorial portfolio with an outdoors-and-expedition theme. The mountain is a meaningful navigation metaphor: the reader follows a trail past project milestones toward the summit. Keep the scenery atmospheric and the project cards readable; the landscape must never compete with text.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-primary` | `#02519b` | Main links and primary actions |
| `--color-accent` | `#0e9a7b` | Active tabs, route progress, selected states |
| `--ink` | `#12212c` | Primary text |
| `--ink-soft` | `#334958` | Body copy and secondary text |
| `--paper` | `#f8f5ee` | Page background |
| `--mist` | `#e4edf0` | Soft cool surface accents |
| `--sky` | `#c7e2e7` | Sky and atmospheric accents |
| `--scene-top` | `#cce8e8` | Mountain scene sky |
| `--scene-ground` | `#edf2dd` | Hazy low sky / foothill transition |
| `--scene-low` | `#779c9d` | Lower landscape gradient |
| `--link-highlight` | `#b7f0dd` | Profile-link hover state |
| `--tag-edge` | `#9eb2b6` | Skill tag border |
| `--tag-surface` | `#eef5f3` | Skill tag surface |
| `--tag-ink` | `#36515a` | Skill tag text |
| `--archive-surface` | `rgba(178, 141, 94, 0.14)` | Archived-project tag surface |
| `--featured-surface` | `rgba(14, 154, 123, 0.12)` | Featured-project tag surface |
| `--ridge-deep` | `#173a4b` | Deep mountain silhouettes |
| `--ridge-mid` | `#285b68` | Middle-distance mountain tones |
| `--ridge-light` | `#609499` | Lit mountain faces |
| `--trail` | `#9a774c` | Trail base |
| `--trail-dark` | `#7a5c38` | Trail shadow |
| `--trail-light` | `#b28d5e` | Trail highlight |
| `--panel` | `rgba(255, 253, 248, 0.9)` | Portfolio cards over scenery |
| `--white` | `#ffffff` | Text and high-contrast controls over the dark hero |

### Illustration-only colors

The generated mountain SVG keeps these literal colors in `src/utils/mountain.js` so each ridge, snow band, cloud, and mist layer can be authored independently. They are reserved for the landscape illustration, not general UI surfaces.

| Value | Use |
| --- | --- |
| `#0c2f3b`, `#071d28`, `#07222e` | Conifer and shadow details |
| `#2f6c79`, `#1d4a55`, `#2f6470`, `#143846` | Ridge facets and distant silhouettes |
| `#f5faf8`, `#e8f3f0`, `#dff0ea`, `#f6faf9`, `#d7e6e8` | Lit snow, cloud, and atmospheric accents |
| `#9db5af`, `#9db6b0`, `#dff0f0`, `#e7f2ea` | Snow shadow and haze |

Shadows use `0 18px 45px rgba(18, 33, 44, 0.16), 0 2px 8px rgba(18, 33, 44, 0.1)` for elevated panels and `0 8px 25px rgba(18, 33, 44, 0.12), 0 1px 3px rgba(18, 33, 44, 0.09)` for resting cards. Translucent hero gradients, control surfaces, and component shadows retain the Codeberg design's literal RGBA compositing values in `app.scss`; reuse those authored values instead of introducing new color literals.

## Typography

- Use Lato for all UI text, with system sans-serif fallbacks. `--font-display` is `'Lato', Georgia, serif`; `--font-body` is `'Lato', 'Segoe UI', sans-serif`.
- Body text: `17px` with `1.6` line-height on wide screens; `16px` on narrow screens.
- Hero title: `clamp(40px, 6vw, 70px)`, weight `900`, line-height `1`.
- Card titles: `24px`, weight `900`; `21px` on narrow screens.
- Supporting copy: `15px` with `1.55` line-height; `14px` on narrow screens.
- Compact labels/tags: `11px` to `14px`, bold, uppercase only where the component calls for it.

## Spacing and layout

Use a 4px base spacing rhythm: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64px`. Main content is centered and capped at `1180px`; the reading timeline is capped at `1120px`. Keep cards in an alternating editorial timeline over a full-viewport sticky mountain illustration. At `600px` and below, cards become single-column, tabs fill the available width, and timeline stops remain visible without overlapping card content.

## Shape, elevation, and interaction

- Use `8px` corners on compact tab/action controls; milestone cards stay square-edged to retain the editorial field-note character.
- Use the two shadow values above; do not add decorative borders to every surface.
- Standard transitions use `190ms cubic-bezier(0.4, 0, 0.2, 1)`. Route drawing uses `220ms`.
- Clouds move slowly (`54s` and `74s`) and only when reduced motion is not requested.
- Hover effects are restrained: small color, elevation, or `1px` translation changes; never scale controls aggressively.

## Accessibility

- Provide a visible-on-focus skip link and a `3px` accent focus outline with `4px` offset.
- Keep navigation usable by keyboard, including arrow/Home/End navigation for tabs.
- Hide decorative SVG scenery from assistive technology; provide accessible names for profile links, tabs, and the back-to-top control.
- Respect `prefers-reduced-motion` and maintain readable contrast on translucent cards.

## Do / Don't

- Do use the generated layered mountain scene, trail, and project milestones as one visual system.
- Do keep cards opaque enough for clear text and maintain responsive layouts.
- Do retain the existing portfolio data, featured/archived labels, and outgoing links when changing presentation.
- Don't replace project copy with generic filler or introduce a second unrelated palette.
- Don't make the terrain interactive; the trail's scroll progress is the only scenic motion.
- Don't use oversized hover scaling, arbitrary decorative gradients, or motion that ignores reduced-motion preferences.
