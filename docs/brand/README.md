# Brand

**Name:** Trip Planner (renamed from "Trip Budget" on 25 Nov 2026). The repository, Firebase
projects and URLs keep their `trip-budget` names; only what people see changed.

**Logo:** [`logo.svg`](logo.svg) is the master (option B of five, chosen 25 Nov 2026). A pale sun
with a `$` rises between two dark mountains, with a fan of rays across a dawn sky that fades from
teal to orange. [`logo-512.png`](logo-512.png) is a rendered copy for documents, and
[`logo-options.png`](logo-options.png) shows the five options it was chosen from.

| Colour | Hex | Use |
|---|---|---|
| Sky (top → middle → bottom) | `#0f766e` → `#f59e0b` → `#fb923c` | Background; `#0f766e` is also the theme colour |
| Rays | `#fde68a` at 35% | Sun rays |
| Sun | `#fef3c7` | The sun |
| `$` | `#b45309` | The dollar sign |
| Mountains | `#134e4a`, `#0f3d3a` | Left and right peaks |

**Test logo:** [`logo-test.svg`](logo-test.svg), the same shapes in night colours (`#312e81` →
`#7c3aed` → `#c026d3`) with `</>` in the sun, so nobody opens the test app by mistake.
[`src/lib/brand.ts`](../../src/lib/brand.ts) gives the live project the real logo and the name
"Trip Planner"; every other build (the test site, PR previews, local and e2e) gets the test logo,
the name "Trip Planner Test" and a purple status bar.

Everything that shows the logo comes from the masters:

- `public/favicon.svg` and `public/favicon-test.svg`: copies of the masters.
- `src/components/Icons.tsx` (`AppLogo`): the same shapes as a React component, both faces.
- PWA and Apple icons in `public/`: run `python3 scripts/make-icons.py public` (needs
  `rsvg-convert`). The maskable and Apple icons drop the rounded corners, because the phone adds
  its own.

If you change a logo, change its master first, update `AppLogo`, then rerun the script (it
writes both favicons and both icon sets).
