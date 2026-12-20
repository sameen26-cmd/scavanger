# Campus Clue Writer — Freshers’ Scavenger Hunt Studio

A web application that turns **5 campus locations** into clever, ready-to-hide rhyming clues for a freshers’ orientation treasure hunt.

Designed with a warm parchment-and-ink editorial aesthetic, the app works **100% offline out of the box** using a built-in campus rhyme engine and optionally connects to Gemini or OpenAI through a server-side endpoint (`/api/generate`) when you configure an API key.

## Features

- **5-Stop Route Planner** — Enter five distinct campus spots, add optional secret landmarks (e.g., *“beside the red banyan bench”*), reorder stops with one click, or fill quickly using curated campus chips and starter trails.
- **Customizable Rhyme Craft** — Choose between **AABB couplets**, **ABAB alternating rhymes**, or playful **5-line limericks**, plus difficulty (`Easy`, `Classic`, `Tricky`) and tone (`Witty Freshers`, `Adventurous`, `Mysterious`, `Warm & Welcoming`).
- **Built-In Campus Rhyme Engine + Optional Live AI** — Recognizes 20+ classic campus archetypes (Library, Canteen, Clock Tower, Auditorium, Amphitheatre, Garden, Fountain, Sports Court, Lab, Hostel, Main Gate, Quad, Art Studio, Bookstore, Terrace, Clinic, Lecture Hall, etc.) and gracefully handles any custom campus location.
- **Player View vs. Organizer Key** — Toggle spoiler-free player clues and an organizer answer key complete with unique **check-in verification codes** (e.g., `LIB-402`).
- **Inline Editing & Single-Stop Re-Rhyme** — Edit any verse directly, regenerate just one stop without changing the rest, expand bonus nudges for stuck teams, or read clues aloud using the Web Speech API.
- **Interactive Envelope Play-Test Mode** — Preview each stop as a fresher: tap the wax seal to open an envelope, read the riddle, and guess the location.
- **Printer-Ready Cut-Out Cards** — Built-in A4 `@media print` card layout with dashed cut lines and an optional secret Organizer Answer Key card.
- **Export & Local Library** — Copy formatted text for WhatsApp/Docs, download `.txt` or `.json` files, and save multiple hunts to browser `localStorage`.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Lucide Icons
- **Styling:** Custom Vanilla CSS design system (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) + dedicated `@media print` stylesheet
- **Optional Backend:** Node/Vercel serverless handler (`api/generate.js`) mounted via Vite dev middleware (zero extra dependencies, keeps API keys off the client)

## Project Structure

```text
scavanger/
├── api/
│   ├── generate.js          # Optional server-side LLM clue generator (Gemini/OpenAI)
│   └── generate.d.ts        # TypeScript declarations for Vite middleware
├── src/
│   ├── assets/
│   │   └── campus-map.jpg   # Illustrated campus trail map artwork
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── RouteBuilder.tsx
│   │   ├── EmptyMapState.tsx
│   │   ├── TrailOverview.tsx
│   │   ├── ClueCard.tsx
│   │   ├── ClueResults.tsx
│   │   ├── EnvelopePreview.tsx
│   │   ├── PrintSheet.tsx
│   │   └── SavedHuntsView.tsx
│   ├── data/
│   │   ├── campusLexicon.ts # Campus archetypes, rhyme stanzas & tiered hints
│   │   └── samplePresets.ts # Curated orientation trails & quick-pick chips
│   ├── styles/
│   │   ├── index.css        # Design tokens & layout
│   │   ├── components.css   # Component & responsive styles
│   │   └── print.css        # Cut-out clue card print stylesheet
│   ├── types/
│   │   └── hunt.ts
│   ├── utils/
│   │   ├── rhymeEngine.ts   # Local rhyming clue generator
│   │   ├── clueApi.ts       # Optional /api/generate client with graceful fallback
│   │   ├── validation.ts    # 5-stop & duplicate validation
│   │   ├── exportFormat.ts  # Clipboard, .TXT & .JSON formatters
│   │   └── storage.ts       # Safe localStorage helpers
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- **Node.js** 18+ (Node 22 recommended)
- **npm**

### Install & Run Locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server with `/api/status` and `/api/generate` middleware |
| `npm run build` | Type-check (`tsc -b`) and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks across the codebase |

## Environment Variables (Optional)

You do **not** need any API keys to run this app—the built-in Campus Rhyme Engine works automatically.

To enable live AI-generated clues on the server side, copy `.env.example` to `.env` and set either `GEMINI_API_KEY` or `OPENAI_API_KEY`:

```bash
cp .env.example .env
```

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `LLM_PROVIDER` | No | Auto-detected | Explicitly select `gemini` or `openai` |
| `GEMINI_API_KEY` | No | — | Google Gemini API key (kept strictly server-side) |
| `GEMINI_MODEL` | No | `gemini-2.0-flash` | Gemini model name override |
| `OPENAI_API_KEY` | No | — | OpenAI API key (kept strictly server-side) |
| `OPENAI_MODEL` | No | `gpt-4o-mini` | OpenAI model name override |

> **Security note:** Never commit `.env` files and never prefix secret keys with `VITE_`. Vite only injects `VITE_*` variables into the browser bundle; `api/generate.js` reads secret keys exclusively on the server.

## Deployment

- **Static hosting (no AI key needed):** Run `npm run build` and deploy `dist/` to GitHub Pages, Netlify, or Vercel.
- **With live AI clues:** Deploy to Vercel (it detects `api/generate.js` automatically) and add `GEMINI_API_KEY` or `OPENAI_API_KEY` in the project’s environment settings.
