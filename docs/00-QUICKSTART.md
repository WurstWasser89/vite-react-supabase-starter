# Quickstart

> Stand: {{DATE}} | Status: Final

**In 5 Minuten zur laufenden Entwicklungsumgebung.**

*Get a running development environment in 5 minutes.*

---

## Voraussetzungen / Prerequisites

- Node.js 20+ ([nodejs.org](https://nodejs.org))
- Git ([git-scm.com](https://git-scm.com))
- VS Code (empfohlen / recommended)
- Supabase Account ([supabase.com](https://supabase.com))

---

## 1. Repository klonen / Clone Repository

```bash
git clone {{GITHUB_REPO}}
cd {{PROJECT_NAME}}
```

---

## 2. Dependencies installieren / Install Dependencies

```bash
npm install
```

---

## 3. Environment konfigurieren / Configure Environment

```bash
# .env erstellen
cp .env.example .env
```

**Werte ausfüllen / Fill in values:**

```bash
# Supabase (aus Dashboard: Settings → API)
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# App
VITE_SITE_URL=http://localhost:{{PORT}}
```

---

## 4. Entwicklungsserver starten / Start Dev Server

```bash
npm run dev
```

**Öffne / Open:** http://localhost:{{PORT}}

---

## 5. Fertig! / Done!

Du siehst jetzt die Anwendung. / You should now see the application.

---

## Nächste Schritte / Next Steps

| Aktion | Befehl / Command |
|--------|-----------------|
| Tests ausführen | `npm test` |
| Build erstellen | `npm run build` |
| Linting | `npm run lint` |
| TypeScript Check | `npm run typecheck` |

---

## Wichtige Commands

```bash
npm run dev          # Entwicklungsserver (Port {{PORT}})
npm run build        # Production Build
npm run lint         # ESLint Check
npm run typecheck    # TypeScript Check
npm test             # Tests ausführen
```

---

## Hilfe / Help

- **Projekt-Docs:** `docs/` Ordner
- **CLAUDE.md:** Projekt-Konventionen für AI-Assistenten
- **README.md:** Projekt-Übersicht

---

## Troubleshooting

### Port bereits belegt / Port in Use

```bash
# Prozess finden und beenden
lsof -i :{{PORT}}
kill -9 <PID>
```

### Node Version falsch / Wrong Node Version

```bash
# Mit nvm
nvm use 20
```

### Dependencies veraltet / Outdated Dependencies

```bash
npm update
```

---

*Bei weiteren Problemen: Issue erstellen oder Team kontaktieren.*

*For more issues: Create an issue or contact the team.*
