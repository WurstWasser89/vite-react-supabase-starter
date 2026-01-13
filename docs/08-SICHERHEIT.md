# Sicherheit / Security

> Stand: {{DATE}} | Status: Final

**Sicherheitskonzept und Best Practices.**

*Security concept and best practices.*

---

## Übersicht / Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                           │
├─────────────────────────────────────────────────────────────┤
│  1. Frontend │ Input Validation, XSS Prevention             │
│  2. API      │ Authentication, Rate Limiting                │
│  3. Database │ RLS, Parameterized Queries                   │
│  4. Secrets  │ Environment Variables, Vault                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Authentifizierung / Authentication

### Supabase Auth

```typescript
// Login
await supabase.auth.signInWithPassword({ email, password })

// OAuth
await supabase.auth.signInWithOAuth({ provider: 'google' })

// Logout
await supabase.auth.signOut()

// Session prüfen
const { data: { session } } = await supabase.auth.getSession()
```

### JWT Tokens

- Access Token: Kurze Lebensdauer (1h)
- Refresh Token: Längere Lebensdauer (7d)
- Automatische Erneuerung durch Supabase Client

### Session Management

```typescript
// Auth State Listener
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_OUT') {
    // Redirect to login
  }
})
```

---

## Row Level Security (RLS)

### Grundprinzip

```sql
-- IMMER aktivieren
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

-- Keine Policy = Kein Zugriff (sicher by default)
```

### Patterns

**User kann nur eigene Daten sehen:**
```sql
CREATE POLICY "user_isolation" ON public.items
  FOR ALL USING (user_id = auth.uid());
```

**Admin hat vollen Zugriff:**
```sql
CREATE POLICY "admin_access" ON public.items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );
```

**Öffentlich lesbar:**
```sql
CREATE POLICY "public_read" ON public.items
  FOR SELECT USING (is_public = true);
```

### Testen

```sql
-- Als User testen
SET request.jwt.claims TO '{"sub": "user-uuid-here"}';
SELECT * FROM items; -- Sollte nur eigene Items zeigen

-- Als Anon testen
SET request.jwt.claims TO '{}';
SELECT * FROM items; -- Sollte leer sein (oder nur public)
```

---

## Input Validation

### Frontend (Zod)

```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().max(200).regex(/^[a-zA-Z\s]+$/),
})

// Validieren
const result = schema.safeParse(input)
if (!result.success) {
  // Fehler behandeln
}
```

### Backend (Edge Functions)

```typescript
// Deno Edge Function
import { z } from 'zod'

const schema = z.object({
  message: z.string().max(1000),
})

const body = await req.json()
const result = schema.safeParse(body)

if (!result.success) {
  return new Response(JSON.stringify({ error: result.error }), {
    status: 400,
  })
}
```

---

## XSS Prevention

### React (automatisch)

```tsx
// ✅ React escaped automatisch
<div>{userInput}</div>

// ❌ GEFÄHRLICH: dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

### Bei Markdown/HTML

```typescript
import DOMPurify from 'dompurify'

// HTML sanitizen vor Rendering
const clean = DOMPurify.sanitize(userHtml)
```

---

## Secrets Management

### Environment Variables

```bash
# .env (NIEMALS committen!)
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# .gitignore
.env
.env.local
.env.*.local
```

### Edge Function Secrets

```bash
# Setzen
supabase secrets set API_KEY=sk-xxx

# Im Code
const apiKey = Deno.env.get('API_KEY')
```

### Was gehört wohin?

| Secret | Speicherort |
|--------|-------------|
| Supabase Anon Key | `.env` (öffentlich okay) |
| Supabase Service Role Key | **NUR** Edge Functions |
| API Keys (OpenRouter, etc.) | Supabase Secrets |
| Admin Passwort | `.env` (optional) |

---

## API Security

### Rate Limiting

```typescript
// Supabase Edge Function mit Rate Limiting
import { rateLimit } from './utils/rate-limit'

export default async function handler(req: Request) {
  const ip = req.headers.get('x-forwarded-for')

  if (!rateLimit.check(ip)) {
    return new Response('Too many requests', { status: 429 })
  }

  // ... handler logic
}
```

### CORS

```typescript
// Vite config (Development)
server: {
  cors: true
}

// Vercel (Production) - vercel.json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "https://yourdomain.com" }
      ]
    }
  ]
}
```

---

## Checkliste / Checklist

### Vor jedem Deployment

- [ ] RLS auf allen Tabellen aktiviert
- [ ] Alle Policies getestet
- [ ] Keine Secrets im Code
- [ ] `.env` nicht committed
- [ ] Input-Validierung vorhanden
- [ ] Service Role Key nicht im Frontend

### Regelmäßig

- [ ] Dependencies aktualisieren (`npm audit`)
- [ ] Supabase Dashboard auf Anomalien prüfen
- [ ] Logs auf Fehler prüfen
- [ ] Backup-Strategie verifizieren

---

## Incident Response

### Bei Datenleck

1. Sofort Zugang sperren (RLS Policies verschärfen)
2. Logs sichern
3. Betroffene informieren
4. Ursache analysieren
5. Fix implementieren und deployen

### Bei kompromittiertem Secret

1. Secret sofort rotieren
2. Neue Secrets setzen
3. Alte Tokens invalidieren
4. Logs prüfen für unauthorized access

---

## GDPR / DSGVO

### Datenminimierung

- Nur notwendige Daten speichern
- Löschkonzept implementieren

### Nutzerrechte

- Export-Funktion (JSON/CSV)
- Account-Löschung
- Daten-Einsicht

### Dokumentation

- Datenschutzerklärung
- Cookie-Banner (falls Cookies)
- Auftragsverarbeitungsvertrag (mit Supabase)

---

*Sicherheit ist kein Feature, sondern eine Grundlage.*

*Security is not a feature, but a foundation.*
