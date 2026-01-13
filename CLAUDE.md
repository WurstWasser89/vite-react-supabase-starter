# CLAUDE.md

## Project: {{PROJECT_NAME}}

{{PROJECT_DESCRIPTION}}

**Stack:** {{TECH_STACK}}

---

## Commands

```bash
npm run dev              # Port {{PORT}}!
npm run build            # Production Build
npm run typecheck        # Zero 'any' allowed
npm run lint:fix         # ESLint mit Auto-Fix
npm test                 # Tests (85%+ Coverage Ziel)
npm run supabase:types   # Nach Schema-Änderungen
```

---

## Critical Rules / Kritische Regeln

### 1. Database Migration (5-Schritt - NIEMALS überspringen!)

```bash
supabase migration new <name>           # 1. Datei erstellen
# Idempotentes SQL schreiben (IF [NOT] EXISTS)  # 2. Datei editieren
supabase db push                         # 3. Anwenden
supabase db push --dry-run               # 4. Verifizieren: "up to date"
npm run supabase:types                   # 5. Types generieren
```

**NIEMALS `mcp__supabase__apply_migration` nutzen! Nur Bash.**

### 2. RLS auf jeder Tabelle / RLS on Every Table

```sql
ALTER TABLE t ENABLE ROW LEVEL SECURITY;
CREATE POLICY "company_isolation" ON t FOR ALL
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid()));
```

### 3. Service Layer Pattern

```typescript
// ❌ await supabase.from('items').select()
// ✅ await itemService.getItemsByProject(id)
```

### 4. Code Standards

- **Komponenten:** max 300 Zeilen
- **TypeScript:** zero `any`, nutze generierte Supabase Types
- **Imports:** `@/components/ui/button`, `@/services/item.service`
- **Docs:** nur in `docs/` Ordner, nie im Root

---

## Available Tools / Verfügbare Tools

### Skills (Slash Commands)

| Command | Verwendung / Use For |
|---------|---------------------|
| `/test` | Tests ausführen & Fehler beheben |
| `/build` | Build & Fehler beheben |
| `/commit` | Git Commit erstellen |
| `/fix` | Aktuellen Fehler analysieren & beheben |
| `/verify` | Best Practices, Effizienz, Sicherheit prüfen |

### Plugins

| Skill | Verwendung / Use For |
|-------|---------------------|
| `frontend-design` | Produktionsreife UI, vermeidet generische AI-Ästhetik |
| `feature-dev` | Geführte Feature-Entwicklung |

### Agents (via Task tool)

| Agent | Verwendung / Use For |
|-------|---------------------|
| `feature-dev:code-architect` | Feature-Architektur designen |
| `feature-dev:code-explorer` | Tiefe Codebase-Analyse |
| `feature-dev:code-reviewer` | Bug-Erkennung, Security Review |
| `Explore` | Schnelle Codebase-Exploration |

### MCP Servers

| Server | Key Tools |
|--------|-----------|
| `supabase_{{PROJECT_REF}}` | `list_tables`, `execute_sql` (nur SELECT!), `get_logs` |
| `context7` | `resolve-library-id` → `query-docs` (Library Docs) |
| `browser-tools` | `getConsoleErrors`, `takeScreenshot` |
| `perplexity` | `search`, `reason` (Web-Suche) |
| `vercel` | `getDeployments`, `getDeploymentEvents` |

---

## Best Practices

### React + TypeScript

```typescript
// Props mit expliziten Types
interface Props { items: Item[]; onSelect: (id: string) => void }

// Hooks mit Types
const [user, setUser] = useState<User | null>(null)

// Events
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {}

// any vermeiden - unknown + Type Guards
function isProject(x: unknown): x is Project { return x !== null && typeof x === 'object' && 'tasks' in x }
```

### TanStack Query

```typescript
// Stale Times
const STALE = { SHORT: 60_000, MEDIUM: 300_000, LONG: 1_800_000 }

// Prefetch bei Hover
onMouseEnter={() => queryClient.prefetchQuery({ queryKey: ['item', id], queryFn })}

// Optimistic Updates
useMutation({
  onMutate: async (data) => {
    await queryClient.cancelQueries(['items'])
    const prev = queryClient.getQueryData(['items'])
    queryClient.setQueryData(['items'], old => [...old, data])
    return { prev }
  },
  onError: (_, __, ctx) => queryClient.setQueryData(['items'], ctx.prev),
})
```

### Forms (Zod + React Hook Form)

```typescript
const schema = z.object({
  email: z.string().email('Ungültige E-Mail'),
  name: z.string().min(3, 'Mind. 3 Zeichen').max(200),
})
type Form = z.infer<typeof schema>

const { control, handleSubmit } = useForm<Form>({
  resolver: zodResolver(schema),
  mode: 'onChange',
})
```

---

## Architecture / Architektur

### State Management

- **Server State:** TanStack Query
- **Client State:** Zustand / React Context
- **Forms:** React Hook Form + Zod
- **Auth:** React Context

### Multi-Tenant

Alle Tabellen haben `company_id` + RLS Policies. Niemals Cross-Tenant Daten exponieren.

### File Structure / Ordnerstruktur

```
src/
├── components/
│   ├── ui/              # shadcn (npx shadcn@latest add)
│   ├── common/          # Shared Components
│   └── features/        # Feature-spezifische Komponenten
├── services/            # API Layer (nicht direkte Supabase Calls)
├── hooks/               # Custom Hooks
├── lib/                 # Utils
├── config/              # env.ts, constants.ts
└── types/               # TypeScript Types
```

---

## Quality Gates

- [ ] Zero TS Errors
- [ ] Zero ESLint Errors
- [ ] Tests bestanden (85%+ Coverage)
- [ ] RLS verifiziert (0 Cross-Tenant Leaks)
- [ ] Migration verifiziert (`db push --dry-run` clean)
- [ ] Bundle <500KB gzip
- [ ] Dashboard <1s, Suche <800ms

---

## Key Files / Wichtige Dateien

| Zweck / Purpose | Datei / File |
|-----------------|--------------|
| Environment | `src/config/env.ts` |
| Konstanten/Routes | `src/config/constants.ts` |
| Supabase Client | `src/lib/supabase.ts` |
| Generierte Types | `src/types/database.ts` |

---

## Gotchas

- Port {{PORT}} (nicht 5173)
- Types regenerieren nach Schema-Änderungen: `npm run supabase:types`
- RLS Deadlock Fix: `setTimeout(() => fetchUserRole(), 0)`
- Service Role Key: NIEMALS im Frontend
- Migrations: IMMER `IF [NOT] EXISTS`
- shadcn: Nie direkt editieren, nur via CLI
