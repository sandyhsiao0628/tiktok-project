# Family Pact

A working prototype of a co-signed setup for TikTok Family Pairing, built for the Y27 TikTok Product Design test (teen and parent experience).

**Problem:** Parental controls are set for teens rather than with them, so they feel like surveillance to work around instead of a commitment both sides made and will keep.

**Idea:** Mom proposes four rules (screen time, direct messages, post visibility, content filters), stamps the pact and sends it. Sam reviews each rule as a plain-language card, agrees, and adds their own stamp. Nothing is sealed until both have stamped. Both phones show side by side so the handover is visible.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## How it's built

- React, TypeScript and Vite. Motion for sheets and transitions.
- One shared reducer (`src/state/pact.ts`) holds the pact. Both phones read it, so they always agree. No backend.
- Screens come from Figma. P1 to P3 are flat screenshots with tap areas; later screens are rebuilt as components.
- The Figma file is the source of truth for copy and design; it overrides the PRD.

## Status

- Parent path: P1 to P14 built (settings entry, Sam’s dashboard, intro, overview, four rule sheets, stamp, summary, send, waiting).
- Teen path done: iOS lock screen notification, welcome, swipeable rule cards with Figma's mascot animations, stamp picker, review with the stamp landing, and the "It's a Pact!" celebration.
