# Datenbank / Database

> Stand: {{DATE}} | Status: Final

**Datenbankschema, Migrations und RLS Policies.**

*Database schema, migrations, and RLS policies.*

---

## Übersicht / Overview

- **Datenbank:** PostgreSQL (Supabase)
- **ORM:** Direkte Supabase Client Queries
- **Migrations:** Supabase CLI
- **Sicherheit:** Row Level Security (RLS)

---

## Schema Diagram

```
┌─────────────────┐     ┌─────────────────┐
│    auth.users   │     │    profiles     │
├─────────────────┤     ├─────────────────┤
│ id (PK)         │◄───►│ id (PK, FK)     │
│ email           │     │ full_name       │
│ created_at      │     │ avatar_url      │
└─────────────────┘     │ role            │
                        │ created_at      │
                        └─────────────────┘
                               │
                               │ 1:n
                               ▼
                        ┌─────────────────┐
                        │     items       │
                        ├─────────────────┤
                        │ id (PK)         │
                        │ user_id (FK)    │
                        │ title           │
                        │ status          │
                        │ created_at      │
                        └─────────────────┘
```

---

## Tabellen / Tables

### Core Tables

| Tabelle | Beschreibung / Description | RLS |
|---------|---------------------------|-----|
| `profiles` | Benutzerprofile (extends auth.users) | ✅ |
| `items` | Hauptdaten-Tabelle | ✅ |
| `settings` | Anwendungs-Einstellungen | ✅ |

### Support Tables

| Tabelle | Beschreibung / Description | RLS |
|---------|---------------------------|-----|
| `audit_logs` | Änderungshistorie | ✅ |
| `file_uploads` | Datei-Metadaten | ✅ |

---

## Tabellen-Details / Table Details

### profiles

```sql
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  avatar_url text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);
```

### items

```sql
CREATE TABLE public.items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Index
CREATE INDEX idx_items_user_id ON public.items(user_id);
CREATE INDEX idx_items_status ON public.items(status);

-- RLS
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own items"
  ON public.items FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own items"
  ON public.items FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own items"
  ON public.items FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete own items"
  ON public.items FOR DELETE
  USING (user_id = auth.uid());
```

---

## RLS Policies

### Patterns

**User Isolation (Benutzer sieht nur eigene Daten):**
```sql
CREATE POLICY "user_isolation" ON public.items
  FOR ALL USING (user_id = auth.uid());
```

**Company Isolation (Multi-Tenant):**
```sql
CREATE POLICY "company_isolation" ON public.items
  FOR ALL USING (
    company_id IN (
      SELECT company_id FROM profiles WHERE id = auth.uid()
    )
  );
```

**Public Read (Öffentlich lesbar):**
```sql
CREATE POLICY "public_read" ON public.items
  FOR SELECT USING (status = 'active' AND is_public = true);
```

**Admin Full Access:**
```sql
CREATE POLICY "admin_full_access" ON public.items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

---

## Migration Workflow

**IMMER den 5-Schritt Prozess befolgen!**

Siehe [MIGRATION-WORKFLOW.md](../database/MIGRATION-WORKFLOW.md) für Details.

```bash
# 1. Erstellen
supabase migration new add_new_table

# 2. SQL schreiben (idempotent!)

# 3. Anwenden
supabase db push

# 4. Verifizieren
supabase db push --dry-run

# 5. Committen
git add supabase/migrations/
git commit -m "feat(db): add new table"
```

---

## TypeScript Types

```bash
# Types generieren
npx supabase gen types typescript --project-id <ref> > src/types/database.ts
```

**Verwendung:**
```typescript
import type { Database } from '@/types/database'

type Item = Database['public']['Tables']['items']['Row']
type NewItem = Database['public']['Tables']['items']['Insert']
type UpdateItem = Database['public']['Tables']['items']['Update']
```

---

## Queries

### Select

```typescript
// Alle Items des Users
const { data, error } = await supabase
  .from('items')
  .select('*')
  .eq('status', 'active')
  .order('created_at', { ascending: false })

// Mit Joins
const { data, error } = await supabase
  .from('items')
  .select(`
    *,
    user:profiles(id, full_name, avatar_url)
  `)
```

### Insert

```typescript
const { data, error } = await supabase
  .from('items')
  .insert({
    title: 'New Item',
    user_id: user.id,
  })
  .select()
  .single()
```

### Update

```typescript
const { data, error } = await supabase
  .from('items')
  .update({ title: 'Updated Title' })
  .eq('id', itemId)
  .select()
  .single()
```

### Delete

```typescript
const { error } = await supabase
  .from('items')
  .delete()
  .eq('id', itemId)
```

---

## Indexes

```sql
-- Standard-Indexes die oft benötigt werden
CREATE INDEX IF NOT EXISTS idx_items_user_id ON public.items(user_id);
CREATE INDEX IF NOT EXISTS idx_items_status ON public.items(status);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON public.items(created_at DESC);

-- Composite Index für häufige Queries
CREATE INDEX IF NOT EXISTS idx_items_user_status
  ON public.items(user_id, status);
```

---

## Troubleshooting

### RLS blockiert Zugriff

```sql
-- Policies prüfen
SELECT * FROM pg_policies WHERE tablename = 'items';

-- Temporär deaktivieren (nur zum Debuggen!)
ALTER TABLE public.items DISABLE ROW LEVEL SECURITY;
-- NICHT VERGESSEN: Wieder aktivieren!
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
```

### Slow Queries

```sql
-- Erklären
EXPLAIN ANALYZE SELECT * FROM items WHERE status = 'active';

-- Missing Index?
CREATE INDEX idx_items_status ON public.items(status);
```

---

*Alle Tabellen haben RLS aktiviert. Policies regeln den Zugriff.*

*All tables have RLS enabled. Policies control access.*
