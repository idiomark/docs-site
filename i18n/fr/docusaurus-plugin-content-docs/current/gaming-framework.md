# Framework d'adaptateurs gaming

Adaptateurs Idiomark pour extraire des données de personnalité des plateformes et jeux vidéo.

## Vue d'ensemble {#overview}

Le framework gaming fournit des adaptateurs pour analyser le comportement de jeu, les schémas de communication et les préférences gaming sur plusieurs plateformes :

| Plateforme | Catégorie | Sources de données | Statut |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | Sandbox | Journaux serveur, chat, statistiques | ✅ Stable |
| [Roblox](./adapters/roblox.md) | MMO | Profil utilisateur, jeux, amis | ✅ Stable |
| [VRChat](./adapters/vrchat.md) | VR/Social | Profil, mondes, chat | ✅ Stable |
| [Fortnite](./adapters/fortnite.md) | Battle Royale | Statistiques de joueur, historique de matchs | ✅ Stable |

## Signaux de personnalité extraits

Tous les adaptateurs gaming extraient des signaux de personnalité cohérents :

### Analyse du style de jeu

| Style | Description | Plateformes |
|--------|-------------|------------|
| **Builder** | Construction créative, focus design | Minecraft, Roblox |
| **Fighter** | Orienté combat, compétitif | Fortnite, Minecraft (PvP) |
| **Explorer** | Découverte, focus aventure | Minecraft, VRChat |
| **Social** | Multijoueur, porté par la communauté | Roblox, VRChat, Minecraft |
| **Creator** | Création de contenu, avatars, mondes | Roblox, VRChat, Minecraft |

### Dimensions de valeurs

| Valeur | Indicateurs | Cas d'usage |
|-------|-----------|----------|
| **Cooperation** | Aider les autres, travail d'équipe, partage | Comportement de jeu multijoueur |
| **Creativity** | Construire, concevoir, personnaliser | Choix d'avatar, création de mondes |
| **Leadership** | Guider les autres, organiser | Mener une escouade, organiser des événements |
| **Exploration** | Découverte, variété | Nouveaux jeux, diversité des mondes |
| **Competitiveness** | Taux de victoire, ratio K/D | Jeu axé sur la performance |
| **Strategic Thinking** | Planification, tactiques | Régularité des bons classements |

### Analyse de la communication

- **Expressions courantes** - Expressions et terminologie récurrentes
- **Usage des emojis** - Préférences et fréquence des emojis
- **Détection d'argot** - Terminologie spécifique aux jeux (ex. « oof », « gg », « EZ »)
- **Schémas de messages** - Taux d'initiation, temps de réponse, longueur moyenne

### Profil d'intérêts

- **Jeux/modes favoris** - Contenu le plus joué
- **Préférences de plateforme** - Préférences de genre et de type
- **Connexions sociales** - Amis, groupes, communautés
- **Intérêts créateurs** - Développeurs et créateurs suivis

## Installation

```bash
# Install all gaming adapters
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# Or install individually
npm install @idiomark/adapter-minecraft
```

## Exemples d'usage

### Analyse multi-plateformes

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// Extract from multiple gaming platforms
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// Combine for comprehensive gaming personality profile
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### Usage CLI

```bash
# Minecraft - Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extract user profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extract profile and worlds
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extract player stats
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## Notes spécifiques aux plateformes

### Minecraft
- **Source de données** : fichiers journaux du serveur (local)
- **Authentification** : accès par chemin de fichier
- **Limites de débit** : aucune (analyse de fichiers locaux)
- **Signaux uniques** : style de jeu (builder, fighter, explorer), coopération, créativité, tendance PvP

### Roblox
- **Source de données** : API Web Roblox
- **Authentification** : cookie `.ROBLOSECURITY`
- **Limites de débit** : 60 requêtes/minute
- **Signaux uniques** : préférences de genre de jeu, social vs solo, intérêts d'avatar

### VRChat
- **Source de données** : API VRChat
- **Authentification** : jeton d'authentification
- **Limites de débit** : 100 requêtes/minute
- **Signaux uniques** : diversité des mondes, personnalisation d'avatar, préférences sociales

### Fortnite
- **Source de données** : API de trackers tiers (Epic ne fournit pas d'API publique)
- **Authentification** : clé API d'un service de tracker
- **Limites de débit** : 60 requêtes/minute (varie selon le tracker)
- **Signaux uniques** : analyse K/D, compétitivité, travail d'équipe (duo/escouade), style de jeu

## Intégration Idiomark

Tous les adaptateurs gaming suivent l'interface d'adaptateur Idiomark :

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

La sortie est compatible avec l'extraction du cœur Idiomark :

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## Étendre le framework gaming

Pour ajouter un nouvel adaptateur gaming :

1. **Créer le paquet d'adaptateur**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **Implémenter l'extraction des signaux de personnalité**
   - Style de jeu (builder, fighter, explorer, etc.)
   - Valeurs (coopération, compétitivité, etc.)
   - Schémas de communication
   - Profil d'intérêts

3. **Suivre les conventions de nommage**
   - Paquet : `@idiomark/adapter-{game}`
   - Classe : `{Game}Adapter`
   - Types : `{Game}Auth`, `{Game}User`, etc.

4. **Mettre à jour le registre**
   Ajoutez une entrée dans `packages/adapters/registry.json`

## Matrice de comparaison

| Fonctionnalité | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| Analyse de chat | ✅ | ⚠️ Limité | ✅ | ❌ N/A |
| Historique de jeu | ✅ Mondes joués | ✅ Liste de jeux | ✅ Visites de mondes | ✅ Matchs |
| Statistiques de joueur | ✅ Déduites | ✅ Publiques | ✅ Publiques | ✅ Statistiques complètes |
| Données d'amis | ✅ Si journalisées | ✅ Complètes | ✅ Complètes | ❌ N/A |
| Données de succès | ✅ Analyse des logs | ⚠️ Limité | ⚠️ Limité | ✅ Données de saison |
| Temps réel | ❌ | ❌ | ✅ Partiel | ❌ |
| Accès API | ❌ (basé fichiers) | ✅ | ✅ | ✅ (via tracker) |

## Contribution

Voir [contributing.md](./contributing.md) pour les recommandations générales de contribution.

Pour contribuer aux adaptateurs gaming :
- Testez avec de vraies données de jeu quand possible
- Respectez les limites de débit des API
- Gérez les échecs d'authentification avec souplesse
- Documentez les particularités spécifiques aux plateformes
- Incluez des exemples dans le README de l'adaptateur

## Licence

BUSL 1.1

## Voir aussi

- [Documentation du framework d'adaptateurs](adapter-framework.md)
- [Recommandations qualité des adaptateurs](adapter-quality.md)
- [Guide communautaire](community-guide.md)
