# IdiomarkD v2 - Evolutionsmuster (Zukunftarbeiten)

**Status:** Geplant - Nicht implementiert

Dieses Dokument beschreibt die geplanten v2-Funktionen zur Analyse der Code-**Evolution** über die Zeit mittels Git-Historie.

---

## v1 vs. v2

| Funktion | v1 (aktuell) | v2 (geplant) |
|---------|--------------|-------------|
| **Eingabe** | Statische Codedateien | Git-Historie, Commits, PRs |
| **Analyse** | Wie du Code schreibst | Wie du Code änderst |
| **Metriken** | Funktionslänge, Benennung | Churn, PR-Größe, Reaktionszeit |
| **Anwendungsfall** | Verhaltensprofil | Evolutionsmuster |

---

## Geplante Funktionen

### 1. Commit-Mustererkennung

Wie ein Entwickler seine Commits über die Zeit strukturiert.

**Metriken:**
- **Iterativ vs. Big-Bang** - Kleine inkrementelle vs. monolithische Commits
- **Commit-Frequenz** - Commits pro Tag/Woche
- **Tageszeit-Muster** - Wann committen sie?
- **Nachrichtenstil** - Beschreibende vs. knappe Commit-Messages

**Beispielmuster:**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. Churn-Analyse

Wie häufig Entwickler Dateien ändern.

**Metriken:**
- **Geänderte Dateien pro Commit** - Fokussiert vs. Schrotschuss
- **Revert-Frequenz** - Wie oft sie zurückrollen
- **Erneute Bearbeitung am selben Tag** - Später-Reparien-Muster
- **Datei-Hotspots** - Welche Dateien am häufigsten angefasst werden

**Beispielmuster:**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. PR/Issue-Kollaborationsstil

Wie Entwickler bei Code Review und Issue-Tracking interagieren.

**Metriken:**
- **PR-Größe** - Geänderte Zeilen pro PR
- **Review-Reaktionsfähigkeit** - Zeit bis zur Antwort auf Kommentare
- **Self-Review-Quote** - Wie oft sie ihre eigenen PRs reviewen
- **Draft-PR-Frequenz** - Öffentlich arbeiten vs. zuerst als Entwurf

**Beispielmuster:**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. Fix-Durchlaufzeit

Wie schnell Entwickler Issues und Bugs angehen.

**Metriken:**
- **Zeit bis zur ersten Antwort** - Bestätigungsgeschwindigkeit
- **Zeit bis zur Lösung** - Geschwindigkeit der vollständigen Behebung
- **Bug-Reopen-Rate** - Qualität der Fixes
- **Prioritätsdrift** - Gehen sie zuerst hochpriorisierte Issues an?

**Beispielmuster:**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. Code-Review-Evolution

Wie sich der Review-Stil über die Zeit entwickelt.

**Metriken:**
- **Review-Gründlichkeit** - Kommentare pro Review über die Zeit
- **Tonlage-Veränderung** - Strenger oder nachsichtiger werdend?
- **Kleinigkeiten** - Häufig genannte Probleme
- **Mustererkennung** - Finden sie wiederkehrende Probleme?

**Beispielmuster:**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## Technische Implementierung

### Erforderliche Abhängigkeiten

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### Neuer PEP: `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### API-Endpunkt

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## Datenquellen

| Quelle | Zugriffsmethode | Was sie liefert |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | Commit-Historie, Zeitstempel |
| **Git Diff** | `git show` | Dateiänderungen pro Commit |
| **GitHub API** | `/repos/{owner}/{repo}/pulls` | PR-Metadaten, Reviews |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | Issue-Aktivität |

---

## Datenschutz & Berechtigungen

**Umfang:** Analysiert nur **öffentliche** Aktivitäten aus öffentlichen Repositories.

**Was NICHT analysiert wird:**
- Private Repositories (kein Zugriff ohne Auth)
- Gelöschte Branches/PRs (historische Einschränkung)
- Commit-Inhalte nicht-öffentlicher Contributor
- Sensible Daten in Commit-Messages (E-Mails, Tokens)

**Opt-out:** Nutzer können bestimmte Repositories oder Zeiträume ausschließen.

---

## Migrationspfad von v1

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## Zeitplan

**Ziel:** Nach dem Shipment und der Validierung von v1 (Q2 2026)

**Voraussetzungen:**
1. v1-API stabil und in Produktion
2. Nutzerfeedback zur Verhaltensgenauigkeit von v1
3. GitHub-API-Rate-Limiting-Strategie validiert
4. Storage-Entscheidungen für Git-Historie-Caching

---

## Siehe auch

- [v1-Dokumentation](./) - Aktuelle Funktionen der statischen Analyse
- [API-Referenz](/packages/idiomarkd/API_REFERENCE)
- Forschungsplan (in Arbeit)
