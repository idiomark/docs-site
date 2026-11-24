---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

GitHub-Adapter für das Idiomark-System (Personality Compression Protocol). Dieser Adapter extrahiert persönlichkeitsrelevante Daten aus GitHub-Profilen, einschließlich Commits, Issues, Pull Requests, Kommentaren und Discussions.

## Installation

```bash
npm install @idiomark/adapter-github
```

## Authentifizierung

Sie benötigen einen GitHub-Personal-Access-Token, um diesen Adapter zu verwenden. Erstellen Sie einen unter: https://github.com/settings/tokens

**Erforderliche Scopes:**
- `public_repo` – für den Zugriff auf öffentliche Repositories
- `read:org` – für den Zugriff auf Organisations-Repositories

## Verwendung

### Grundlegende Verwendung

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### Erweiterte Verwendung

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: wird aus dem Token ermittelt
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### Bestimmte Datentypen abrufen

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## Datenquellen

Der Adapter extrahiert Persönlichkeitssignale aus mehreren Quellen:

### 1. Benutzerprofil
- Bio und Standort
- Unternehmen und Blog
- Erstellungsdatum des Kontos
- öffentliche Aktivitätsstatistiken (Follower, Repositories usw.)

### 2. Commits
- Commit-Nachrichten (verraten den Kommunikationsstil)
- Commit-Frequenz
- Repository-Kontext (Sprache, Domäne)
- Code-Review-Muster (über Commit-Kommentare)

### 3. Issues
- Issue-Titel und -Beschreibungen
- wie Nutzer Probleme formulieren
- verwendete technische Sprache
- Kollaborationsmuster (Labels, Reaktionen)

### 4. Pull Requests
- PR-Beschreibungen
- Code-Review-Ansatz
- technische Entscheidungsfindung
- Kollaborationsstil

### 5. Kommentare
- Kommunikation in Code Reviews
- technische Erklärungen
- Ton und Stil in Diskussionen
- Interaktionsmuster

### 6. Discussions (falls verfügbar)
- Community-Engagement
- Führungs­muster
- Wissensaustausch

## Erkannte Persönlichkeitssignale

Der Adapter erfasst diese persönlichkeitsrelevanten Signale:

### Kommunikationsstil
- technische gegenüber umgangssprachlicher Sprache
- Direktheit in Code-Review-Kommentaren
- Verwendung von Emojis in Nachrichten
- Frage-gegenüber-Aussage-Muster

### Technische Domänen
- Programmiersprachen (aus Repositories)
- Frameworks und Tools (aus Code/Commits)
- Expertise-Bereiche (aus Issues/PRs)

### Kollaborationsmuster
- wie Feedback gegeben wird
- Reaktion auf Kritik
- Führung in Diskussionen
- Mentoring-Verhalten

### Arbeitsmuster
- Commit-Frequenz und -Zeitpunkt
- Detailliertheitsgrad von PR-Beschreibungen
- Stil beim Melden von Issues
- Präferenzen bei der Code-Organisation

## Ratenbegrenzung

Der Adapter behandelt GitHub-API-Rate-Limits automatisch:

**Unauthentifiziert:**
- Core API: 60 Anfragen/Stunde
- Search API: 10 Anfragen/Minute

**Authentifiziert:**
- Core API: 5.000 Anfragen/Stunde
- Search API: 30 Anfragen/Minute

Der Adapter wartet bei Bedarf automatisch auf das Zurücksetzen der Rate Limits. Ziehen Sie die Verwendung eines Tokens in Betracht, um bessere Limits zu erhalten.

## Fehlerbehandlung

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### Private Profile

Wenn ein Nutzer ein privates Profil hat oder der Token nicht über die nötigen Berechtigungen verfügt, wird der Adapter:
- `null` für Profildaten zurückgeben
- private Repositories überspringen
- mit dem Abrufen öffentlicher Daten fortfahren

## Ausgabeformat

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## API-Einschränkungen

1. **Commit-Verlauf**: auf zugängliche Repositories des Nutzers beschränkt. Private Repositories erfordern passende Token-Scopes.

2. **Discussions**: nur verfügbar, wenn Repositories GitHub Discussions aktiviert haben.

3. **Search API**: manche erweiterten Suchanfragen liefern aufgrund des Such-Rankings von GitHub nicht alle Ergebnisse.

4. **Private Profile**: für Nutzer mit strengen Privatsphäre-Einstellungen sind nur begrenzte Daten verfügbar.

5. **Historische Daten**: sehr alte Commits oder Aktivitäten sind über die API ggf. nicht zugänglich.

## Beispiele

### Vollständiges Persönlichkeitsprofil extrahieren

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### Entwicklerstile vergleichen

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## Mitwirken

Beiträge sind willkommen! Richtlinien finden Sie im Haupt-Repository von Idiomark.

## Lizenz

BUSL 1.1

## Links

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
