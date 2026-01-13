export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">
          Vite + React + Supabase Starter
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Ein modernes Template für React-Anwendungen mit Supabase Backend.
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-left">
          <div className="p-6 rounded-lg border bg-card">
            <h2 className="font-semibold mb-2">Schnellstart</h2>
            <ol className="text-sm text-muted-foreground space-y-1">
              <li>1. .env.example → .env kopieren</li>
              <li>2. Supabase Keys eintragen</li>
              <li>3. npm run dev</li>
            </ol>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <h2 className="font-semibold mb-2">Enthält</h2>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>✓ React 19 + TypeScript</li>
              <li>✓ Tailwind CSS 4</li>
              <li>✓ Supabase Client</li>
              <li>✓ TanStack Query</li>
              <li>✓ React Router</li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Siehe <code className="px-1 py-0.5 rounded bg-muted">CLAUDE.md</code> für
          Entwicklungsrichtlinien.
        </p>
      </div>
    </div>
  )
}
