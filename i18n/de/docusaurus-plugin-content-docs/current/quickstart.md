---
title: Schnellstart | Idiomark
description: Starte in 5 Minuten mit Idiomark durch. Extrahiere, erstelle und nutze KI-Persönlichkeitsprofile mit unserer CLI und dem SDK.
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Idiomark Schnellstart

Starte in 5 Minuten mit Idiomark durch.

## Voraussetzungen

:::note Bevor du beginnst
Stelle sicher, dass Folgendes installiert ist:
- **Node.js 18+** (LTS empfohlen)
- **pnpm 9+** (oder npm-Äquivalent)

Du kannst das prüfen mit: `node --version && pnpm --version`
:::

## Installation

```bash
# Install the CLI globally
npm install -g @idiomark/cli

# Or use with pnpm
pnpm add -g @idiomark/cli
```

## Deine erste Idiomark-Datei

<Tabs>
  <TabItem value="demo" label="Demo-Datei verwenden" default>

```bash
# Clone the repo (or download demo.idiomark)
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Validate the demo file
idiomark validate examples/demo.idiomark

# View personality info
idiomark info examples/demo.idiomark

# Start the inference server
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="Eigene Daten extrahieren">

```bash
# Extract from your platforms
idiomark extract --twitter --github --output me.idiomark

# View your personality
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="Browser-Erweiterung ⭐">

:::tip Kein Code nötig!
Die Browser-Erweiterung ist der schnellste Weg, Idiomark auszuprobieren. Injiziere Persönlichkeiten direkt in ChatGPT und Claude – ganz ohne Code. Perfekt für schnelle Experimente!
:::

```bash
# Build the extension
cd packages/browser-extension
pnpm install
pnpm run build

# Load in Chrome: chrome://extensions/ → Developer Mode → Load Unpacked → select "dist"
# Load in Firefox: about:debugging → Load Temporary Add-on → select "dist/manifest.json"
```

Dann:
1. Öffne [chat.openai.com](https://chat.openai.com) oder [claude.ai](https://claude.ai)
2. Klicke auf das Idiomark-Erweiterungssymbol
3. Wähle eine Persönlichkeit (oder importiere deine .idiomark-Datei)
4. Beginne zu chatten – deine KI-Antworten haben jetzt Persönlichkeit!

Die vollständige Dokumentation findest du im [Browser-Erweiterungs-Guide](browser-extension.md).

  </TabItem>
</Tabs>

## Den Inference-Server testen

```bash
# Start the server
idiomark serve examples/demo.idiomark

# In another terminal, test it
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# Check health
curl http://localhost:3000/health

# View loaded personality
curl http://localhost:3000/personality
```

## SDK-Verwendung

```bash
# Create a new project
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# Install the SDK
pnpm add @idiomark/sdk

# Create index.js
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# Run it
node index.js
```

## Nächste Schritte

- Lies die [CLI-Referenz](cli.md)
- Wirf einen Blick auf den [SDK-Guide](sdk.md)
- Verstehe das [Idiomark-Dateiformat](format.md)
- Erfahre, wie du [Adapter baust](./adapters-guide.md)

## Fehlerbehebung

:::warning Schnelle Lösungen für häufige Fehler
Falls etwas schiefgeht, hier die wahrscheinlichsten Lösungen:
- **Command not found**: Installiere global mit `npm install -g @idiomark/cli` oder verwende `npx @idiomark/cli`
- **Module errors**: Führe `pnpm install` im Monorepo-Stammverzeichnis aus, um die Workspaces zu verknüpfen
- **Validation failures**: Verwende `idiomark validate --strict` für detaillierte Fehlermeldungen
- **Port conflicts**: Wenn Port 3000 belegt ist, gib einen anderen an: `idiomark serve demo.idiomark -p 3001`
:::

### „idiomark: command not found"
- Stelle sicher, dass du global installiert hast: `npm install -g @idiomark/cli`
- Prüfe, ob dein PATH korrekt eingerichtet ist
- Versuche stattdessen `npx idiomark`

### „Cannot find module '@idiomark/core'"
- Stelle sicher, dass du dich im Monorepo-Stammverzeichnis befindest
- Führe `pnpm install` aus, um die Workspaces zu verknüpfen

### Validierungsfehler
- Führe `idiomark validate --strict` aus für detaillierte Fehlermeldungen
- Prüfe, ob deine .idiomark-Datei der [Spezifikation](spec.md) entspricht
