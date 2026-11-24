# Idiomark Cloud - Notes de sécurité

Considérations de sécurité et protections implémentées.

## Modèle de menaces {#threat-model}

### Ce contre quoi nous protégeons

| Menace | Atténuation |
|--------|------------|
| Prise de contrôle de compte | Clés auto-souveraines, authentification OAuth uniquement |
| Suppression accidentelle de données | Confirmation par saisie pour les actions destructives |
| Détournement de session | Cookies httpOnly, flag secure |
| Accès non autorisé | Expiration du JWT, fonctionnalité de déconnexion |
| Divulgation d'informations | Données sensibles masquées par défaut |

### Ce contre quoi nous ne protégeons pas (encore)

| Menace | Statut | Plan |
|--------|--------|------|
| Fournisseur OAuth compromis | Partiel | Ajouter la 2FA |
| Accès physique à l'appareil | Non protégé | Ajouter la confiance d'appareil |
| Ingénierie sociale | Partiel | Sensibilisation des utilisateurs |

---

## Mesures de sécurité implémentées {#implemented-security-measures}

### 1. Identité auto-souveraine

Les utilisateurs possèdent leurs clés cryptographiques :
- **clé privée** générée côté client
- **clé privée** envoyée au serveur UNE SEULE fois lors de l'inscription
- **clé privée** stockée dans l'extension de navigateur de l'utilisateur
- le serveur ne stocke que la **clé publique**

```
┌─────────────────────────────────────────────────┐
│                    SIGNUP                        │
│                                                  │
│  Browser generates Ed25519 key pair             │
│  Private key ──────────────────────────────┐    │
│                                             │    │
│  Public key ──► Sent to server             │    │
│  Private key ──► Returned to user ONCE     │    │
│                       │                        │
│                       ▼                        │
│  Server stores: public_key ONLY              │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 2. Authentification par challenge-réponse

Les utilisateurs revenants prouvent leur identité sans envoyer de secrets :

```
1. Browser requests challenge
2. Server returns random string
3. Browser signs with private key
4. Server verifies with stored public key
5. JWT issued on success
```

**Pourquoi c'est important :**
- aucun mot de passe transmis
- la clé privée ne quitte jamais le navigateur
- le challenge prévient les attaques par rejeu

### 3. Bouton de déconnexion

Les utilisateurs peuvent terminer leur session :
- situé dans la barre de navigation
- efface le cookie de session
- redirige vers l'accueil
- exige une réauthentification

### 4. Protection contre la suppression d'identité

La suppression d'une identité exige :
1. cliquer sur « Delete Identity »
2. taper exactement : `DELETE MY IDENTITY`
3. le bouton ne s'active que lorsque le texte correspond
4. cliquer sur « Delete Forever »

**Justification :**
- prévient les clics accidentels
- impose une décision consciente
- schéma standard (GitHub, AWS)

### 5. JSON brut masqué par défaut

Les données de profil au format JSON :
- masquées derrière une bascule « Show/Hide »
- comme la consultation d'un mot de passe
- réduit l'exposition accidentelle des données

### 6. Validation des entrées

Toutes les entrées utilisateur sont validées :
- liste blanche des fournisseurs OAuth
- format de la chaîne de challenge
- format de la signature

---

## Classification des données

### Données publiques
- données de personnalité du profil (voice, domains, values)
- clé publique
- nom d'utilisateur/nom affiché

### Données privées
- clé privée (détenue par l'utilisateur, jamais stockée côté serveur après l'inscription)
- jetons OAuth
- cookies de session

### Opérations sensibles
- suppression de l'identité
- déconnexion d'un adaptateur
- export du profil

---

## Recommandations de sécurité pour les utilisateurs {#security-recommendations-for-users}

### À faire
✅ Conservez votre clé privée en lieu sûr (gestionnaire de mots de passe)
✅ Utilisez un gestionnaire de mots de passe pour les comptes OAuth
✅ Déconnectez-vous des ordinateurs partagés
✅ Revoyez régulièrement les adaptateurs connectés

### À ne pas faire
❌ Partager votre clé privée
❌ Utiliser des ordinateurs publics/partagés sans vous déconnecter
❌ Connecter des comptes OAuth auxquels vous ne faites pas confiance
❌ Ignorer les activités suspectes

---

## Signaler des problèmes de sécurité {#reporting-security-issues}

Une vulnérabilité découverte ? Merci de la signaler de manière responsable :

1. **N'ouvrez pas** d'issue publique
2. Écrivez à : security@idiomark.org
3. Incluez :
   - description de la vulnérabilité
   - étapes de reproduction
   - impact potentiel
   - vos coordonnées

Nous répondons sous 48 heures et divulguons publiquement les correctifs après avoir laissé aux utilisateurs le temps de se mettre à jour.

---

## Liste de contrôle sécurité

Avant tout déploiement en production :

- [ ] Tous les endpoints exigent une authentification (sauf ceux publics)
- [ ] Les secrets JWT sont robustes et rotatés
- [ ] HTTPS uniquement
- [ ] Cookies httpOnly pour les sessions
- [ ] Limitation de débit sur les endpoints d'authentification
- [ ] Validation des entrées sur tous les endpoints
- [ ] Les messages d'erreur ne divulguent pas d'informations
- [ ] Journalisation des événements de sécurité
- [ ] Délai d'expiration de session configuré
- [ ] 2FA disponible (futur)

---

## Améliorations de sécurité récentes

| Date | Amélioration |
|------|-------------|
| 2026-02-18 | Ajout du bouton de déconnexion |
| 2026-02-18 | Suppression avec confirmation par saisie |
| 2026-02-18 | JSON brut masqué derrière une bascule |
| 2026-02-18 | Authentification par challenge-réponse |

---

## Feuille de route sécurité

### T1 2026
- [ ] Authentification à deux facteurs
- [ ] Confiance/suivi des appareils
- [ ] Interface de gestion des sessions
- [ ] Journal d'audit

### T2 2026
- [ ] Prise en charge des clés matérielles (YubiKey)
- [ ] Authentification biométrique
- [ ] Détection d'activité suspecte
