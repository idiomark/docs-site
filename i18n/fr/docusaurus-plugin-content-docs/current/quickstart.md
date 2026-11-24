---
title: Démarrage rapide | Idiomark
description: Lancez-vous avec Idiomark en 5 minutes. Extrayez, créez et utilisez des profils de personnalité IA avec notre CLI et notre SDK.
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Démarrage rapide avec Idiomark

Lancez-vous avec Idiomark en 5 minutes.

## Prérequis

:::note Avant de commencer
Assurez-vous d'avoir installé :
- **Node.js 18+** (LTS recommandé)
- **pnpm 9+** (ou l'équivalent npm)

Vous pouvez vérifier avec : `node --version && pnpm --version`
:::

## Installation

```bash
# Installer la CLI globalement
npm install -g @idiomark/cli

# Ou utiliser avec pnpm
pnpm add -g @idiomark/cli
```

## Votre premier fichier Idiomark

<Tabs>
  <TabItem value="demo" label="Utiliser le fichier de démo" default>

```bash
# Cloner le dépôt (ou télécharger demo.idiomark)
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Valider le fichier de démo
idiomark validate examples/demo.idiomark

# Afficher les infos de personnalité
idiomark info examples/demo.idiomark

# Démarrer le serveur d'inférence
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="Extraire les vôtres">

```bash
# Extraire de vos plateformes
idiomark extract --twitter --github --output me.idiomark

# Afficher votre personnalité
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="Extension navigateur ⭐">

:::tip Aucun code requis !
L'extension navigateur est le moyen le plus rapide d'essayer Idiomark. Injectez des personnalités directement dans ChatGPT et Claude sans écrire une ligne de code — parfait pour expérimenter rapidement !
:::

```bash
# Construire l'extension
cd packages/browser-extension
pnpm install
pnpm run build

# Charger dans Chrome : chrome://extensions/ → Mode développeur → Charger l'extension non empaquetée → sélectionner « dist »
# Charger dans Firefox : about:debugging → Charger un module complémentaire temporaire → sélectionner « dist/manifest.json »
```

Ensuite :
1. Rendez-vous sur [chat.openai.com](https://chat.openai.com) ou [claude.ai](https://claude.ai)
2. Cliquez sur l'icône de l'extension Idiomark
3. Sélectionnez une personnalité (ou importez votre fichier .idiomark)
4. Commencez à discuter — les réponses de votre IA ont désormais de la personnalité !

Consultez le [Guide de l'extension navigateur](browser-extension.md) pour la documentation complète.

  </TabItem>
</Tabs>

## Tester le serveur d'inférence

```bash
# Démarrer le serveur
idiomark serve examples/demo.idiomark

# Dans un autre terminal, le tester
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# Vérifier la santé
curl http://localhost:3000/health

# Afficher la personnalité chargée
curl http://localhost:3000/personality
```

## Utilisation du SDK

```bash
# Créer un nouveau projet
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# Installer le SDK
pnpm add @idiomark/sdk

# Créer index.js
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# L'exécuter
node index.js
```

## Prochaines étapes

- Lire la [Référence CLI](cli.md)
- Découvrir le [Guide du SDK](sdk.md)
- Comprendre le [format de fichier Idiomark](format.md)
- Apprendre à [construire des adaptateurs](./adapters-guide.md)

## Dépannage {#troubleshooting}

:::warning Solutions rapides aux erreurs courantes
Si quelque chose ne fonctionne pas, voici les solutions les plus probables :
- **Commande introuvable** : installez globalement avec `npm install -g @idiomark/cli` ou utilisez `npx @idiomark/cli`
- **Erreurs de module** : exécutez `pnpm install` depuis la racine du monorepo pour lier les workspaces
- **Échecs de validation** : utilisez `idiomark validate --strict` pour des messages d'erreur détaillés
- **Conflits de port** : si le port 3000 est occupé, spécifiez-en un autre : `idiomark serve demo.idiomark -p 3001`
:::

### « idiomark: command not found »
- Vérifiez que vous avez installé globalement : `npm install -g @idiomark/cli`
- Vérifiez que votre PATH est correctement configuré
- Essayez plutôt `npx idiomark`

### « Cannot find module '@idiomark/core' »
- Assurez-vous d'être à la racine du monorepo
- Exécutez `pnpm install` pour lier les workspaces

### Erreurs de validation
- Exécutez `idiomark validate --strict` pour des messages d'erreur détaillés
- Vérifiez que votre fichier .idiomark respecte la [spécification](spec.md)
