---
sidebar_position: 3
---

# Installation

Idiomark auf deinem Rechner zum Laufen bringen.

---

## Voraussetzungen

- **Node.js** 20.0 oder höher
- **pnpm**, **npm** oder **yarn**

---

## Die CLI installieren

### Globale Installation (empfohlen)

Die Idiomark-CLI global installieren, um den Befehl `idiomark` überall zu nutzen:

```bash npm2yarn
npm install -g @idiomark/cli
```

Installation verifizieren:

```bash
idiomark --version
```

### Projektinstallation

Als Projektabhängigkeit installieren:

```bash npm2yarn
npm install @idiomark/cli
```

Dann ausführen mit:

```bash
npx idiomark --version
```

---

## Das Core-SDK installieren

Für die programmatische Verwendung das Core-Paket installieren:

```bash npm2yarn
npm install @idiomark/core
```

---

## Adapter-Pakete

Idiomark verwendet Adapter, um Persönlichkeit aus verschiedenen Plattformen zu extrahieren. Nach Bedarf installieren:

| Adapter | Paket | Beschreibung |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | Aus Tweets extrahieren |
| GitHub | `@idiomark/adapter-github` | Aus Issues, PRs, Kommentaren extrahieren |
| Reddit | `@idiomark/adapter-reddit` | Aus Posts und Kommentaren extrahieren |
| Eigen | Siehe [Adapters-Leitfaden](adapters-guide.md) | Selbst bauen |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## Nächste Schritte

- [Schnellstart-Leitfaden](quickstart.md) - Deine erste Persönlichkeitsextraktion
- [CLI-Referenz](cli.md) - Alle CLI-Befehle
- [SDK-Leitfaden](sdk.md) - Programmatische Verwendung
- [Adapter](adapters-guide.md) - Eigene Adapter bauen

---

## Fehlerbehebung {#troubleshooting}

### `idiomark: command not found`

1. Stelle sicher, dass du global installiert hast: `npm install -g @idiomark/cli`
2. Prüfe, ob dein npm-globales bin-Verzeichnis im PATH liegt
3. Probiere `npx @idiomark/cli --version`, um ohne Installation zu testen

### Berechtigungsfehler

Auf Unix-Systemen brauchst du für globale Installationen möglicherweise `sudo`:

```bash
sudo npm install -g @idiomark/cli
```

Oder verwende einen Node-Versionsmanager wie `nvm` oder `fnm`, um sudo zu vermeiden.
