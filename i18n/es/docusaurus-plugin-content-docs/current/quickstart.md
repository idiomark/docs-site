---
title: Inicio rápido | Idiomark
description: Ponte en marcha con Idiomark en 5 minutos. Extrae, crea y usa perfiles de personalidad de IA con nuestra CLI y SDK.
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Inicio rápido con Idiomark

Ponte en marcha con Idiomark en 5 minutos.

## Requisitos previos

:::note Antes de empezar
Asegúrate de tener instalado lo siguiente:
- **Node.js 18+** (se recomienda LTS)
- **pnpm 9+** (o el equivalente con npm)

Puedes verificarlo con: `node --version && pnpm --version`
:::

## Instalación

```bash
# Install the CLI globally
npm install -g @idiomark/cli

# Or use with pnpm
pnpm add -g @idiomark/cli
```

## Tu primer archivo Idiomark

<Tabs>
  <TabItem value="demo" label="Usar archivo demo" default>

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
  <TabItem value="extract" label="Extraer el tuyo">

```bash
# Extract from your platforms
idiomark extract --twitter --github --output me.idiomark

# View your personality
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="Extensión de navegador ⭐">

:::tip ¡Sin necesidad de código!
La extensión de navegador es la forma más rápida de probar Idiomark. Inyecta personalidades directamente en ChatGPT y Claude sin escribir código: perfecta para experimentar rápido.
:::

```bash
# Build the extension
cd packages/browser-extension
pnpm install
pnpm run build

# Load in Chrome: chrome://extensions/ → Developer Mode → Load Unpacked → select "dist"
# Load in Firefox: about:debugging → Load Temporary Add-on → select "dist/manifest.json"
```

Después:
1. Ve a [chat.openai.com](https://chat.openai.com) o [claude.ai](https://claude.ai)
2. Haz clic en el icono de la extensión de Idiomark
3. Selecciona una personalidad (o importa tu archivo .idiomark)
4. Empieza a chatear: tus respuestas de IA ya tienen personalidad

Consulta la [Guía de la extensión de navegador](browser-extension.md) para la documentación completa.

  </TabItem>
</Tabs>

## Prueba el servidor de inferencia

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

## Uso del SDK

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

## Próximos pasos

- Lee la [Referencia de la CLI](cli.md)
- Consulta la [Guía del SDK](sdk.md)
- Entiende el [Formato de archivo Idiomark](format.md)
- Aprende a [Construir adaptadores](./adapters-guide.md)

## Solución de problemas {#troubleshooting}

:::warning Arreglos rápidos para errores comunes
Si algo va mal, estas son las soluciones más probables:
- **Comando no encontrado**: instala globalmente con `npm install -g @idiomark/cli` o usa `npx @idiomark/cli`
- **Errores de módulos**: ejecuta `pnpm install` desde la raíz del monorepo para enlazar los workspaces
- **Fallos de validación**: usa `idiomark validate --strict` para mensajes de error detallados
- **Conflictos de puertos**: si el puerto 3000 está en uso, especifica otro: `idiomark serve demo.idiomark -p 3001`
:::

### "idiomark: command not found"
- Asegúrate de haber instalado globalmente: `npm install -g @idiomark/cli`
- Comprueba que tu PATH está bien configurado
- Prueba con `npx idiomark` en su lugar

### "Cannot find module '@idiomark/core'"
- Asegúrate de estar en la raíz del monorepo
- Ejecuta `pnpm install` para enlazar los workspaces

### Errores de validación
- Ejecuta `idiomark validate --strict` para mensajes de error detallados
- Comprueba que tu archivo .idiomark coincide con la [especificación](spec.md)
