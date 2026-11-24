# Architecture du fluxe OAuth d'Idiomark

## Objectif

Idiomark est conçu pour la **souveraineté numérique de l'utilisateur** — les utilisateurs extraient leurs PROPRES données de personnalité via l'authentification OAuth officielle. Ceci n'est PAS un outil de scraping.

## Modèles d'authentification

### 1. OAuth 2.0 (recommandé pour la souveraineté de l'utilisateur)

**Flux :**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Plateforme   │         │   Utilisateur   │
│   (Web UI)  │         │   (GitHub,   │         │  (Navigateur)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Clic sur                    │                  2. Redirection
      « Connect »                      │                  vers la connexion
              │                            │                 de la plateforme
              ▼                            │
    Génère                       ◄────────────────────────┘
   state+nonce
      & redirige
       vers la
    plateforme
       │
       │
    3. Stocke
     state
   (session)
       │
       │
    4. Redirige
    l'utilisateur avec :
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     L'utilisateur se connecte           │
│     & accorde la permission     │
│     à son PROPRE compte     │
└────────────┬────────────────┘
             │
   5. La plateforme
    redirige
   en retour avec :
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   Idiomark reçoit le callback      │
│   - Vérifie state           │
│   - Échange code contre token │
│   - Stocke le token de façon sécurisée    │
└────────────┬────────────────┘
             │
   6. Utilise le token
   pour récupérer les
   PROPRES
   DONNÉES
   DE
   L'UTILISATEUR
   AUTHENTIFIÉ
```

**Points clés :**
- L'utilisateur accorde l'accès à **SON PROPRE COMPTE**
- Le token n'accorde l'accès qu'aux **données de l'utilisateur authentifié**
- Idiomark ne peut pas récupérer les données d'autres utilisateurs
- Le scope est explicite (par ex. `read:org`, `read:user`)

---

### 2. Token de bot (Discord, Slack, Telegram)

**Modèle :**
```
L'utilisateur crée un bot sur la plateforme → Obtient un token de bot → Invite le bot sur SES serveurs
```

**Accès :**
- Le bot ne peut accéder qu'aux **serveurs/canaux où il est invité**
- Le bot ne peut pas accéder aux serveurs sans invitation
- Le bot ne voit que les messages de ces serveurs

**Sécurité :**
- Le token de bot doit être un **secret côté serveur** (jamais exposé dans le code client)
- L'utilisateur doit inviter le bot lui-même (Idiomark ne peut pas inviter automatiquement)

---

### 3. Import de fichiers locaux (Signal, WhatsApp)

**Modèle :**
```
L'utilisateur exporte les données de la plateforme → Charge le fichier .idiomark/.db → Le parseur lit le fichier local
```

**Accès :**
- Lit **uniquement le fichier exporté localement**
- Aucun accès API requis
- L'utilisateur fournit explicitement le fichier

**Sécurité :**
- Le traitement s'effectue **uniquement côté client**
- Aucune donnée envoyée à un serveur externe
- Le fichier est supprimé après l'analyse

---

### 4. Cookie de session/Scraping (TikTok, Behance)

**Modèle :**
```
L'utilisateur fournit des cookies de session → Scraper le profil public → Fragile, peut violer les CGU
```

**Accès :**
- **Données publiques uniquement** (ce que tout le monde peut voir)
- Fragile (les cookies expirent, les plateformes bloquent les scrapers)
- Peut violer les conditions d'utilisation de la plateforme

**Avertissement :**
- Déconseillé pour un usage sérieux
- À utiliser uniquement lorsqu'aucune API officielle n'existe
- À signaler clairement comme « scraping » dans l'interface

---

## Liste de contrôle d'implémentation

### Pour chaque adaptateur OAuth

- [ ] Enregistrer l'application OAuth sur le portail développeur de la plateforme
- [ ] Définir l'URI de redirection : `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] Stocker `client_id` et `client_secret` dans des variables d'environnement
- [ ] Implémenter le paramètre state pour prévenir les attaques CSRF
- [ ] Stocker les tokens d'accès de façon sécurisée (cookies httpOnly ou base de données chiffrée)
- [ ] Prendre en charge le refresh token (si la plateforme le fournit)
- [ ] Gérer élégamment l'expiration des tokens
- [ ] Fournir un bouton « Déconnexion » pour révoquer l'accès

### Exigences de sécurité

- **Ne jamais** stocker les tokens dans localStorage (vulnérable aux attaques XSS)
- **Ne jamais** exposer `client_secret` dans le code côté client
- **Toujours** utiliser HTTPS pour les callbacks OAuth
- **Toujours** valider le paramètre state au callback
- **Toujours** utiliser PKCE (Proof Key for Code Exchange) pour les clients publics

---

## URLs OAuth propres à chaque plateforme

### GitHub
- **URL d'authentification :** `https://github.com/login/oauth/authorize`
- **URL de token :** `https://github.com/login/oauth/access_token`
- **Scopes :** `read:user`, `read:org`, `repo` (pour les dépôts privés)
- **Documentation :** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **URL d'authentification :** `https://twitter.com/i/oauth2/authorize`
- **URL de token :** `https://api.twitter.com/2/oauth2/token`
- **Scopes :** `tweet.read`, `users.read`, `like.read`
- **Documentation :** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **URL d'authentification :** `https://www.reddit.com/api/v1/authorize`
- **URL de token :** `https://www.reddit.com/api/v1/access_token`
- **Scopes :** `read`, `identity`, `history`, `subscribe`
- **Documentation :** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **URL d'authentification :** `https://discord.com/oauth2/authorize`
- **URL de token :** `https://discord.com/api/oauth2/token`
- **Scopes :** propres au bot (`identify`, `guilds`, `messages.read`)
- **Documentation :** https://discord.com/developers/docs/topics/oauth2

---

## Exemple : gestionnaire de callback (Next.js App Router)

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Gérer les erreurs
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Vérifier state (protection CSRF)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Échanger le code contre un token
  const token = await exchangeCodeForToken(params.platform, code)

  // Stocker le token de façon sécurisée (cookie httpOnly)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 jours
    path: '/'
  })

  return response
}
```

---

## Stratégie de stockage des tokens

### Recommandé : session côté serveur

```
┌─────────────────────────────────────┐
│  Callback OAuth                 │
│  - Échange code contre token       │
│  - Crée une session chiffrée       │
│  - Renvoie un cookie httpOnly        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Requêtes API suivantes         │
│  - Cookie envoyé automatiquement    │
│  - Le serveur déchiffre la session      │
│  - Le serveur effectue l'appel API       │
│  - Renvoie les données au client      │
└─────────────────────────────────────┘
```

### Déconseillé : stockage côté client

```
❌ localStorage - Vulnérable aux attaques XSS
❌ sessionStorage - Vulnérable aux attaques XSS
❌ Paramètres d'URL - Consignés dans les journaux d'accès
```

---

## Déclaration de confidentialité et d'éthique

**Idiomark est conçu pour :**
- ✅ L'extraction par les utilisateurs de leur PROPRE empreinte numérique
- ✅ La création de profils de personnalité portables
- ✅ La souveraineté sur les données personnelles

**Idiomark n'est PAS conçu pour :**
- ❌ Scraper les données publiques d'autrui
- ❌ La surveillance ou les vérifications d'antécédents
- ❌ L'accès à des données privées sans consentement
- ❌ Le renseignement concurrentiel

**Les utilisateurs doivent :**
- N'extraire des données que des comptes qu'ils possèdent
- Disposer d'une autorisation explicite pour les données consultées
- Respecter les conditions d'utilisation des plateformes
- Se conformer aux lois sur la protection des données (RGPD, CCPA)

---

*Dernière mise à jour : 2025-02-12*
