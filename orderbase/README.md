# OrderBase — Organization Switcher

A pixel-conscious, production-ready recreation of the OrderBase "choose an
organization" screen, built with Next.js 14 (App Router), TypeScript, and
Tailwind CSS.

## Structure

```
app/
  layout.tsx       Root layout, Inter font
  page.tsx          The organization-switcher screen
  globals.css       Tailwind directives + base styles
components/
  TopNav.tsx        Logo, help button, account menu
  OrgCard.tsx        Organization card (selected / default states)
  ActionCard.tsx    "Create" / "Join" dashed action cards
tailwind.config.ts  Brand color tokens, shadows, radii
```

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

- Organization data lives in a typed array in `app/page.tsx` — swap it for a
  fetch/query to render real orgs.
- Role badges (Owner / Manager / Support) are styled per-role in
  `OrgCard.tsx`; add new roles to the `roleBadgeStyles` map.
- The selected card uses a brand-colored ring, check badge, and filled CTA;
  unselected cards get an outline CTA and an overflow menu.
- All interactive elements have visible focus states (see `globals.css`).
