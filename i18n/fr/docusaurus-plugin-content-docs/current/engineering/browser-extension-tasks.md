# Extension navigateur Idiomark - Tâches restantes

## ✅ Terminé (local uniquement)
- [x] Détection de plateforme (ChatGPT, Claude, Perplexity)
- [x] Stockage local des profils (chrome.storage.local)
- [x] Construction du prompt de personnalité
- [x] Injection de profil via content scripts
- [x] Indicateur visuel (badge de profil actif)
- [x] Profils d'exemple inclus
- [x] Gestion de la navigation SPA

## 🚧 Composants manquants

### Priorité haute

#### 1. Backend API Idiomark Cloud
**Statut :** bloqué sur le déploiement de l'API externe
**Fichiers :** aucun (nouveau service)
**Effort :** 2-3 jours

**Points de terminaison nécessaires :**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**Stack technique :** Fastify/Express + PostgreSQL + Redis

---

#### 2. Chiffrement réel (Libsodium)
**Statut :** modèle uniquement
**Fichiers :** `packages/browser-extension/src/services/cloud-api.ts`
**Effort :** 1 jour

**Actuel :**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**Nécessaire :**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. Support de la plateforme X (Twitter)
**Statut :** non démarré
**Fichiers :** créer `src/content-scripts/x.ts`
**Effort :** 4-6 heures

**Spécificités de la plateforme :**
- Injection dans le composeur de tweets (pas une interface de chat)
- Gestion de la limite de caractères (280)
- Logique d'insertion de hashtags
- Sélecteurs UI différents (intégration Grok)

---

#### 4. Support de la plateforme Copilot
**Statut :** non démarré
**Fichiers :** créer `src/content-scripts/copilot.ts`
**Effort :** 4-6 heures

**Spécificités de la plateforme :**
- Intégration au chat Bing
- OAuth de compte Microsoft
- Structure de contexte de conversation différente

---

### Priorité moyenne

#### 5. UI d'édition de profil
**Statut :** modèle uniquement (popup.html existe mais est basique)
**Fichiers :** `src/popup.ts`, `src/popup.html`, `src/popup.css`
**Effort :** 3-5 jours

**Fonctionnalités nécessaires :**
- Curseurs de personnalité en temps réel (ton, formalité, humour, etc.)
- Aperçu en direct du prompt généré
- Constructeur visuel de traits
- Sélecteur d'emoji pour les principaux emojis
- Éditeur de domaines de connaissances
- Éditeur de sentiment des valeurs

---

#### 6. Analytique d'usage
**Statut :** non démarré
**Fichiers :** `packages/browser-extension/src/services/analytics.ts`
**Effort :** 2-3 jours

**Événements à suivre :**
- Événements d'injection de profil
- Usage des plateformes (les plus utilisées)
- Taux d'erreur
- Succès/échec de synchronisation
- Création/suppression de profils

**Vie privée :** anonyme, local uniquement (aucune donnée utilisateur envoyée aux serveurs)

---

### Priorité basse (souhaitable)

#### 7. Partage/export de profil
**Statut :** non démarré
**Effort :** 2-3 jours

**Fonctionnalités :**
- Exporter le profil en fichier .idiomark
- Copier le lien de partage dans le presse-papiers
- QR code pour l'import mobile
- Bascule profil public/privé

---

#### 8. Publication sur le Chrome Web Store
**Statut :** pas prêt
**Effort :** 1 semaine

**Liste de vérification :**
- [ ] Créer la fiche du store (captures d'écran, description)
- [ ] Paiement des 5 $ de frais de développeur
- [ ] Page de politique de confidentialité
- [ ] Conditions d'utilisation
- [ ] Soumettre à revue
- [ ] Gérer le processus de revue

---

## Affectation recommandée des agents

**Agent 1 : Backend API Cloud** (agent polyvalent)
- Construire le serveur API Fastify/Express
- Implémenter tous les points de terminaison
- Configuration du schéma PostgreSQL
- Couche de cache Redis
- Gestion des tokens OAuth

**Agent 2 : Content script plateforme X** (agent polyvalent)
- Créer `src/content-scripts/x.ts`
- Implémenter la détection du composeur de tweets
- Gestion de la limite de caractères
- Logique hashtag/mention
- Tester l'injection dans l'interface Grok

**Agent 3 : Chiffrement Libsodium** (agent polyvalent)
- Remplacer l'encodage base64 par un vrai chiffrement
- Générer les paires de clés
- Chiffrer/déchiffrer les profils
- Intégrer avec le client Cloud API

---

## Ordre d'exécution

1. **Démarrer l'Agent 1** (API Cloud) - Bloque les Agents 2 et 3 (le partage nécessite chiffrement + API)
2. **Démarrer l'Agent 2** (plateforme X) - Indépendant
3. **Démarrer l'Agent 3** (chiffrement) - Après que l'Agent 1 a les points de terminaison API prêts

---

## Estimation du temps

| Tâche | Effort | Dépendances |
|-------|----------|--------------|
| Backend API Cloud | 2-3 jours | Aucune |
| Support plateforme X | 4-6 heures | Aucune |
| Chiffrement Libsodium | 1 jour | API Cloud (pour les tests) |
| **Total chemin critique** | **~5-7 jours** | |

---

*Prêt à lancer les agents. Lequel voulez-vous que je démarre en premier ?*
