# FAQ Idiomark

Questions fréquentes à propos d'Idiomark.

---

## Table des matières

1. [Questions générales](#general-questions)
2. [Questions techniques](#technical-questions)
3. [Confidentialité & sécurité](#privacy--security)
4. [Intégration](#integration)
5. [Business](#business)
6. [Dépannage](#troubleshooting)

---

## Questions générales {#general-questions}

### Qu'est-ce qu'Idiomark ?

**Idiomark** est un standard ouvert pour extraire, structurer et standardiser la personnalité et le style de communication humains pour les applications IA. Il permet aux systèmes d'IA de communiquer d'une manière qui correspond à votre voix unique.

Pensez-y comme :

- **OAuth** pour l'autorisation de personnalité
- **RSS** pour les flux de personnalité
- **ActivityPub** pour la fédération de personnalité

### Pourquoi ai-je besoin d'Idiomark ?

L'inférence IA actuelle est banalisée. Que vous utilisiez OpenRouter, Anthropic ou des modèles open source, tous génèrent par défaut des réponses corporate génériques.

Idiomark résout le **problème de personnalité post-inférence** en :

1. **Préservant votre voix** - Maintenir votre style de communication à travers vos interactions IA
2. **Cohérence de marque** - Garantir que les agents IA représentent correctement votre marque
3. **Personnalisation à l'échelle** - Déployer votre personnalité sur plusieurs services IA simultanément
4. **Portabilité** - Déplacer votre personnalité entre fournisseurs sans réentraînement

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Idiomark est-il sûr ?

Oui. Idiomark est conçu selon des principes privacy-first :

- **Local-first** - Le traitement des données se fait sur votre machine
- **Pas de stockage brut** - Les données brutes des plateformes ne sont pas stockées de manière permanente
- **Contrôle utilisateur** - Vous possédez et contrôlez votre fichier `.idiomark`
- **Transparent** - Protocole open source, auditable par tous
- **Droit à la suppression** - Supprimez votre fichier `.idiomark` à tout moment

### À qui s'adresse Idiomark ?

- **Particuliers** - Préservez votre voix personnelle dans les interactions IA
- **Créateurs de contenu** - Maintenez la cohérence de marque dans le contenu généré par IA
- **Développeurs** - Ajoutez des couches de personnalité aux applications IA
- **Entreprises** - Déployez une voix de marque cohérente dans le service client
- **Chercheurs** - Étudiez les schémas de personnalité et les styles de communication

### Quelle est la différence entre Idiomark et l'ingénierie de prompts ?

| Aspect          | Ingénierie de prompts  | Idiomark                        |
| --------------- | ------------------- | -------------------------- |
| **Méthode**      | Instructions manuelles | Extraction de données structurées |
| **Cohérence** | Varie selon le modèle     | Indépendante du modèle             |
| **Précision**    | Subjective          | Métriques quantifiables       |
| **Scalabilité** | Manuelle par prompt   | Un fichier, de nombreux usages        |
| **Portabilité** | Spécifique au fournisseur   | Standard universel         |

---

## Questions techniques {#technical-questions}

### Comment fonctionne l'extraction ?

Le processus d'extraction suit trois étapes :

1. **Authentification** - Flux OAuth 2.0 vers les plateformes autorisées
2. **Collecte de données** - Récupération des publications, commentaires et réactions récents
3. **Analyse** - Le traitement NLP extrait :
   - Les dimensions de voix (ton, formalité, humour, sarcasme)
   - Les schémas de communication (longueur des phrases, usage des emojis)
   - Les domaines de connaissance (sujets, domaines d'expertise)
   - Les valeurs et croyances (sentiment sur les sujets clés)

```bash
# Single command extraction
idiomark extract --twitter --github --output me.idiomark
```

### Quelles plateformes sont supportées ?

| Plateforme    | Statut  | Types de données                   |
| ----------- | ------- | ---------------------------- |
| Twitter     | Planifié | Tweets, réponses, likes       |
| GitHub      | Planifié | Issues, PR, commentaires, dépôts |
| Reddit      | Planifié | Publications, commentaires, upvotes     |
| LinkedIn    | Feuille de route | Publications, commentaires              |
| Mastodon    | Feuille de route | Publications, boosts                |
| YouTube     | Feuille de route | Commentaires, transcriptions        |
| Discord     | Feuille de route | Messages                     |
| Générique/RSS | Planifié | Tout contenu basé sur des flux       |

Vous voulez ajouter une plateforme ? Voir le [Guide des adaptateurs](./adapters-guide.md).

### Qu'est-ce que le format de fichier .idiomark ?

Un fichier `.idiomark` est un document JSON contenant des données de personnalité structurées :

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

Voir [format.md](./format.md) pour la documentation complète du schéma.

### Combien de données faut-il pour une extraction précise ?

| Minimum   | Recommandé | Optimal       |
| --------- | ----------- | ------------- |
| 500 mots | 2 500 mots | 10 000+ mots |
| ~50 publications | ~250 publications  | ~1 000+ publications |
| 1 mois   | 6 mois    | 12+ mois    |

Moins de données signifie des scores de confiance plus faibles. Le protocole inclut des métriques de confiance pour toutes les dimensions de personnalité.

### Puis-je modifier mon fichier .idiomark ?

Oui. Les fichiers `.idiomark` sont du JSON lisible par l'humain. Vous pouvez ajuster manuellement les valeurs :

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

Après modification, validez avec :

```bash
idiomark validate my-file.idiomark
```

### Comment Idiomark gère-t-il les différentes langues ?

La spécification actuelle (v1.0.0) est principalement conçue pour le contenu anglais. Le support multilingue est prévu pour les versions futures.

Pour le contenu non anglais :

- L'extraction de base peut fonctionner mais la confiance sera plus faible
- Envisagez une édition manuelle du fichier `.idiomark` après l'extraction
- Participez à la discussion sur le support multilingue dans le dépôt

### Quels modèles d'IA fonctionnent avec Idiomark ?

Idiomark est **indépendant des modèles** par conception. Il fonctionne avec tout modèle d'IA acceptant des prompts système ou du contexte :

| Modèle        | Méthode d'intégration | Testé  |
| ------------ | ------------------ | ------- |
| GPT-4        | Prompt système      | Oui     |
| GPT-3.5      | Prompt système      | Oui     |
| Claude 3     | Prompt système      | Oui     |
| Llama 2      | Préfixe de prompt      | Planifié |
| Mistral      | Préfixe de prompt      | Planifié |
| Modèles locaux | Injection de prompt   | Oui     |

---

## Confidentialité & sécurité {#privacy--security}

### Où vont mes données ?

**Nulle part où vous ne l'indiquez pas.**

- L'extraction se fait **localement** sur votre machine
- Le fichier `.idiomark` est stocké **localement** par défaut
- Vous choisissez où utiliser votre fichier de personnalité
- Les services cloud optionnels nécessitent un accord explicite

### OAuth est-il sécurisé ?

Oui. Idiomark utilise OAuth 2.0, le standard de l'industrie, avec les mesures de sécurité suivantes :

- **Scopes minimaux** - Ne demande qu'un accès en lecture au contenu public
- **Stockage des jetons** - Jetons stockés localement, jamais envoyés à des tiers
- **Révocables** - Révoquez l'accès à tout moment via les paramètres de la plateforme

| Plateforme | Scopes requis                 |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### Puis-je supprimer mon profil ?

Oui. Pour supprimer complètement vos données Idiomark :

1. Supprimez votre ou vos fichiers `.idiomark`
2. Révoquez les jetons OAuth dans les paramètres des plateformes
3. Effacez les données en cache dans `~/.idiomark/`

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### Et les messages privés ?

Idiomark **n'accède jamais aux messages privés**. Seul le contenu public/publié est analysé :

- Tweets (publics)
- Issues/PR GitHub (publiques)
- Publications/commentaires Reddit (publics)
- Articles de blog (publics)

Les conversations privées (DM, dépôts privés) sont exclues.

### Mon fichier .idiomark est-il chiffré ?

Par défaut, les fichiers `.idiomark` sont du JSON en clair pour la lisibilité et la portabilité. Pour les applications sensibles :

- Chiffrez au repos avec la méthode de votre choix
- Utilisez des variables d'environnement pour les clés API
- Ne commitez jamais de fichiers `.idiomark` dans des dépôts publics

Les versions futures pourraient inclure un support de chiffrement intégré.

### Quelqu'un d'autre peut-il utiliser mon fichier .idiomark ?

Votre fichier `.idiomark` représente votre personnalité publique. S'il est partagé, d'autres pourraient générer du contenu dans votre voix.

**Bonnes pratiques :**

- Traitez les fichiers `.idiomark` comme des profils de réseaux sociaux publics
- N'incluez pas d'informations sensibles dans les métadonnées
- Envisagez le filigranage ou la vérification de signature pour un usage commercial

---

## Intégration {#integration}

### Comment utiliser Idiomark avec les modèles d'IA ?

#### Méthode CLI

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### Méthode SDK (JavaScript)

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

#### Méthode SDK (Python)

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

### Idiomark fournit-il une API ?

Oui. L'API d'inférence Idiomark est disponible pour la production :

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

Voir [sdk.md](./sdk.md) pour la documentation API complète.

### Puis-je utiliser Idiomark avec mes prompts existants ?

Oui. Idiomark fonctionne comme une **surcouche de prompt système** :

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

La personnalité Idiomark augmente vos instructions plutôt que de les remplacer.

### Comment intégrer Idiomark dans mon application ?

1. **CLI** - Utilisez la commande `idiomark serve` pour le développement local
2. **SDK** - Installez `@idiomark/sdk` (JavaScript) ou `idiomark-sdk` (Python)
3. **API** - Utilisez l'API d'inférence hébergée pour la production
4. **Personnalisé** - Implémentez le protocole directement (voir [spec.md](spec.md))

### Idiomark fonctionne-t-il avec les agents ?

Oui. Idiomark est idéal pour les systèmes d'agents :

```typescript
// AutoGPT example
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // Agent will communicate in brand voice
});
```

### Puis-je combiner plusieurs personnalités ?

Oui. Mélangez plusieurs fichiers `.idiomark` :

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primary, 30% secondary
  },
);
```

---

## Business {#business}

### Idiomark est-il gratuit ?

Le **protocole** est gratuit et open source (licence MIT).

| Composant           | Tarification                       |
| ------------------- | ----------------------------- |
| Outil CLI            | Gratuit                          |
| Spécification du protocole       | Gratuit                          |
| SDK                 | Gratuit                          |
| API d'inférence       | Freemium (palier gratuit généreux) |
| Registre            | Freemium                      |
| Fonctionnalités entreprise | Payant                          |

### Puis-je utiliser Idiomark commercialement ?

Oui. Le protocole est sous licence MIT, qui autorise l'usage commercial :

- Créer des produits basés sur Idiomark
- Revendre des services propulsés par Idiomark
- Créer des extensions propriétaires
- Pas d'attribution requise (mais appréciée)

### Et l'autre Idiomark ?

Oui, nous connaissons l'autre. Nous allons nous approprier l'acronyme.

Cherchez « Idiomark protocol » dans 6 mois. Devinez ce qui sort en premier ?

### Quel est le modèle économique ?

En suivant le playbook « Red Hat + Docker » :

1. **Protocole ouvert** - Adoption communautaire, croissance de l'écosystème
2. **Infra propriétaire** - Services gérés que les entreprises paieront
3. **Le standard devient un rempart** - Avantage du premier entrant sur la couche de personnalité

**Sources de revenus :**

- Extraction gérée (GUI en un clic)
- Registre de personnalités (stockage chiffré)
- API d'inférence (partage de revenus)
- Tableau de bord analytique (veille de marque)
- Déploiements entreprise (marque blanche)

### Puis-je contribuer ?

Oui. Voir [contributing.md](./contributing.md) pour les recommandations.

Domaines ayant besoin de contributions :

- Adaptateurs de plateforme
- Support des langues
- Implémentations de SDK
- Améliorations de la documentation

---

## Dépannage {#troubleshooting}

### « idiomark: command not found »

**Cause :** CLI non installée ou absente du PATH

**Solutions :**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli extract --twitter

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### « Cannot find module '@idiomark/core' »

**Cause :** problème de liaison d'espace de travail dans le monorepo

**Solutions :**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### « OAuth authorization failed »

**Cause :** jeton OAuth expiré ou révoqué

**Solutions :**

```bash
# Clear cached tokens
rm -rf ~/.idiomark/tokens/

# Re-authenticate
idiomark extract --twitter --github
```

### « Validation failed: confidence out of range »

**Cause :** une édition manuelle a introduit des valeurs invalides

**Solutions :**

- Tous les scores 0-1 doivent être entre 0,0 et 1,0
- Les scores de confiance doivent être de 0,0 à 1,0
- Exécutez `idiomark validate --strict` pour des erreurs détaillées

### « Rate limit exceeded »

**Cause :** limite de débit de la plateforme atteinte

**Solutions :**

```bash
# Wait for rate limit to reset
# Twitter: 3 hours, GitHub: 1 hour, Reddit: 1 minute

# Reduce sample size
idiomark extract --twitter --sample-size 500

# Extract from fewer sources
idiomark extract --github  # instead of --twitter --github --reddit
```

### « Personality output doesn't match my voice »

**Cause :** données insuffisantes ou limites de l'analyse

**Solutions :**

```bash
# Increase sample size
idiomark extract --sample-size 5000

# Extract from more platforms
idiomark extract --twitter --github --reddit

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### « Server won't start on port 3000 »

**Cause :** port déjà utilisé

**Solutions :**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### Obtenir davantage d'aide

- Consultez les [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- Rejoignez le Discord (bientôt disponible)
- Lisez la [spécification complète](./spec.md)
- Consultez la [Référence CLI](./cli.md) et le [Guide SDK](./sdk.md)

---

Encore des questions ? [Ouvrez une issue](https://github.com/idiomark/idiomarkengine/issues/new) ou lancez une discussion.
