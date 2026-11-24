# IdiomarkD-Testhandbuch

Umfassender Testansatz für die IdiomarkD-Implementierung (Idiomark für Entwickler).

## Teststrategie

### Unit-Tests

**Speicherort**: `packages/core/src/__tests__/`

| Test-Suite | Zweck | Status |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Abwärtskompatibilität Idiomark → IdiomarkD | ✅ |
| extraction-idiomarkd.test.ts | Verhaltensanalyse aus Codebeispielen | ✅ |
| integration-idiomarkd.test.ts | Plattformagnostische Integration | ✅ |
| scenarios-idiomarkd.test.ts | Validierung verhaltensbezogener Szenarien | ✅ |

### Tests ausführen

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## Integrationstests

### HTTP-API-Tests

Der IdiomarkD-API-Server läuft auf Port 4000.

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**Health Check:**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Analyze-Endpunkt:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**Erwartete Antwort:**

- Status: 200
- Körper enthält `behavioral`, `confidence`, `sampleCount`, `meta`

**Fehlerfälle:**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### Web-Playground-Tests

1. Starte alle Dienste:
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. Besuche [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Testfälle:
   - [ ] Leere Eingabe zeigt Validierungsfehler
   - [ ] Einzelne Datei wird korrekt analysiert
   - [ ] Mehrere Dateien funktionieren
   - [ ] Ergebnisse werden in allen Tabs angezeigt
   - [ ] Export-Button funktioniert
   - [ ] Ladezustände werden korrekt angezeigt

### Manuelle Test-Checkliste

#### 1. Codebeispiel-Extraktion

- [ ] Extraktion aus öffentlichem Repository
- [ ] Extraktion aus privatem Repository
- [ ] Extraktion mit benutzerdefinierter Beispielgröße
- [ ] Extraktion mit bestimmten Dateierweiterungen
- [ ] Extraktion unter Ausschluss von Testdateien
- [ ] Fehlerbehandlung bei fehlenden Repositories prüfen

#### 2. Verhaltensanalyse

- [ ] Erkennung des kognitiven Stils prüfen
- [ ] Berechnung der Codestruktur kontrollieren
- [ ] Extraktion der Namenskonventionen validieren
- [ ] Muster der Fehlerbehandlung durchsehen
- [ ] Testansatz analysieren
- [ ] Code-Review-Stil prüfen

#### 3. Profilvalidierung

- [ ] Validierung gegen das IdiomarkD-Schema
- [ ] Vorhandensein der Pflichtfelder prüfen
- [ ] Confidence-Scores 0-1 verifizieren
- [ ] Gültigkeit der Enum-Werte prüfen
- [ ] Vollständigkeit der Behavioral-Ebene validieren

#### 4. Editor-Integrationen

- [ ] **VS Code**: Profil laden, Statusleiste prüfen, Transformation anwenden
- [ ] **Cursor**: Profil laden, Prompt-Injection verifizieren
- [ ] **Copilot**: Konfigurations-Injection prüfen (eingeschränkte API)

## Szenario-Tests

### Kognitive Stile

| Stil | Erwarteter Code | Testfall |
|--------|--------------|----------|
| iterative_refinement | Schleifen mit schrittweiser Verfeinerung | ✅ |
| divide_conquer | Modulare Funktionen | ✅ |
| mvp_first | Einfache Implementierung zuerst | ✅ |
| spike_first | Experimentelle Prototypen | ⏳ |

### Codestrukturen

| Präferenz | Erwartetes Muster | Testfall |
|-----------|----------------|----------|
| Hoch funktional (0.7+) | `.map()`, `.filter()` | ✅ |
| Niedrig funktional (0.3-) | For-Schleifen | ✅ |
| Kurze Funktionen (`<20`) | Funktionen mit einem Zweck | ✅ |

### Namenskonventionen

| Konvention | Variablen | Typen | Konstanten |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### Fehlerbehandlung

| Philosophie | Muster | Testfall |
|-----------|---------|----------|
| graceful_degradation | try-catch mit Rückgaben | ✅ |
| fail_fast | Frühzeitige Validierungs-Würfe | ✅ |
| defensive | Null-Checks überall | ⏳ |

### Testansätze

| Temperament | Erwartetes Muster | Testfall |
|------------|----------------|----------|
| pragmatic_not_zealous | Tests für den Hauptpfad | ✅ |
| tdd_zealot | Vollständige Abdeckung mit Mocks | ✅ |
| exploratory | Tests während der Entwicklung | ⏳ |

## Validierungskriterien

### Erfolgreicher Test

- ✅ Alle Tests bestehen
- ✅ Confidence-Scores sind plausibel (> 0.5)
- ✅ Verhaltensdimensionen stimmen mit der manuellen Inspektion überein
- ✅ Profil wird ohne Fehler validiert

### Untersuchungsbedürftig

- ⚠️ Geringe Confidence (`< 0.5`)
- ⚠️ Inkonsistente Muster über die Beispiele hinweg
- ⚠️ Testfehler bei gültigen Profilen

## Validierung mit echten Entwicklern

### Vorbereitung

1. **Testplan erstellen**
   - Testszenarien definieren
   - Test-Repositories vorbereiten
   - Erfolgskriterien festlegen

2. **Tester rekrutieren**
   - 3-5 Entwickler anpeilen
   - Unterschiedliche Erfahrungsstufen einbeziehen
   - Verschiedene Fachrichtungen einbeziehen

3. **Erste Profile generieren**
   - Aus öffentlichem Code extrahieren
   - IdiomarkD-Dateien erstellen
   - Confidence-Level dokumentieren

4. **Studie durchführen**
   - 2-wöchiger Testzeitraum
   - Täglicher Feedback-Mechanismus
   - Wöchentliche Check-ins

5. **Ergebnisse analysieren**
   - Generiert vs. erwartet vergleichen
   - Qualitatives Feedback sammeln
   - Abweichungen dokumentieren

### Erfolgskennzahlen

- ✅ Generierter Code "fühlt sich wie meiner an" > 80 %
- ✅ Verhaltenspräferenzen akkurat > 70 %
- ✅ Würde in Produktion eingesetzt werden > 60 %
- ✅ Gesamtzufriedenheit > 3.5/5

## Issue-Tracking

Bei den Tests gefundene Probleme dokumentieren:

| Problem | Schweregrad | Beschreibung | Lösung |
|-------|----------|-------------|----------|
| Geringe Confidence | Hoch | Zu wenige Beispiele | Beispielgröße erhöhen |
| Falsche Muster | Mittel | Analysefehler | Algorithmus prüfen |
| Validierungsfehler | Niedrig | Schema-Abweichung | Validator aktualisieren |
| Performance | Hoch | Langsame Extraktion | AST optimieren |

## Testdaten

### Beispiel-Repositories

Zum Testen verwenden:

**Öffentliche Repos**:
- https://github.com/torvalds/linux - C, mittlere Größe
- https://github.com/torvalds/typescript - TypeScript, groß
- https://github.com/vitejs/vite - Moderne Muster
- https://github.com/facebook/react - Populäres Framework

**Test-Konto**:
- Eigenes GitHub-Konto für Tests anlegen
- Test-Repositories verwenden, um Konflikte zu vermeiden

## Continuous Integration

Zur CI/CD-Pipeline hinzufügen:

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
