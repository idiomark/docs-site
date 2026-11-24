# Idiomark-FAQ

Häufig gestellte Fragen zu Idiomark.

---

## Inhaltsverzeichnis

1. [Allgemeine Fragen](#general-questions)
2. [Technische Fragen](#technical-questions)
3. [Datenschutz & Sicherheit](#privacy--security)
4. [Integration](#integration)
5. [Geschäftliches](#business)
6. [Fehlerbehebung](#troubleshooting)

---

## Allgemeine Fragen {#general-questions}

### Was ist Idiomark?

**Idiomark** ist ein offener Standard zum Extrahieren, Strukturieren und Vereinheitlichen menschlicher Persönlichkeit und Kommunikationsstil für KI-Anwendungen. Er ermöglicht KI-Systemen, in einer Weise zu kommunizieren, die zu deiner einzigartigen Stimme passt.

Denk daran als:

- **OAuth** für Persönlichkeitsautorisierung
- **RSS** für Persönlichkeits-Feeds
- **ActivityPub** für Persönlichkeitsföderation

### Warum brauche ich Idiomark?

Die aktuelle KI-Inferenz ist eine Ware. Ob du OpenRouter, Anthropic oder Open-Source-Modelle nutzt - sie generieren alle standardmäßig generische Corporate-Antworten.

Idiomark löst das **Persönlichkeitsproblem nach der Inferenz** durch:

1. **Bewahrung deiner Stimme** - Beibehaltung deines Kommunikationsstils über KI-Interaktionen hinweg
2. **Markenkonsistenz** - Sicherstellen, dass KI-Agenten deine Marke korrekt repräsentieren
3. **Personalisierung im Maßstab** - Deine Persönlichkeit gleichzeitig auf mehrere KI-Dienste ausrollen
4. **Portabilität** - Deine Persönlichkeit zwischen Providern wechseln, ohne neu zu trainieren

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Ist Idiomark sicher?

Ja. Idiomark ist nach Privacy-first-Prinzipien konzipiert:

- **Local-first** - Datenverarbeitung findet auf deinem Rechner statt
- **Keine Rohdatenspeicherung** - Rohe Plattformdaten werden nicht dauerhaft gespeichert
- **Nutzerkontrolle** - Du besitzt und kontrollierst deine `.idiomark`-Datei
- **Transparent** - Open-Source-Protokoll, von jedermann prüfbar
- **Recht auf Löschung** - Lösche deine `.idiomark`-Datei jederzeit

### Für wen ist Idiomark?

- **Einzelpersonen** - Deine persönliche Stimme in KI-Interaktionen bewahren
- **Content-Creator** - Markenkonsistenz über KI-generierte Inhalte hinweg wahren
- **Entwickler** - Persönlichkeitsschichten zu KI-Anwendungen hinzufügen
- **Unternehmen** - Konsistente Markenstimme im Kundenservice einsetzen
- **Forscher** - Persönlichkeitsmuster und Kommunikationsstile untersuchen

### Was ist der Unterschied zwischen Idiomark und Prompt Engineering?

| Aspekt          | Prompt Engineering  | Idiomark                        |
| --------------- | ------------------- | -------------------------- |
| **Methode**      | Manuelle Anweisungen | Strukturierte Datenextraktion |
| **Konsistenz** | Je nach Modell     | Modellagnostisch             |
| **Genauigkeit**    | Subjektiv          | Quantifizierbare Metriken       |
| **Skalierbarkeit** | Manuell pro Prompt   | Eine Datei, viele Verwendungszwecke        |
| **Portabilität** | Providerspezifisch   | Universeller Standard         |

---

## Technische Fragen {#technical-questions}

### Wie funktioniert die Extraktion?

Der Extraktionsprozess durchläuft drei Phasen:

1. **Authentifizierung** - OAuth-2.0-Flow zu autorisierten Plattformen
2. **Datensammlung** - Aktuelle Posts, Kommentare und Reaktionen abrufen
3. **Analyse** - NLP-Verarbeitung extrahiert:
   - Voice-Dimensionen (Ton, Formalität, Humor, Sarkasmus)
   - Kommunikationsmuster (Satzlänge, Emoji-Nutzung)
   - Wissensdomänen (Themen, Fachgebiete)
   - Werte und Überzeugungen (Sentiment zu Schlüsselthemen)

```bash
# Single command extraction
idiomark extract --twitter --github --output me.idiomark
```

### Welche Plattformen werden unterstützt?

| Plattform    | Status  | Datentypen                   |
| ----------- | ------- | ---------------------------- |
| Twitter     | Geplant | Tweets, Antworten, Likes       |
| GitHub      | Geplant | Issues, PRs, Kommentare, Repos |
| Reddit      | Geplant | Posts, Kommentare, Upvotes     |
| LinkedIn    | Roadmap | Posts, Kommentare              |
| Mastodon    | Roadmap | Posts, Boosts                |
| YouTube     | Roadmap | Kommentare, Transkripte        |
| Discord     | Roadmap | Nachrichten                     |
| Generic/RSS | Geplant | Beliebige Feed-basierte Inhalte       |

Möchtest du eine Plattform hinzufügen? Siehe den [Adapters-Leitfaden](./adapters-guide.md).

### Was ist das .idiomark-Dateiformat?

Eine `.idiomark`-Datei ist ein JSON-Dokument mit strukturierten Persönlichkeitsdaten:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

Siehe [format.md](./format.md) für die vollständige Schema-Dokumentation.

### Wie viele Daten werden für eine genaue Extraktion benötigt?

| Minimum   | Empfohlen | Optimal       |
| --------- | ----------- | ------------- |
| 500 Wörter | 2.500 Wörter | 10.000+ Wörter |
| ~50 Posts | ~250 Posts  | ~1.000+ Posts |
| 1 Monat   | 6 Monate    | 12+ Monate    |

Weniger Daten bedeuten niedrigere Confidence-Werte. Das Protokoll enthält Confidence-Metriken für alle Persönlichkeitsdimensionen.

### Kann ich meine .idiomark-Datei bearbeiten?

Ja. `.idiomark`-Dateien sind menschenlesbares JSON. Du kannst Werte manuell anpassen:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

Nach der Bearbeitung validieren mit:

```bash
idiomark validate my-file.idiomark
```

### Wie geht Idiomark mit verschiedenen Sprachen um?

Die aktuelle Spezifikation (v1.0.0) ist primär für englische Inhalte konzipiert. Mehrsprachige Unterstützung ist für zukünftige Versionen geplant.

Bei nicht-englischen Inhalten:

- Die grundlegende Extraktion kann funktionieren, aber die Confidence wird niedriger sein
- Ziehe in Betracht, die `.idiomark`-Datei nach der Extraktion manuell zu bearbeiten
- Beteilige dich an der Diskussion über mehrsprachige Unterstützung im Repo

### Welche KI-Modelle funktionieren mit Idiomark?

Idiomark ist von der Konstruktion her **modellagnostisch**. Es funktioniert mit jedem KI-Modell, das System-Prompts oder Kontext akzeptiert:

| Modell        | Integrationsmethode | Getestet  |
| ------------ | ------------------ | ------- |
| GPT-4        | System-Prompt      | Ja     |
| GPT-3.5      | System-Prompt      | Ja     |
| Claude 3     | System-Prompt      | Ja     |
| Llama 2      | Prompt-Präfix      | Geplant |
| Mistral      | Prompt-Präfix      | Geplant |
| Lokale Modelle | Prompt-Injektion   | Ja     |

---

## Datenschutz & Sicherheit {#privacy--security}

### Wohin gehen meine Daten?

**Nirgendwohin, das du nicht angibst.**

- Die Extraktion erfolgt **lokal** auf deinem Rechner
- Die `.idiomark`-Datei wird standardmäßig **lokal** gespeichert
- Du entscheidest, wo du deine Persönlichkeitsdatei verwendest
- Optionale Cloud-Dienste erfordern ausdrückliches Opt-in

### Ist OAuth sicher?

Ja. Idiomark verwendet industrieübliches OAuth 2.0 mit folgenden Sicherheitsmaßnahmen:

- **Minimale Scopes** - Fordert nur Lesezugriff auf öffentliche Inhalte an
- **Token-Speicherung** - Tokens werden lokal gespeichert, niemals an Dritte gesendet
- **Widerrufbar** - Zugriff jederzeit über die Plattform-Einstellungen widerrufen

| Plattform | Erforderliche Scopes                 |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### Kann ich mein Profil löschen?

Ja. Um deine Idiomark-Daten vollständig zu entfernen:

1. Lösche deine `.idiomark`-Datei(en)
2. Widerrufe OAuth-Tokens in den Plattform-Einstellungen
3. Lösche alle gecachten Daten in `~/.idiomark/`

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### Was ist mit privaten Nachrichten?

Idiomark **greift niemals auf private Nachrichten zu**. Nur öffentliche/veröffentlichte Inhalte werden analysiert:

- Tweets (öffentlich)
- GitHub-Issues/PRs (öffentlich)
- Reddit-Posts/Kommentare (öffentlich)
- Blogposts (öffentlich)

Private Gespräche (DMs, private Repos) sind ausgeschlossen.

### Ist meine .idiomark-Datei verschlüsselt?

Standardmäßig sind `.idiomark`-Dateien einfaches JSON für Lesbarkeit und Portabilität. Für sensible Anwendungen:

- Verschlüsseln at rest mit deiner bevorzugten Methode
- Umgebungsvariablen für API-Keys verwenden
- Niemals `.idiomark`-Dateien in öffentliche Repos committen

Zukünftige Versionen können eingebaute Verschlüsselungsunterstützung enthalten.

### Kann jemand anderes meine .idiomark-Datei verwenden?

Deine `.idiomark`-Datei repräsentiert deine öffentliche Persönlichkeit. Wenn geteilt, könnten andere Inhalte in deiner Stimme generieren.

**Bewährte Praktiken:**

- Behandle `.idiomark`-Dateien wie öffentliche Social-Media-Profile
- Füge keine sensiblen Informationen in die Metadaten ein
- Ziehe Watermarking oder Signaturverifizierung für die kommerzielle Nutzung in Betracht

---

## Integration {#integration}

### Wie verwende ich Idiomark mit KI-Modellen?

#### CLI-Methode

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### SDK-Methode (JavaScript)

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### SDK-Methode (Python)

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### Bietet Idiomark eine API an?

Ja. Die Idiomark-Inferenz-API ist für den Produktiveinsatz verfügbar:

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

Siehe [sdk.md](./sdk.md) für die vollständige API-Dokumentation.

### Kann ich Idiomark mit vorhandenen Prompts verwenden?

Ja. Idiomark funktioniert als **System-Prompt-Overlay**:

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

Die Idiomark-Persönlichkeit ergänzt deine Anweisungen, statt sie zu ersetzen.

### Wie integriere ich Idiomark in meine Anwendung?

1. **CLI** - Den Befehl `idiomark serve` für die lokale Entwicklung verwenden
2. **SDK** - `@idiomark/sdk` (JavaScript) oder `idiomark-sdk` (Python) installieren
3. **API** - Die gehostete Inferenz-API für die Produktion verwenden
4. **Eigen** - Das Protokoll direkt implementieren (siehe [spec.md](spec.md))

### Funktioniert Idiomark mit Agenten?

Ja. Idiomark ist ideal für Agentensysteme:

```typescript
// AutoGPT example
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // Agent will communicate in brand voice
});
```

### Kann ich mehrere Persönlichkeiten kombinieren?

Ja. Mehrere `.idiomark`-Dateien mischen:

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primary, 30% secondary
  },
);
```

---

## Geschäftliches {#business}

### Ist Idiomark kostenlos?

Das **Protokoll** ist kostenlos und Open Source (MIT-Lizenz).

| Komponente           | Preisgestaltung                       |
| ------------------- | ----------------------------- |
| CLI-Tool            | Kostenlos                          |
| Protokollspezifikation       | Kostenlos                          |
| SDK                 | Kostenlos                          |
| Inferenz-API       | Freemium (großzügiges kostenloses Kontingent) |
| Registry            | Freemium                      |
| Enterprise-Features | Kostenpflichtig                          |

### Kann ich Idiomark kommerziell nutzen?

Ja. Das Protokoll ist unter MIT lizenziert, was die kommerzielle Nutzung erlaubt:

- Produkte auf Idiomark aufbauen
- Idiomark-basierte Dienste weiterverkaufen
- Proprietäre Erweiterungen erstellen
- Keine Namensnennung erforderlich (aber willkommen)

### Was ist mit dem anderen Idiomark?

Ja, wir kennen das andere. Wir werden das Akronym für uns beanspruchen.

Suche in 6 Monaten nach „Idiomark protocol". Rate, was zuerst auftaucht?

### Was ist das Geschäftsmodell?

Nach dem „Red Hat + Docker"-Playbook:

1. **Offenes Protokoll** - Community-Adoption, Ökosystemwachstum
2. **Proprietäre Infra** - Managed Services, für die Unternehmen zahlen
3. **Der Standard wird zum Burggraben** - First-Mover-Vorteil in der Persönlichkeitsschicht

**Einnahmequellen:**

- Managed Extraktion (One-Click-GUI)
- Persönlichkeits-Registry (verschlüsselter Speicher)
- Inferenz-API (Revenue Share)
- Analytics-Dashboard (Markenmonitoring)
- Enterprise-Deployments (White-Label)

### Kann ich beitragen?

Ja. Siehe [contributing.md](./contributing.md) für Richtlinien.

Bereiche, die Beiträge brauchen:

- Plattform-Adapter
- Sprachunterstützung
- SDK-Implementierungen
- Verbesserungen der Dokumentation

---

## Fehlerbehebung {#troubleshooting}

### „idiomark: command not found"

**Ursache:** CLI nicht installiert oder nicht im PATH

**Lösungen:**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli extract --twitter

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### „Cannot find module '@idiomark/core'"

**Ursache:** Workspace-Verknüpfungsproblem im Monorepo

**Lösungen:**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### „OAuth authorization failed"

**Ursache:** OAuth-Token abgelaufen oder widerrufen

**Lösungen:**

```bash
# Clear cached tokens
rm -rf ~/.idiomark/tokens/

# Re-authenticate
idiomark extract --twitter --github
```

### „Validation failed: confidence out of range"

**Ursache:** Manuelle Bearbeitung hat ungültige Werte eingeführt

**Lösungen:**

- Alle 0-1-Werte müssen zwischen 0.0 und 1.0 liegen
- Confidence-Werte müssen zwischen 0.0 und 1.0 liegen
- `idiomark validate --strict` für detaillierte Fehler ausführen

### „Rate limit exceeded"

**Ursache:** Rate-Limit der Plattform erreicht

**Lösungen:**

```bash
# Wait for rate limit to reset
# Twitter: 3 hours, GitHub: 1 hour, Reddit: 1 minute

# Reduce sample size
idiomark extract --twitter --sample-size 500

# Extract from fewer sources
idiomark extract --github  # instead of --twitter --github --reddit
```

### „Persönlichkeitsausgabe passt nicht zu meiner Stimme"

**Ursache:** Unzureichende Daten oder Analysegrenzen

**Lösungen:**

```bash
# Increase sample size
idiomark extract --sample-size 5000

# Extract from more platforms
idiomark extract --twitter --github --reddit

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### „Server startet nicht auf Port 3000"

**Ursache:** Port bereits belegt

**Lösungen:**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### Weitere Hilfe

- Die [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues) prüfen
- Dem Discord beitreten (demnächst)
- Die [vollständige Spezifikation](./spec.md) lesen
- [CLI-Referenz](./cli.md) und [SDK-Leitfaden](./sdk.md) ansehen

---

Du hast noch Fragen? [Öffne ein Issue](https://github.com/idiomark/idiomarkengine/issues/new) oder starte eine Diskussion.
