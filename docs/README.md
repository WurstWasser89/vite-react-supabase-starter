# Projekt-Dokumentation / Project Documentation

> Stand: {{DATE}} | Status: In Entwicklung

**Navigation durch die Projektdokumentation.**

*Navigation through the project documentation.*

---

## Schnellzugriff / Quick Access

| Dokument | Beschreibung / Description |
|----------|---------------------------|
| [00-QUICKSTART](./00-QUICKSTART.md) | 5-Minuten Setup / 5-minute setup |
| [01-UEBERSICHT](./01-UEBERSICHT.md) | Projektübersicht / Project overview |
| [02-ARCHITEKTUR](./02-ARCHITEKTUR.md) | Technische Architektur / Technical architecture |
| [03-ENTWICKLUNG](./03-ENTWICKLUNG.md) | Entwicklungsrichtlinien / Development guidelines |
| [04-DATENBANK](./04-DATENBANK.md) | Datenbankschema / Database schema |
| [05-DEPLOYMENT](./05-DEPLOYMENT.md) | Deployment-Prozess / Deployment process |
| [06-BETRIEB](./06-BETRIEB.md) | Täglicher Betrieb / Daily operations |
| [07-TESTING](./07-TESTING.md) | Testing-Strategie / Testing strategy |
| [08-SICHERHEIT](./08-SICHERHEIT.md) | Sicherheitskonzept / Security concept |

---

## Nach Rolle / By Role

### Entwickler / Developer

1. [00-QUICKSTART](./00-QUICKSTART.md) - Starten
2. [03-ENTWICKLUNG](./03-ENTWICKLUNG.md) - Konventionen
3. [04-DATENBANK](./04-DATENBANK.md) - Schema & Migrations
4. [07-TESTING](./07-TESTING.md) - Tests schreiben

### DevOps

1. [05-DEPLOYMENT](./05-DEPLOYMENT.md) - CI/CD
2. [06-BETRIEB](./06-BETRIEB.md) - Monitoring
3. [08-SICHERHEIT](./08-SICHERHEIT.md) - Security

### Projekt-Manager

1. [01-UEBERSICHT](./01-UEBERSICHT.md) - Was ist das Projekt?
2. [02-ARCHITEKTUR](./02-ARCHITEKTUR.md) - Wie ist es aufgebaut?

---

## Zusätzliche Docs / Additional Docs

| Ordner | Inhalt / Content |
|--------|-----------------|
| `archive/` | Historische Dokumente |
| `features/` | Feature-Dokumentation (falls vorhanden) |
| `api/` | API-Dokumentation (falls vorhanden) |

---

## Konventionen / Conventions

### Dateinamen / File Names

- Nummeriert: `00-`, `01-`, `02-`, etc.
- Lowercase mit Bindestrichen
- Deutsch: `-uebersicht`, `-entwicklung`
- Oder Englisch: `-overview`, `-development`

### Dokument-Header

```markdown
# Dokumenttitel

> Stand: Januar 2026 | Status: Draft/In Entwicklung/Final

**Kurzbeschreibung.**

*Short description.*
```

### Status-Werte / Status Values

| Status | Bedeutung / Meaning |
|--------|---------------------|
| Draft | Entwurf, unvollständig |
| In Entwicklung | Aktiv bearbeitet |
| Review | Zur Überprüfung |
| Final | Abgeschlossen, aktuell |
| Archiviert | Nicht mehr aktuell |

---

*Zuletzt aktualisiert: {{DATE}}*
