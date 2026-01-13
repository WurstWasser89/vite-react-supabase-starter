# Vite + React + Supabase Starter

Ein modernes, produktionsreifes Template für React-Anwendungen mit Supabase Backend.
Standardisiert für schnellen Projektstart mit allen Best Practices vorkonfiguriert.

A modern, production-ready template for React applications with Supabase backend.
Standardized for quick project start with all best practices pre-configured.

---

## Was ist enthalten? / What's Included?

### Tech Stack

| Layer | Technology | Version | Notes |
|-------|------------|---------|-------|
| **Frontend** | React | 19 | Strict Mode enabled |
| **Language** | TypeScript | 5.9 | Strict null checks |
| **Styling** | Tailwind CSS | 4 | CSS variables for theming |
| **Backend** | Supabase | 2.x | Postgres, Auth, Storage, Edge Functions |
| **State** | TanStack Query | 5 | Server state management |
| **Routing** | React Router | 7 | Client-side routing |
| **Forms** | React Hook Form + Zod | 7 + 4 | Type-safe validation |
| **Icons** | Lucide React | latest | Consistent icon set |
| **Utils** | clsx + tailwind-merge | latest | Class name utilities |

### Vorkonfiguriert / Pre-configured

- **Path Aliases** (`@/`) - Saubere Imports / Clean imports
- **Code Splitting** - Vendor, Supabase, Query, UI Chunks
- **CSS Variables** - Light/Dark Mode ready
- **ESLint** - React Hooks & Refresh Rules
- **Husky + lint-staged** - Pre-commit Hooks
- **TypeScript Strict Mode** - Maximale Typsicherheit / Maximum type safety
- **Dev Server auf Port 8080** - Konsistent für alle Projekte / Consistent across projects

### Dokumentation / Documentation

- `CLAUDE.md` - KI-Entwicklungsrichtlinien / AI development guidelines
- `docs/` - Projektdokumentation Templates / Project documentation templates
- `.mcp.json` - MCP Server Konfiguration / MCP server configuration

---

## Schnellstart / Quick Start

### Neues Projekt erstellen / Create New Project

#### Option 1: GitHub Template (Empfohlen / Recommended)

1. Klicke **"Use this template"** auf GitHub
2. Wähle Repository-Name und Sichtbarkeit
3. Klone dein neues Repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_PROJECT.git
cd YOUR_PROJECT
npm install
```

#### Option 2: Manuell klonen / Manual Clone

```bash
git clone https://github.com/WurstWasser89/vite-react-supabase-starter.git YOUR_PROJECT
cd YOUR_PROJECT
rm -rf .git
git init
npm install
```

### Environment einrichten / Setup Environment

```bash
cp .env.example .env
```

Bearbeite `.env` / Edit `.env`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Development starten / Start Development

```bash
npm run dev
```

App läuft auf: **http://localhost:8080**

---

## Vollständiger Projekt-Workflow / Complete Project Workflow

### Phase 1: GitHub Repository (5 Min)

```bash
# 1. Template verwenden auf GitHub
# 2. Repository klonen
git clone https://github.com/YOUR_USERNAME/YOUR_PROJECT.git
cd YOUR_PROJECT

# 3. Dependencies installieren
npm install

# 4. Environment konfigurieren
cp .env.example .env
```

### Phase 2: Supabase Setup (15 Min)

```bash
# 1. Projekt erstellen auf supabase.com
#    - Region: eu-central-1 (Frankfurt)
#    - Projekt-Name wählen

# 2. Keys in .env eintragen
#    - Project URL → VITE_SUPABASE_URL
#    - Anon Key → VITE_SUPABASE_ANON_KEY

# 3. Supabase CLI verlinken
npx supabase link --project-ref YOUR_PROJECT_REF

# 4. Database Types generieren
npx supabase gen types typescript --project-id YOUR_PROJECT_REF > src/types/database.ts

# 5. MCP konfigurieren (in .mcp.json)
#    - YOUR_PROJECT_REF ersetzen
#    - YOUR_ACCESS_TOKEN ersetzen (aus supabase.com/dashboard/account/tokens)
```

### Phase 3: Vercel Deployment (10 Min)

```bash
# 1. Repository auf vercel.com importieren
# 2. Framework: Vite (auto-detected)
# 3. Build Command: npm run build
# 4. Output Directory: dist

# 5. Environment Variables setzen:
#    - VITE_SUPABASE_URL
#    - VITE_SUPABASE_ANON_KEY

# 6. Domain konfigurieren (optional)
```

### Phase 4: Entwicklung starten / Start Development

```bash
# 1. CLAUDE.md an Projekt anpassen
# 2. Erste Tabellen in Supabase erstellen
# 3. Types neu generieren nach Schema-Änderungen
# 4. Feature entwickeln
npm run dev
```

---

## Verfügbare Scripts / Available Scripts

| Script | Beschreibung / Description |
|--------|----------------------------|
| `npm run dev` | Development Server (Port 8080) |
| `npm run build` | Production Build (TypeScript + Vite) |
| `npm run preview` | Preview Production Build |
| `npm run lint` | ESLint Check |
| `npm run lint:fix` | ESLint Auto-Fix |
| `npm run typecheck` | TypeScript Check (ohne Build) |
| `npm run supabase:types` | Anleitung für Type-Generierung |

---

## Projektstruktur / Project Structure

```
├── .env.example          # Environment Template
├── .mcp.json             # MCP Server Konfiguration
├── CLAUDE.md             # KI-Entwicklungsrichtlinien
├── README.md             # Diese Datei
├── docs/                 # Projektdokumentation
│   ├── 00-QUICKSTART.md  # Schnellstart
│   ├── 01-UEBERSICHT.md  # Projektübersicht
│   ├── 02-ARCHITEKTUR.md # Architektur
│   ├── 03-ENTWICKLUNG.md # Entwicklungsrichtlinien
│   ├── 04-DATENBANK.md   # Datenbank-Schema
│   └── 08-SICHERHEIT.md  # Sicherheit
│
├── src/
│   ├── components/       # Wiederverwendbare Komponenten
│   │   └── ui/           # UI Basis-Komponenten
│   ├── config/           # App-Konfiguration
│   │   ├── constants.ts  # Routes, Feature Flags
│   │   └── env.ts        # Environment Variables (typisiert)
│   ├── hooks/            # Custom React Hooks
│   ├── lib/              # Utilities & Clients
│   │   ├── supabase.ts   # Supabase Client (typisiert)
│   │   └── utils.ts      # Helper Functions (cn)
│   ├── pages/            # Seiten-Komponenten
│   ├── services/         # API/Business Logic Layer
│   ├── types/            # TypeScript Types
│   │   └── database.ts   # Supabase Database Types
│   ├── App.tsx           # App mit Router & Providers
│   ├── main.tsx          # Entry Point
│   └── index.css         # Tailwind & CSS Variables
│
├── vite.config.ts        # Vite Konfiguration
├── tsconfig.json         # TypeScript Konfiguration
├── eslint.config.js      # ESLint Konfiguration
└── package.json          # Dependencies & Scripts
```

---

## Architektur-Patterns / Architecture Patterns

### Service Layer Pattern

Nie direkte Supabase-Calls in Komponenten. Immer über Services:

```typescript
// src/services/userService.ts
import { supabase } from '@/lib/supabase'

export const userService = {
  async getById(id: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  }
}

// In Komponente mit TanStack Query
const { data: user } = useQuery({
  queryKey: ['user', id],
  queryFn: () => userService.getById(id)
})
```

### Component Structure

```typescript
// Komponenten max 300 Zeilen
// Functional Components only
// Props Interface am Anfang

interface ButtonProps {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
  onClick?: () => void
}

export function Button({ variant = 'primary', children, onClick }: ButtonProps) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded',
        variant === 'primary' && 'bg-primary text-primary-foreground',
        variant === 'secondary' && 'bg-secondary text-secondary-foreground'
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
```

---

## Supabase Best Practices

### 5-Schritt Migration Workflow

```bash
# 1. Migration erstellen (NICHT MCP, sondern Bash)
supabase migration new add_users_table

# 2. SQL schreiben in supabase/migrations/TIMESTAMP_add_users_table.sql

# 3. Lokal testen
supabase db reset

# 4. Types generieren
npx supabase gen types typescript --project-id YOUR_REF > src/types/database.ts

# 5. Zu Production pushen
supabase db push
```

### RLS (Row Level Security)

Jede Tabelle braucht RLS! Beispiel:

```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy: Users können nur eigene Daten sehen
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

-- Policy: Users können eigene Daten updaten
CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);
```

---

## MCP Konfiguration / MCP Configuration

Die `.mcp.json` Datei konfiguriert den Supabase MCP Server für Claude Code:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": [
        "-y",
        "@anthropic-ai/claude-mcp-server-supabase@latest",
        "--project-ref",
        "YOUR_PROJECT_REF",      // ← Ersetzen!
        "--access-token",
        "YOUR_ACCESS_TOKEN"       // ← Ersetzen!
      ]
    }
  }
}
```

**Access Token erstellen:**
1. Gehe zu https://supabase.com/dashboard/account/tokens
2. Erstelle neuen Token
3. Kopiere in `.mcp.json`

---

## Checkliste für neue Projekte / New Project Checklist

### GitHub
- [ ] Template verwendet / Used template
- [ ] Repository geklont / Cloned repository
- [ ] `.git` bereinigt (falls manuell) / Cleaned `.git` (if manual)
- [ ] Initial Commit erstellt / Created initial commit

### Supabase
- [ ] Projekt erstellt (eu-central-1) / Created project
- [ ] `.env` konfiguriert / Configured `.env`
- [ ] Supabase CLI verlinkt / Linked Supabase CLI
- [ ] Database Types generiert / Generated database types
- [ ] `.mcp.json` konfiguriert / Configured `.mcp.json`

### Vercel
- [ ] Repository importiert / Imported repository
- [ ] Environment Variables gesetzt / Set environment variables
- [ ] Domain konfiguriert (optional) / Configured domain

### Dokumentation
- [ ] CLAUDE.md angepasst / Customized CLAUDE.md
- [ ] README.md aktualisiert / Updated README.md
- [ ] docs/ Struktur geprüft / Checked docs/ structure

---

## Lokale Templates / Local Templates

Zusätzliche Templates für CLAUDE.md und Dokumentation befinden sich in:

```
~/Templates/dev/
├── claude-md/           # CLAUDE.md Vorlagen (minimal, standard, advanced)
├── docs-structure/      # Dokumentationsvorlagen
├── project-setup/       # Workflow & Checklisten
├── database/            # Migration Workflow, RLS Patterns
└── claude-code/         # Tools Reference
```

---

## Häufige Anpassungen / Common Customizations

### Port ändern / Change Port

In `vite.config.ts`:

```typescript
server: {
  port: 3000, // Statt 8080
}
```

### Tailwind Theme erweitern / Extend Tailwind Theme

In `src/index.css` CSS Variables anpassen:

```css
:root {
  --primary: 220 90% 56%;  /* Eigene Primärfarbe */
}
```

### Zusätzliche Dependencies

```bash
# Animationen
npm install framer-motion

# Date Handling
npm install date-fns

# Charts
npm install recharts
```

---

## Troubleshooting

### "Missing Supabase environment variables"

```bash
# .env Datei erstellen
cp .env.example .env
# Keys eintragen
```

### TypeScript Fehler nach Schema-Änderung

```bash
# Types neu generieren
npx supabase gen types typescript --project-id YOUR_REF > src/types/database.ts
```

### MCP Server verbindet nicht

1. Prüfe `.mcp.json` Konfiguration
2. Prüfe Access Token (nicht abgelaufen?)
3. Prüfe Project Ref (korrekt?)

---

## Lizenz / License

MIT

---

## Erstellt mit / Created with

Dieses Template wurde erstellt mit Claude Code und enthält Best Practices aus mehreren Produktionsprojekten.

This template was created with Claude Code and contains best practices from multiple production projects.
