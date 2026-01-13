# Entwicklung / Development

> Stand: {{DATE}} | Status: Final

**Entwicklungsrichtlinien und Konventionen.**

*Development guidelines and conventions.*

---

## Workflow

### Täglicher Ablauf / Daily Flow

1. `git pull` - Neueste Änderungen holen
2. `npm run dev` - Server starten
3. Feature entwickeln
4. `npm run typecheck && npm run lint` - Prüfen
5. `npm test` - Tests ausführen
6. `git commit` - Änderungen committen

### Feature Development

1. **Verstehen:** Codebase lesen, bestehende Patterns analysieren
2. **Planen:** Plan erstellen, Edge Cases bedenken
3. **Implementieren:** Code schreiben, Konventionen folgen
4. **Testen:** Unit Tests, manuelle Tests
5. **Review:** Code Review, Feedback einarbeiten
6. **Dokumentieren:** Docs updaten falls nötig

---

## Code Konventionen / Code Conventions

### TypeScript

```typescript
// ✅ Interfaces für Objekt-Shapes
interface User {
  id: string
  name: string
  email: string
}

// ✅ Types für Unions/Aliases
type Status = 'active' | 'inactive' | 'pending'

// ✅ Generierte Supabase Types nutzen
import type { Database } from '@/types/database'
type Item = Database['public']['Tables']['items']['Row']

// ❌ NIEMALS any
const data: any = {} // Verboten!

// ✅ Unknown + Type Guards
function isUser(x: unknown): x is User {
  return x !== null && typeof x === 'object' && 'id' in x
}
```

### React Components

```typescript
// ✅ Functional Components
interface Props {
  title: string
  onSave: (data: FormData) => void
}

export function MyComponent({ title, onSave }: Props) {
  return <div>{title}</div>
}

// ✅ Default Export für Pages
export default function DashboardPage() {
  return <Dashboard />
}

// ✅ Max 300 Zeilen pro Komponente
// Bei mehr: Aufteilen in kleinere Komponenten
```

### Dateinamen / File Names

| Typ | Beispiel |
|-----|----------|
| Components | `UserCard.tsx` (PascalCase) |
| Hooks | `useAuth.ts` (camelCase mit use-Prefix) |
| Services | `user.service.ts` (kebab-case mit .service) |
| Utils | `formatDate.ts` (camelCase) |
| Types | `database.ts` (camelCase) |
| Tests | `UserCard.test.tsx` (wie Komponente + .test) |

### Imports

```typescript
// ✅ Absolute Imports mit @/ Alias
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { userService } from '@/services/user.service'

// ❌ Keine relativen Deep-Imports
import { Button } from '../../../components/ui/button'
```

---

## Styling

### Tailwind CSS

```tsx
// ✅ Utility Classes
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">

// ✅ Responsive Design (Mobile First)
<div className="text-sm md:text-base lg:text-lg">

// ✅ Dark Mode
<div className="bg-white dark:bg-gray-900">

// ✅ clsx für bedingte Klassen
import { clsx } from 'clsx'

<div className={clsx(
  'base-class',
  isActive && 'active-class',
  variant === 'primary' && 'primary-variant'
)}>
```

### shadcn/ui

```bash
# Komponenten hinzufügen
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog

# ❌ NIEMALS src/components/ui/* direkt editieren!
# Stattdessen: Wrapper-Komponente erstellen
```

---

## State Management

### Server State (TanStack Query)

```typescript
// Query
const { data, isLoading, error } = useQuery({
  queryKey: ['items', { status: 'active' }],
  queryFn: () => itemService.getActiveItems(),
  staleTime: 5 * 60 * 1000,
})

// Mutation
const createMutation = useMutation({
  mutationFn: itemService.create,
  onSuccess: () => {
    queryClient.invalidateQueries(['items'])
    toast.success('Item erstellt')
  },
  onError: (error) => {
    toast.error('Fehler: ' + error.message)
  }
})

// Optimistic Update
const updateMutation = useMutation({
  mutationFn: itemService.update,
  onMutate: async (newItem) => {
    await queryClient.cancelQueries(['items'])
    const previous = queryClient.getQueryData(['items'])
    queryClient.setQueryData(['items'], (old) =>
      old.map(i => i.id === newItem.id ? newItem : i)
    )
    return { previous }
  },
  onError: (_, __, context) => {
    queryClient.setQueryData(['items'], context.previous)
  }
})
```

### Client State

```typescript
// Zustand Store
import { create } from 'zustand'

interface UIStore {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen }))
}))

// Verwendung
const sidebarOpen = useUIStore((s) => s.sidebarOpen)
```

---

## Forms

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Schema
const schema = z.object({
  name: z.string().min(3, 'Mind. 3 Zeichen'),
  email: z.string().email('Ungültige E-Mail'),
  role: z.enum(['user', 'admin']),
})

type FormData = z.infer<typeof schema>

// Component
function UserForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', role: 'user' }
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('name')} />
      {errors.name && <span className="text-red-500">{errors.name.message}</span>}

      <Input {...register('email')} type="email" />
      {errors.email && <span className="text-red-500">{errors.email.message}</span>}

      <Button type="submit">Speichern</Button>
    </form>
  )
}
```

---

## Error Handling

```typescript
// Service Layer
async function getItems() {
  const { data, error } = await supabase
    .from('items')
    .select('*')

  if (error) {
    console.error('getItems error:', error)
    throw new Error('Items konnten nicht geladen werden')
  }

  return data
}

// Component
const { data, error, isLoading } = useQuery({
  queryKey: ['items'],
  queryFn: getItems,
})

if (isLoading) return <Spinner />
if (error) return <ErrorMessage message={error.message} />
return <ItemList items={data} />
```

---

## Git Workflow

### Commit Messages

```bash
# Format: type(scope): message

feat(auth): add Google OAuth login
fix(items): resolve infinite scroll bug
docs(readme): update installation steps
refactor(api): extract service layer
test(users): add unit tests for user service
chore(deps): update dependencies
```

### Branches

```bash
# Feature
git checkout -b feature/user-settings

# Bugfix
git checkout -b fix/login-error

# Hotfix (direkt auf main)
git checkout -b hotfix/critical-bug
```

---

## Testing

Siehe [07-TESTING.md](./07-TESTING.md) für Details.

```bash
# Unit Tests
npm test

# Mit Coverage
npm run test:coverage

# E2E Tests
npm run test:e2e
```

---

## Performance

### Do's

- `React.lazy()` für Route Splitting
- `useMemo` / `useCallback` für teure Berechnungen
- `React.memo` für pure Components
- Virtualisierung für lange Listen
- Bilder optimieren (WebP, Lazy Loading)

### Don'ts

- Keine Inline Functions in JSX (bei Performance-kritischen Components)
- Keine neuen Objekte/Arrays bei jedem Render
- Keine unnötigen Re-Renders durch falsche Keys

---

## Debugging

```typescript
// Browser Console
console.log('Debug:', { data, error })

// React DevTools
// TanStack Query DevTools
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// Supabase Logs
// MCP: get_logs mit service="postgres"
```

---

*Befolge diese Konventionen für konsistenten, wartbaren Code.*

*Follow these conventions for consistent, maintainable code.*
