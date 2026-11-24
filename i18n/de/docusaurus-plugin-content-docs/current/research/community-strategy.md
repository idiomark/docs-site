# Idiomark Community & Platform Strategy

**Datum:** 2025-02-12
**Status:** Draft
**Owner:** Idiomark Team

---

## Kernprinzip: Infrastruktur, kein Sozialclub

Idiomark ist **Infrastruktur**. Entwickler integrieren sie, bauen darauf auf und shippen. Wir bauen keine Community um der Community willen - wir bauen ein Protokoll, das funktioniert.

**Signal statt Rauschen. Code statt Chat.**

---

## Plattformstrategie: Async First

Wir treffen Entwickler dort, wo sie bereits sind. Wir schaffen keine neuen Orte für sie.

| Plattform | Zweck | Zeitaufwand | Strategie |
|----------|---------|-----------|----------|
| **GitHub** | Code, Bugs, Features, Discussions | 2-3 Std./Woche | Primäres Zuhause für alle technischen Interaktionen |
| **YouTube** | Bildung, Bekanntheit | 3-5 Std./Woche | Einseitige Kommunikation, Skalierung via Video |
| **Twitter/X** | Ankündigungen, schnelle Gespräche | 15 Min./Tag | Signalverstärkung, kein Support |
| **Discord** | **Keins. Noch nicht.** | 0 Std. | Launch erst, wenn die Community es einfordert |

**Gesamter Wochenaufwand: maximal 6-9 Stunden**

---

## Die Discord-Frage: Warum wir keinen haben (noch nicht)

### Die ehrliche Wahrheit

Die meisten Infrastruktur-Projekte brauchen kein Discord. Anthropic betreibt kein Discord. Vercel betreibt kein Discord. Das Postgres-Team betreibt kein Discord.

Sie müssen nicht, weil sie ihre Produkte als **Infrastruktur** behandeln, nicht als Communities.

### Wofür Discord gut ist
- Konsumerprodukte (Spiele, Apps, Social-Plattformen)
- Frühphasen-Startups, die *mit* Nutzern bauen
- Echtzeit-Kollaboration an aktiven Projekten
- Discord-native Zielgruppen (Web3, Gaming)

### Wofür Discord NICHT gut ist
- Infrastruktur-Protokolle
- Solo-Gründer mit begrenzter Zeit
- Projekte, bei denen Erwartungen die Kapazität übersteigen
- B2B-Entwickler-Tools

### Das Steuer-Problem

Jeder Discord-Kanal erzeugt:
- Eine Erwartung von Echtzeit-Antworten
- einen Zwang, ständig „reinzuschauen"
- Rauschen, das Signal ertränkt
- Schuldgefühle beim Ignorieren

Als Solo-Betreiber, der mehrere Produkte baut, kannst du dir diese Steuer nicht leisten.

---

## Unser Async-First-Ansatz

### GitHub: Die Single Source of Truth

**Issues** - Bugs, Feature-Requests, Breaking Changes
- Responses taggen: `bug`, `enhancement`, `question`
- Triage wöchentlich, nicht täglich
- Die Community sich gegenseitig helfen lassen

**Discussions** - Architektur, Show-and-Tell, Ideen
- Kategorie „Show Your Adapter"
- Design-Vorschläge
- Community-Showcases

**Pull Requests** - Wo echte Kollaboration passiert
- Code Review ist unser „Chat"
- Beiträge sind unser „Engagement"

**Docs** - Self-Serve-Support (einmal investieren, dauerhaft profitieren)
- Umfassende Anleitungen
- FAQ für häufige Fragen
- Codebeispiele

### YouTube: Einseitige Kommunikation

- Bildungsinhalte, die skalieren
- Kommentare bieten Interaktion (antworten, wann du willst)
- Keine Erwartung von Echtzeit-Interaktion
- Video bedient 1.000 Zuschauer so leicht wie 10

### Twitter/X: Signalverstärkung

- Releases ankündigen
- Interessante Anwendungsfälle teilen
- Community-Arbeit hervorheben
- Schnelle Gespräche (DMs oder Replies)

---

## Wann wir Discord WERDEN launchen

Discord launchen **erst wenn** die Community es einfordert. Das Signal wird offensichtlich sein.

### Trigger-Metriken (alle müssen erfüllt sein)

- ✅ 500+ GitHub-Stars
- ✅ Menschen fragen wiederholt nach einem Chat-Raum
- ✅ 5+ aktive Community-Adapter
- ✅ Mehrere regelmäßige Contributors
- ✅ Du hast die Bandbreite, 3+ Std./Woche zu investieren

### Warum diese Schwellenwerte?

**500 Stars** = Genug Nutzer, dass sich einige organisch gegenseitig helfen
**Wiederholte Anfragen** = Echter Bedarf, nicht angenommener Bedarf
**5+ Adapter** = Genug Ökosystem für sinnvolle Kollaboration
**Mehrere Contributors** = Die Community kann sich ohne dich selbst tragen
**Bandbreite** = Du kannst tatsächlich präsent sein

---

## Discord-Lite-Konfiguration (beim Launch)

Wenn wir Discord launchen, dann **minimal by Design**.

### Struktur

```
Idiomark
├── 📢 announcements      (read-only, you only)
├── 💻 show-your-work     (community posts adapters)
├── ❓ support            (redirects to GitHub - auto-response)
└── 🔒 locked             (all other channels)
```

### Regeln des Umgangs

1. **Einmal wöchentlich nachschauen** - Antworten bündeln, nicht darin leben
2. **Überall pinnen** - „Support läuft über GitHub Issues"
3. **Aufwandsarme Fragen ignorieren** - Die Community antworten lassen oder verklingen lassen
4. **Nur auf hochwertiges Signal reagieren** - Architektur-Diskussionen, Bug-Reports, Showcases
5. **Kein allgemeiner Chat** - Dies ist kein Treffpunkt

### Support-Only-Alternative

Noch minimaler: Discord existiert **ausschließlich** für Echtzeit-Support zu festen Zeiten oder nutzt einen Bot, der Fragen für gebündelte Antworten in die Warteschlange stellt.

---

## Kommunikationsphilosophie

### Wie wir auftreten

Wir sind nicht verzweifelt auf Engagement. Wir bauen echte Infrastruktur.

```
"We don't run a Discord. We run a protocol.

Support: GitHub Issues
Discussions: GitHub Discussions
Contributing: CONTRIBUTING.md
```

Das signalisiert Reife. Du bist kein Startup, das um Engagement bettelt - du baust ernsthafte Infrastruktur.

### Was wir wertschätzen

- Code statt Chat
- Docs statt DMs
- Issues statt Sofortnachrichten
- Async statt Sync
- Langfristig statt kurzfristig

## Zeitbudget: Die Realität des Solo-Betreibers

### Wöchentliche Allokation (insgesamt 6-9 Stunden)

| Tätigkeit | Zeit | Notizen |
|----------|------|-------|
| GitHub-Issues-Triage | 2 Std. | Ein- bis zweimal wöchentlich bündeln |
| GitHub Discussions | 1 Std. | Auf hochsignifikante Threads antworten |
| Docs-Updates | 2 Std. | FAQ-Antworten, Klarstellungen |
| YouTube-Produktion | 3-5 Std. | Skripte, Aufnahme, Schnitt |
| Twitter/X | 1,5 Std. | Täglich verteilt (15 Min.) |
| Discord | 0 Std. | Noch kein Launch |

### Monats-Reviews

Am Ende jedes Monats prüfen:
- GitHub-Star-Anzahl
- Aktive Contributors
- Anzahl der Community-Adapter
- In die Community investierte Zeit
- Anfragen nach Discord/Echtzeit-Chat

**Discord launchen, wenn** Metriken und Bereitschaft zusammenpassen.

---

## Zu vermeidende Anti-Patterns

| Anti-Pattern | Warum | Alternative |
|--------------|-----|-------------|
| Discord launchen „weil man es eben tut" | Erzeugt Erwartungen, die du nicht erfüllen kannst | Warten, bis die Nachfrage offensichtlich ist |
| Sofort auf alles antworten | Setzt einen nicht nachhaltigen Präzedenzfall | Antworten bündeln, Grenzen setzen |
| Schuldgefühle über „verpasste" Nachrichten | Nicht jede Nachricht verdient eine Antwort | Auf hochsignifikante Interaktionen fokussieren |
| Plattform-Fußabdruck ausweiten | Jede neue Plattform = mehr Verpflichtung | Weniger Plattformen, tiefer investieren |
| Erfolg an „Engagement" messen | Rauschen ≠ Fortschritt | Beiträge, Stars, Adapter |

---

## Erfolgsmetriken

### Frühindikatoren
- GitHub-Stars-Wachstumsrate
- Issue-Antwortzeit (bündeln ist in Ordnung)
- PRs aus der Community
- Docs-Traffic und Suchanfragen

### Spätindikatoren
- Gebaute Community-Adapter
- Produktionsnutzung (NPM-Downloads)
- Zitate/Verweise in anderen Projekten
- YouTube-Views und Retention

### Anti-Metrik (NICHT optimieren)
- Discord-Mitgliederzahl (bedeutet nichts ohne Qualität)
- Nachrichtenvolumen (Rauschen ≠ Wert)
- „Engagement" um des Engagements willen

---

## Nächste Schritte

### Unmittelbar (jetzt)
- [x] Diese Strategie dokumentieren
- [ ] „Community"-Sektion zum README hinzufügen mit Async-First-Ansatz
- [ ] GitHub-Discussions-Kategorien einrichten
- [ ] FAQ-Docs für häufige Fragen erstellen

### Kurzfristig (0-3 Monate)
- [ ] Responsiv auf GitHub Issues sein
- [ ] YouTube-Content-Bibliothek aufbauen
- [ ] Community-Discord-Anfragen beobachten
- [ ] Metriken monatlich tracken

### Langfristig (wenn Metriken die Schwellenwerte erreichen)
- [ ] Discord-Entscheidung erneut prüfen
- [ ] Falls ja: Launch mit Minimal-Konfiguration
- [ ] Klare Erwartungen an die Antwortzeit setzen
- [ ] Umleitung zu GitHub für Support pinnen

---

## Messaging-Template

Für alle, die fragen „Warum kein Discord?":

> We're an async-first team. All technical discussion happens on GitHub where it's searchable, referenceable, and permanent.
>
> - **Bugs & Features:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
> - **Discussions:** [GitHub Discussions](https://github.com/idiomark/idiomarkengine/discussions)
> - **Show Your Work:** Tag us or use #IdiomarkProtocol
> - **Updates:** via the project website
>
> We'll launch Discord when the community demonstrates a need for real-time chat. Until then: code speaks louder than chat.

---

**Zugehörige Dokumente:**
- [YouTube Channel Strategy](./youtube-channel-strategy.md)
- [Contributing Guidelines](../contributing.md)
- [Engineering Standards](../engineering/standards.md)
