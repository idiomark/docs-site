# Idiomark – Operations-Runbook

> **Last Updated**: 2026-02-11
> **Maintainer**: Operations Team
> **On-Call**: @idiomark-on-call

:::note Planned tooling

Das auf dieser Seite beschriebene operative CLI `idiomark-ops` ist **geplant, aber noch nicht veröffentlicht**. Die folgenden Befehle dokumentieren die Ziel-Oberfläche.

:::


## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Alerting & Monitoring](#alerting--monitoring)
3. [Vorfallreaktion](#incident-response)
4. [Häufige Operationen](#common-operations)
5. [Deployment](#deployment)
6. [Skalierungsverfahren](#scaling-procedures)
7. [Backup & Recovery](#backup--recovery)
8. [Sicherheitsvorfälle](#security-incidents)

---

## Überblick {#overview}

Dieses Runbook enthält operative Verfahren für die Idiomark-Infrastruktur. Es ist für On-Call-Engineers ausgelegt, die auf Produktionsvorfälle reagieren.

### Infrastrukturkomponenten

| Komponente | Zweck | Verantwortlich |
|------------|-----------|--------|
| **Web API** | Extraktions- und Analyseendpunkte | Backend-Team |
| **Worker Pool** | Asynchrone Job-Verarbeitung | Plattform-Team |
| **Cache Layer** | Redis-Caching | Daten-Team |
| **Database** | Metadatenspeicher | Daten-Team |
| **CDN** | Auslieferung statischer Assets | Infra-Team |
| **Monitoring** | Metriken und Alerting | SRE-Team |

### Umgebungen

| Umgebung | URL | Zweck |
|-------------|------|---------|
| **Produktion** | api.idiomark.org | Live-Verkehr |
| **Staging** | staging-api.idiomark.org | Pre-Production-Tests |
| **Entwicklung** | dev.idiomark.org | Feature-Entwicklung |

### Servicestatus

- **Statusseite**: https://status.idiomark.org
- **Incident-Dashboard**: https://grafana.idiomark.org/d/incidents
- **Error-Budget**: https://grafana.idiomark.org/d/error-budget

---

## Alerting & Monitoring {#alerting--monitoring}

### Alarmkanäle

| Kanal | Zweck | Eskalation |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | P0-Vorfälle | Sofort (5 Min.) |
| `#idiomark-alerts-high` | P1-Vorfälle | 15 Minuten |
| `#idiomark-alerts-info` | P2+-Vorfälle | 1 Stunde |
| `on-call@idiomark.org` | E-Mail / SMS | Nur kritisch |

### Alarm-Schweregrade

| Schweregrad | Reaktionszeit | Beispiel |
|----------|---------------|----------|
| **P0 – Kritisch** | 5 Minuten | Kompletter Serviceausfall |
| **P1 – Hoch** | 15 Minuten | erhebliche Verschlechterung |
| **P2 – Mittel** | 1 Stunde | teilweise Verschlechterung |
| **P3 – Niedrig** | nächster Arbeitstag | kleinere Probleme |

### Schlüsselmetriken

#### SLO-Indikatoren

| Metrik | SLO | Alarmschwelle |
|--------|------|----------------|
| **API-Verfügbarkeit** | 99,9 % | &lt; 99,5 % (P1) |
| **API-Latenz (p95)** | &lt; 500 ms | &gt; 1000 ms (P1) |
| **API-Latenz (p99)** | &lt; 1000 ms | &gt; 2000 ms (P2) |
| **Fehlerrate** | &lt; 0,1 % | &gt; 0,5 % (P1) |
| **Worker-Warteschlangentiefe** | &lt; 1000 | &gt; 5000 (P2) |

#### Geschäftsmetriken

| Metrik | Ziel | Alarmschwelle |
|--------|---------|----------------|
| **Extraktionserfolgsrate** | &gt; 95 % | &lt; 90 % (P2) |
| **Analysegenauigkeit** | &gt; 0,8 Konfidenz | &lt; 0,7 Ø (P2) |
| **Adapterzustand** | 100 % | Jeder Adapter ungesund (P2) |

### Dashboards

1. **Haupt-Dashboard**: https://grafana.idiomark.org/d/main
   - Anfragerate, Latenz, Fehler
   - Adapterzustand
   - Warteschlangentiefe

2. **LLM-Nutzung**: https://grafana.idiomark.org/d/llm
   - Tokenverbrauch
   - Kostenverfolgung
   - Providerzustand

3. **Cache-Performance**: https://grafana.idiomark.org/d/cache
   - Trefferquote
   - Speichernutzung
   - Verdrängungsrate

---

## Vorfallreaktion {#incident-response}

### Lebenszyklus eines Vorfalls

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### Schritt 1: Erkennung und Bestätigung

**Wann**: PagerDuty-/Slack-Alarm auslöst

**Aktionen**:
1. Alarm in Slack bestätigen
2. Incident-Kanal beitreten: `#idiomark-incident-{timestamp}`
3. Schweregrad entsprechend der Auswirkung festlegen
4. Incident-Ticket erstellen: https://idiomark.org/incidents/new

**Schweregradbewertung**:

| Kriterium | Schweregrad |
|----------|-----------|
| Kompletter Serviceausfall, alle Benutzer betroffen | P0 |
| Große Verschlechterung, die meisten Benutzer betroffen | P1 |
| Teilweise Verschlechterung, einige Benutzer betroffen | P2 |
| Kleines Problem, Workarounds verfügbar | P3 |

### Schritt 2: Triage

**Ziel**: Umfang und Auswirkung verstehen

**Checkliste**:
- [ ] Verifizieren, dass der Alarm kein Fehlalarm ist
- [ ] Betroffene Benutzer ermitteln (alle / Teilmenge)
- [ ] Statusseite auf kürzliche Änderungen prüfen
- [ ] Korrelation mit Fehlerraten-Spitzen prüfen
- [ ] Kürzliche Deployments prüfen

**Befehle**:

```bash
# Check recent deployments
idiomark-ops deployments recent

# Check error logs
idiomark-ops logs --since 1h --level error

# Check service health
idiomark-ops health --all

# Compare with baseline
idiomark-ops metrics compare --baseline 24h-ago
```

### Schritt 3: Reaktion

**Ziel**: Dienst wiederherstellen oder Workaround implementieren

**Entscheidungsbaum**:

```
Is the issue recent (< 1 hour)?
├─ Yes: Can we rollback last deployment?
│   ├─ Yes: Rollback → Verify → Document
│   └─ No: Continue investigation
└─ No: Continue investigation

Is a specific component failing?
├─ Yes: Can we restart the component?
│   ├─ Yes: Restart → Monitor → Document
│   └─ No: Check component-specific runbook
└─ No: Check dependency health

Is the issue related to external dependencies?
├─ Yes: Check provider status pages
│   ├─ Provider outage: Wait / Enable fallback
│   └─ Provider degradation: Enable caching
└─ No: Deep dive investigation required
```

**Häufige Gegenmaßnahmen**:

```bash
# Rollback deployment
idiomark-ops deployments rollback <version>

# Restart service
idiomark-ops services restart --service api

# Enable maintenance mode
idiomark-ops maintenance enable --reason "Investigating issues"

# Scale up workers
idiomark-ops workers scale --replicas 10

# Clear cache (if cache corruption suspected)
idiomark-ops cache flush --all
```

### Schritt 4: Behebung

**Ziel**: Bestätigen, dass der Dienst wiederhergestellt ist

**Verifikations-Checkliste**:
- [ ] Primäre Metriken wieder normal
- [ ] Fehlerrate unterhalb der Schwelle
- [ ] Keine aktiven Alarme
- [ ] Beispielanfragen erfolgreich
- [ ] Interne Smoke-Tests bestehen

**Befehle**:

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### Schritt 5: Nach dem Vorfall

**Ziel**: Lernen und Wiederkehr verhindern

**Aktionen**:
1. Incident-Ticket mit Zeitlinie aktualisieren
2. Post-Mortem-Dokument entwerfen
3. Post-Mortem-Meeting planen (bei P0/P1)
4. Folgeaufgaben erstellen
5. Runbook aktualisieren, falls ein neues Verfahren entdeckt wurde

**Post-Mortem-Vorlage**:

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## Häufige Operationen {#common-operations}

### Health Checks

#### Alle Dienste prüfen

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### Einen bestimmten Dienst prüfen

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### Log-Zugriff

#### Aktuelle Logs

```bash
# Last 100 lines
idiomark-ops logs tail

# Filter by level
idiomark-ops logs tail --level error

# Filter by service
idiomark-ops logs tail --service api

# Since specific time
idiomark-ops logs tail --since 1h
```

#### Logs durchsuchen

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### Metrikzugriff

#### Aktuelle Metriken

```bash
# API metrics
idiomark-ops metrics api

# Output:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# Worker metrics
idiomark-ops metrics workers

# Output:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### Historische Metriken

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### Cache-Operationen

#### Cache-Statistiken ansehen

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### Cache leeren

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### Cache vorwärmen

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### Adapter-Operationen

#### Adapterzustand prüfen

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### Adapter testen

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### Adapter deaktivieren/aktivieren

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## Deployment {#deployment}

### Deployment-Prozess

#### Pre-Deployment-Checkliste

- [ ] Alle Tests in CI bestanden
- [ ] Code reviewed und genehmigt
- [ ] Changelog aktualisiert
- [ ] Keine aktiven P0/P1-Vorfälle
- [ ] Staging-Deployment verifiziert
- [ ] Rollback-Plan dokumentiert

#### Deployment-Befehle

```bash
# Deploy to staging
idiomark-ops deploy --env staging --version 1.2.3

# Verify staging
idiomark-ops test smoke --env staging

# Deploy to production
idiomark-ops deploy --env production --version 1.2.3

# Monitor deployment
idiomark-ops deployments status --env production
```

#### Deployment-Verifikation

```bash
# Check version
curl https://api.idiomark.org/version

# Run smoke tests
idiomark-ops test smoke --env production

# Check error rate
idiomark-ops metrics errors --since 5m

# Rollback if issues
idiomark-ops deployments rollback --env production
```

### Deployment-Strategien

#### Rolling Deployment (Standard)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**Prozess**: 2 Replikate gleichzeitig ersetzen, Zustand verifizieren, fortfahren.

**Dauer**: ~5 Minuten für 10 Replikate

**Rollback**: 2 Minuten

#### Blue-Green-Deployment

```bash
idiomark-ops deploy --strategy blue-green
```

**Prozess**: Auf neue Infrastruktur deployen, verifizieren, Verkehr umschalten.

**Dauer**: ~10 Minuten

**Rollback**: Sofort (Verkehrsschaltung)

#### Canary-Deployment

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**Prozess**: Auf 10 % des Verkehrs deployen, überwachen, schrittweise erhöhen.

**Dauer**: ~30 Minuten (mit Monitoring)

**Rollback**: Sofort (Prozentanpassung)

---

## Skalierungsverfahren {#scaling-procedures}

### Horizontale Skalierung

#### API-Server skalieren

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### Worker skalieren

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### Vertikale Skalierung

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### Datenbank skalieren

#### Read-Replicas

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### Connection Pooling

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### Cache skalieren

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## Backup & Recovery {#backup--recovery}

### Backup-Zeitplan

| Datentyp | Häufigkeit | Aufbewahrung |
|------------|------------|------------|
| **Database** | Stündlich | 30 Tage |
| **Cache** | Täglich | 7 Tage |
| **Logs** | Kontinuierlich | 90 Tage |
| **Idiomark-Dateien** | Auf Anforderung | Für immer (im Besitz der Benutzer) |

### Backup-Operationen

#### Backup erstellen

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### Backups auflisten

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### Wiederherstellungsverfahren

#### Datenbank-Wiederherstellung

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### Cache-Wiederherstellung

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### Disaster Recovery

**Szenario**: Kompletter Ausfall einer Region

```bash
# Activate DR region
idiomark-ops dr activate --region eu-west-1

# Verify DR environment
idiomark-ops health check --region eu-west-1

# Switch DNS
idiomark-ops dns switch --region eu-west-1

# Monitor
idiomark-ops metrics watch --region eu-west-1
```

---

## Sicherheitsvorfälle {#security-incidents}

### Vorfallklassifikation

| Typ | Reaktionszeit | Eskalation |
|------|---------------|-------------|
| **Datenpanne** | Sofort | C-Level, Legal |
| **Unbefugter Zugriff** | 15 Minuten | Security-Team-Leitung |
| **DDoS-Angriff** | 5 Minuten | CTO, Infra-Leitung |
| **Schwachstellenmeldung** | 24 Stunden | Security-Team |

### Sicherheitsreaktionsverfahren

#### Aktiver Angriff

```bash
# Enable incident mode
idiomark-ops security incident-mode enable --reason "Active attack detected"

# Block malicious IPs
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# Enable rate limiting
idiomark-ops security rate-limit --threshold 10/minute

# Enable CAPTCHA
idiomark-ops security captcha enable

# Scale for DDoS resilience
idiomark-ops scale api --replicas 100
```

#### Reaktion auf Datenpannen

1. **Eindämmung** (0–30 Minuten)
   - Betroffene Systeme identifizieren
   - Betroffene Systeme isolieren
   - Beweise sichern

2. **Untersuchung** (30 Min. – 24 Stunden)
   - Umfang der Panne bestimmen
   - Betroffene Daten identifizieren
   - Auswirkung bewerten

3. **Benachrichtigung** (24–72 Stunden)
   - Rechtliche Prüfung
   - Benutzerbenachrichtigung
   - Regulatorische Meldung (falls erforderlich)

4. **Sanierung** (1–7 Tage)
   - Schwachstellen patchen
   - Monitoring verstärken
   - Richtlinien aktualisieren

### Sicherheitsaudits

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## Runbook-Pflege

### Aktualisierungsverfahren

Wann dieses Runbook aktualisiert werden sollte:
- Nach jedem größeren Vorfall
- Wenn neue Verfahren ergänzt werden
- Wenn sich die Architektur ändert
- Quartalsweise Überprüfung

### Aktualisierungsprozess:

1. Branch erstellen: `runbook/update-{date}`
2. Relevante Abschnitte bearbeiten
3. PR mit dem Label `runbook` einreichen
4. Review und Genehmigung
5. Mergen und deployen

---

## Notfallkontakte

| Rolle | Name | Kontakt |
|-------|-------|----------|
| **On-Call-Engineer** | [Name] | +1 (555) XXX-XXXX |
| **Engineering-Leitung** | [Name] | +1 (555) XXX-XXXX |
| **CTO** | [Name] | +1 (555) XXX-XXXX |
| **Legal** | legal@idiomark.org | legal@idiomark.org |

### Externe Kontakte

| Dienst | Kontakt |
|---------|----------|
| **Cloud-Provider** | AWS-Support: 1-800-XXX-XXXX |
| **CDN-Provider** | Cloudflare: support@cloudflare.com |
| **LLM-Provider – Anthropic** | support@anthropic.com |
| **LLM-Provider – OpenAI** | support@openai.com |

---

**Bei Fragen zu diesem Runbook kontaktieren Sie:** info@idiomark.org
