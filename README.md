# Lingua — Language Studio

A responsive, client-side language practice app for Italian, English and Spanish.

## Run locally

Because the JavaScript uses ES modules, serve the folder over HTTP rather than opening `index.html` directly.

```bash
cd lingua-studio
python -m http.server 8000
```

Open <http://localhost:8000>.

No build step, account, API key or paid service is required. Google Fonts are optional; the UI falls back to system sans-serif fonts if unavailable.

## Included

- Three switchable languages with CSS-variable accent palettes.
- Persistent light/dark theme (`localStorage`) with OS preference fallback.
- Six CEFR levels and level-aware exercise selection.
- Multiple choice, matching, fill-in, sentence builder, true/false, translation-check and register tasks.
- Session accuracy, streak display, XP by level and mistake review.
- Optional browser speech synthesis.
- Keyless API adapters for Dictionary API, Datamuse and MyMemory, with validation, eight-hour client cache and local fallback exercises.
- Responsive layouts for mobile, tablet and desktop; keyboard focus indicators.

## API and content caveats

- The public APIs are supplementary content sources, not a complete CEFR curriculum. The local dataset is the dependable source of structured level-specific exercises.
- `dictionaryapi.dev`, Datamuse and MyMemory are third-party services. They may rate-limit, change availability, or be blocked by browser/network policy. The app catches failures and uses its local fallback set.
- MyMemory machine translations may be awkward or contextually inaccurate. Treat them as practice prompts, not authoritative translation references.
- Open Trivia DB is intentionally not used in the exercise pipeline: it provides trivia rather than reliable language-learning/CEFR material and does not support Italian or Spanish question sets consistently.
- Browser CORS support and endpoint availability can vary. No proxy is configured; if a browser blocks a request, fallback content remains available.
- Live tasks are validated and cached in localStorage. “Refresh exercises” bypasses the stored API cache and attempts a fresh request.
- Speech synthesis depends on installed browser voices and operating-system support. The pronunciation control is hidden when the Web Speech API is unavailable.

## Production notes

Before public deployment, add a same-origin API proxy if you need stable external API access, content moderation/validation for third-party translations, analytics consent controls, and a real persistence layer for cross-device progress. The current progress metrics are session-local; theme preference and API cache persist in the current browser.
