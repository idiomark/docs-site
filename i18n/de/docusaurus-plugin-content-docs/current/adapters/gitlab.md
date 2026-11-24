---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

GitLab-Adapter für die Idiomark-Extraktion.

## Funktionen

- **Benutzerprofil**: ruft Profilinformationen ab, einschließlich Bio, Standort, Organisation, Jobtitel
- **Commits**: Commit-Verlauf aus den Projekten des Nutzers
- **Issues**: vom Nutzer erstellte Issues
- **Merge Requests**: vom Nutzer erstellte Merge Requests (PRs)
- **Kommentare**: Notizen und Kommentare zu Issues und Merge Requests
- **Snippets**: vom Nutzer erstellte Code-Snippets

## Authentifizierung

Verwendet Bearer-Token-Authentifizierung mit einem Personal Access Token.

### GitLab-Personal-Access-Token erhalten

1. Gehen Sie zu den GitLab-Einstellungen -> Access Tokens
2. Erstellen Sie einen Token mit den Scopes `read_user`, `read_api`, `read_repository`
3. Verwenden Sie den Token im Adapter-Konstruktor

## Rate Limits

- **Anfragen**: 2000 pro Minute für authentifizierte Nutzer
- **Dokumentation**: https://docs.gitlab.com/ee/api/rest/

Der Adapter behandelt die Ratenbegrenzung automatisch durch:
- Zählen der Anfragen in einem gleitenden Fenster
- Warten auf das Zurücksetzen bei Annäherung an das Limit (90 %-Schwelle)
- Zurücksetzen der Zähler nach jedem Minutenfenster

## Verwendung

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Optional, Standard ist gitlab.com
})

// Authentifizieren
const authenticated = await adapter.authenticate()

// Daten abrufen
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Rohtext für die Analyse extrahieren
const result = await adapter.extractRawText({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | Profilinformationen des Nutzers |
| `commit` | Git-Commits mit Nachrichten |
| `issue` | Issues mit Beschreibungen und Labels |
| `merge_request` | Merge Requests mit Diskussionen |
| `comment` | Notizen und Kommentare zu Issues/MRs |
| `snippet` | Code-Snippets |

## Selbst gehostete GitLab-Instanzen

Geben Sie für selbst gehostete GitLab-Instanzen die Instanz-URL an:

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## API-Methoden

- `authenticate()` – authentifiziert und ruft das Nutzerprofil ab
- `fetchData(options)` – ruft alle relevanten Daten für die Persönlichkeitsanalyse ab
- `fetchUserProfile()` – ruft Profilinformationen des Nutzers ab
- `fetchCommits(options)` – ruft Commits aus den Projekten des Nutzers ab
- `fetchIssues(options)` – ruft vom Nutzer erstellte Issues ab
- `fetchMergeRequests(options)` – ruft vom Nutzer erstellte Merge Requests ab
- `fetchComments(options)` – ruft Kommentare zu Issues und MRs ab
- `fetchSnippets(options)` – ruft Code-Snippets ab
- `extractRawText(options)` – extrahiert Rohtextinhalte für die Analyse
- `healthCheck()` – prüft Adapter-Gesundheit und Latenz
- `reset()` – setzt gecachte Daten zurück
- `dispose()` – gibt Ressourcen frei

## Lizenz

BUSL 1.1
