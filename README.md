# Vite + React + Supabase Starter

Ein modernes Template für React-Anwendungen mit Supabase Backend.

A modern template for React applications with Supabase backend.

---

## Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| Frontend | React 19 + TypeScript | Strict mode enabled |
| Styling | Tailwind CSS 4 | CSS variables for theming |
| Backend | Supabase | Postgres, Auth, Storage, Edge Functions |
| State | TanStack Query | Server state management |
| Routing | React Router 7 | Client-side routing |
| Forms | React Hook Form + Zod | Validation |

---

## Schnellstart / Quick Start

### 1. Repository klonen / Clone repository

```bash
# Als Template verwenden / Use as template:
# 1. Klicke "Use this template" auf GitHub
# 2. Klone dein neues Repository

git clone https://github.com/YOUR_USERNAME/YOUR_PROJECT.git
cd YOUR_PROJECT
```

### 2. Dependencies installieren / Install dependencies

```bash
npm install
```

### 3. Environment Variables konfigurieren / Configure environment

```bash
cp .env.example .env
```

Bearbeite `.env` und trage deine Supabase Keys ein:
Edit `.env` and add your Supabase keys:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Development Server starten / Start dev server

```bash
npm run dev
```

App läuft auf: http://localhost:8080

---

## Verfügbare Scripts / Available Scripts

| Script | Beschreibung / Description |
|--------|----------------------------|
| `npm run dev` | Development Server (Port 8080) |
| `npm run build` | Production Build |
| `npm run preview` | Preview Production Build |
| `npm run lint` | ESLint Check |
| `npm run lint:fix` | ESLint Auto-Fix |
| `npm run typecheck` | TypeScript Check |

---

## Projektstruktur / Project Structure

```
src/
├── components/         # Wiederverwendbare Komponenten / Reusable components
│   └── ui/             # UI Basis-Komponenten / UI base components
├── config/             # App-Konfiguration / App configuration
│   ├── constants.ts    # Routes, Feature Flags
│   └── env.ts          # Environment Variables
├── hooks/              # Custom React Hooks
├── lib/                # Utilities & Clients
│   ├── supabase.ts     # Supabase Client
│   └── utils.ts        # Helper Functions (cn)
├── pages/              # Seiten / Pages
├── services/           # API/Business Logic
├── types/              # TypeScript Types
│   └── database.ts     # Supabase Database Types
├── App.tsx             # App mit Router & Providers
├── main.tsx            # Entry Point
└── index.css           # Tailwind & CSS Variables
```

---

## Supabase Setup

### 1. Projekt erstellen / Create project

1. Gehe zu [supabase.com](https://supabase.com)
2. Erstelle ein neues Projekt (Region: eu-central-1)
3. Kopiere URL und Anon Key in `.env`

### 2. Database Types generieren / Generate types

```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_REF > src/types/database.ts
```

### 3. Migrationen anwenden / Apply migrations

```bash
# Lokal linken / Link locally
npx supabase link --project-ref YOUR_PROJECT_REF

# Migrationen pushen / Push migrations
npx supabase db push
```

---

## Vercel Deployment

### 1. Mit Vercel verbinden / Connect to Vercel

1. Importiere dein Repository auf [vercel.com](https://vercel.com)
2. Framework: Vite
3. Build Command: `npm run build`
4. Output Directory: `dist`

### 2. Environment Variables setzen / Set environment variables

Füge in Vercel hinzu / Add in Vercel:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## Nächste Schritte / Next Steps

1. [ ] CLAUDE.md an dein Projekt anpassen / Customize CLAUDE.md for your project
2. [ ] Supabase Tabellen erstellen / Create Supabase tables
3. [ ] Authentifizierung hinzufügen / Add authentication
4. [ ] Erste Seite/Feature entwickeln / Develop first page/feature

---

## Dokumentation / Documentation

- `CLAUDE.md` - Entwicklungsrichtlinien / Development guidelines
- `docs/` - Projektdokumentation / Project documentation
  - `00-QUICKSTART.md` - Schnellstart / Quick start
  - `02-ARCHITEKTUR.md` - Architektur / Architecture
  - `03-ENTWICKLUNG.md` - Entwicklung / Development
  - `04-DATENBANK.md` - Datenbank / Database

---

## Lizenz / License

MIT
