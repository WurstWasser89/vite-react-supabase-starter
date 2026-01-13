# Architektur / Architecture

> Stand: {{DATE}} | Status: Final

**Technische Architektur und Systemdesign.**

*Technical architecture and system design.*

---

## Übersicht / Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   React     │  │  TanStack   │  │     shadcn/ui       │  │
│  │   Router    │  │   Query     │  │     Tailwind        │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        Supabase                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  PostgreSQL │  │    Auth     │  │      Storage        │  │
│  │   + RLS     │  │   (JWT)     │  │     (Buckets)       │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│  ┌─────────────┐  ┌─────────────────────────────────────┐   │
│  │   Realtime  │  │         Edge Functions              │   │
│  │  (WebSocket)│  │     (Deno, AI, Webhooks)            │   │
│  └─────────────┘  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Externe Services                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  OpenRouter │  │   Resend    │  │      Stripe         │  │
│  │    (AI)     │  │   (Email)   │  │    (Payments)       │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

### Frontend

| Technologie | Version | Zweck / Purpose |
|-------------|---------|-----------------|
| React | {{REACT_VERSION}} | UI Framework |
| TypeScript | 5.x | Type Safety |
| Vite | 6.x | Build Tool, Dev Server |
| Tailwind CSS | 4.x | Styling |
| shadcn/ui | - | UI Components |
| TanStack Query | 5.x | Server State Management |
| React Hook Form | 7.x | Form Handling |
| Zod | 3.x | Schema Validation |

### Backend (Supabase)

| Komponente | Zweck / Purpose |
|------------|-----------------|
| PostgreSQL | Datenbank mit RLS |
| Auth | Authentication (Email, OAuth) |
| Storage | File Storage (Buckets) |
| Edge Functions | Serverless Functions (Deno) |
| Realtime | WebSocket Subscriptions |

### Hosting

| Service | Zweck / Purpose |
|---------|-----------------|
| Vercel | Frontend Hosting, CDN |
| Supabase | Backend, Database |

---

## Ordnerstruktur / Folder Structure

```
{{PROJECT_NAME}}/
├── public/                  # Statische Assets
├── src/
│   ├── components/          # React Komponenten
│   │   ├── ui/             # shadcn/ui (nicht editieren!)
│   │   ├── common/         # Shared Components
│   │   ├── layout/         # Layout (Header, Footer, etc.)
│   │   └── features/       # Feature-spezifische Komponenten
│   ├── pages/              # Route Pages
│   │   ├── admin/          # Admin-Bereich
│   │   └── ...             # Öffentliche Seiten
│   ├── hooks/              # Custom Hooks
│   ├── services/           # API/Service Layer
│   ├── lib/                # Utilities
│   │   └── supabase.ts     # Supabase Client
│   ├── config/             # Konfiguration
│   │   ├── env.ts          # Environment Variables
│   │   └── constants.ts    # Konstanten, Routes
│   ├── types/              # TypeScript Types
│   │   └── database.ts     # Supabase Generated Types
│   ├── contexts/           # React Contexts
│   ├── App.tsx             # Root Component, Router
│   ├── main.tsx            # Entry Point
│   └── index.css           # Global Styles
├── supabase/
│   ├── migrations/         # Database Migrations
│   └── functions/          # Edge Functions
├── docs/                   # Dokumentation
├── tests/                  # Tests
├── .env.example            # Environment Template
├── CLAUDE.md               # AI Assistant Instructions
└── README.md               # Project Overview
```

---

## State Management

### Server State (TanStack Query)

```typescript
// Daten vom Server
const { data, isLoading, error } = useQuery({
  queryKey: ['items', filters],
  queryFn: () => itemService.getItems(filters),
  staleTime: 5 * 60 * 1000, // 5 Minuten
})

// Mutationen
const mutation = useMutation({
  mutationFn: itemService.createItem,
  onSuccess: () => {
    queryClient.invalidateQueries(['items'])
  }
})
```

### Client State

**Option A: React Context** (für einfache globale State)
```typescript
const ThemeContext = createContext<ThemeContextType | null>(null)
```

**Option B: Zustand** (für komplexere State)
```typescript
const useStore = create<Store>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 }))
}))
```

### Form State (React Hook Form)

```typescript
const { control, handleSubmit } = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: { name: '' }
})
```

---

## Datenfluss / Data Flow

```
User Action
    │
    ▼
React Component
    │
    ├─► TanStack Query (Server State)
    │       │
    │       ▼
    │   Service Layer (src/services/)
    │       │
    │       ▼
    │   Supabase Client
    │       │
    │       ▼
    │   Supabase (RLS Check → PostgreSQL)
    │
    └─► Zustand/Context (Client State)
```

---

## Authentifizierung / Authentication

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Login     │────▶│  Supabase   │────▶│    JWT      │
│   Form      │     │    Auth     │     │   Token     │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                    ┌─────────────────────────┘
                    ▼
┌─────────────────────────────────────────────────────────┐
│                   Jeder API Request                      │
│  Authorization: Bearer <JWT>                             │
│                                                          │
│  Supabase prüft Token → RLS Policies → Daten            │
└─────────────────────────────────────────────────────────┘
```

### Auth Pattern im Code

```typescript
// Hook
const { user, session, isLoading } = useAuth()

// Protected Route
<ProtectedRoute allowedRoles={['admin']}>
  <AdminDashboard />
</ProtectedRoute>

// RLS in Supabase
CREATE POLICY "Users can read own data"
  ON public.items FOR SELECT
  USING (user_id = auth.uid());
```

---

## Code Splitting

### Route-basiert / Route-based

```typescript
// Lazy Loading für Admin-Bereich
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'))

<Suspense fallback={<Loading />}>
  <AdminDashboard />
</Suspense>
```

### Vite Config (Manual Chunks)

```typescript
// vite.config.ts
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        vendor: ['react', 'react-dom'],
        supabase: ['@supabase/supabase-js'],
        ui: ['lucide-react', 'clsx'],
      }
    }
  }
}
```

---

## Performance-Ziele / Performance Targets

| Metrik | Ziel / Target |
|--------|---------------|
| Bundle Size (gzip) | < 500 KB |
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 3s |
| Lighthouse Score | > 90 |

---

## Sicherheit / Security

Siehe [08-SICHERHEIT.md](./08-SICHERHEIT.md) für Details.

**Kernprinzipien / Core Principles:**
- RLS auf allen Tabellen
- Service Role Key NIE im Frontend
- Input-Validierung (Zod)
- HTTPS Only

---

*Diese Architektur ist für Skalierbarkeit und Wartbarkeit optimiert.*

*This architecture is optimized for scalability and maintainability.*
