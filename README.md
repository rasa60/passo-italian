# Passo: Italian from zero to B2

Offline PWA, plain HTML/CSS/JS with no build step. Serve the folder from any static host (GitHub Pages, Netlify, Cloudflare Pages) to install it on a phone and use it offline.

## Plan
- **Method:** read and listen to a short text first (comprehensible input), shadow it, then its words and phrases join FSRS spaced repetition. Four card types: recognise (IT→meaning), say it aloud (meaning→IT), listen (audio→understand) and speak (sentence→IT). Each unit ends with speaking tasks you record, plus a CEFR can-do statement you tick.
- **Progress:** level ladder A1→B2 with hour estimates, words you recognise and can say, mastered cards, study and passive minutes, streak.
- **Milestones:** A1 months 0–3 (12 units, done) · A2 months 3–6 · B1 months 6–12 · B2 months 12–20.
- **Later:** AI conversation partner and pronunciation feedback (hook: `Rec` in js/app.js), A2–B2 content packs (append to `UNITS` in js/data.js).

## Files
- `js/data.js` holds the curriculum. Only append lines to existing units, because card ids come from line positions.
- `js/fsrs.js` is the FSRS-4.5 scheduler.
- `js/app.js` is the app. Progress is saved in localStorage; More → Backup exports it.
