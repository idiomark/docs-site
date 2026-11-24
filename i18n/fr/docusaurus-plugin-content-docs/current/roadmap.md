# Feuille de route Idiomark

**Version** : 1.1.0 | **Dernière mise à jour** : 2026-02-12

---

## Vision

Idiomark vise à devenir le standard universel de la représentation de la personnalité en IA — le « OAuth de la personnalité » qui permet aux systèmes d'IA de communiquer de manière authentique et personnalisée. Notre objectif est que chaque interaction avec une IA resssemble à une conversation avec une personne réelle, et non avec un assistant d'entreprise générique.

**Objectif à long terme** : qu'Idiomark devienne le standard de facto pour l'injection de personnalité sur toutes les plateformes d'IA, tous les fournisseurs de modèles et toutes les applications.

---

## Version 1.0 - Fondation ✅ (Terminée)

**Statut** : Publiée | **Publication** : 2026-02

### Terminé

- [x] Spécification du protocole (docs/spec.md)
- [x] Moteur d'extraction central
- [x] Format de fichier Idiomark v1.0
- [x] **60 adaptateurs de plateforme** dans 10 catégories :
  - **Réseaux sociaux** (12) : Twitter, Reddit, Mastodon, Bluesky, Pinterest, Instagram, TikTok, Threads, Tumblr, Snapchat, Facebook, Ask.fm
  - **Développement** (7) : GitHub, GitLab, Bitbucket, Codeberg, DEV.to, Codewars, LeetCode
  - **Forums** (6) : Stack Exchange, Hacker News, Discourse, phpBB, XenForo, Quora
  - **Chat et messagerie** (5) : Discord, Telegram, Slack, WhatsApp, Signal
  - **Plateformes de contenu** (12) : YouTube, Flickr, Medium, Twitch, Vimeo, SoundCloud, Spotify, WordPress, Substack, Goodreads, Letterboxd, TripAdvisor
  - **Professionnel** (3) : LinkedIn, Behance, Yelp
  - **Jeux vidéo** (7) : Minecraft, Roblox, VRChat, Fortnite, Steam, Xbox, Epic Games
  - **Email** (2) : Gmail, Outlook
  - **Santé et fitness** (4) : Strava, Oura Ring, Whoop, Fitbit
  - **Productivité** (1) : Notion
- [x] Outil CLI avec les commandes :
  - [x] `idiomark extract` - Extraire la personnalité des plateformes
  - [x] `idiomark validate` - Valider les fichiers Idiomark
  - [x] `idiomark serve` - Serveur d'inférence local
  - [x] `idiomark info` - Afficher les informations du fichier Idiomark
  - [x] `idiomark chat` - Chat de personnalité interactif
  - [x] `idiomark apply` - Appliquer la personnalité aux prompts
- [x] SDK développeurs (TypeScript)
- [x] Interface web avec page de résultats de démonstration
- [x] Templates de prompts pour l'inférence de personnalité
- [x] Site de documentation multilingue (8 langues)
- [x] Registre d'adaptateurs avec support OAuth/Bot/clé API
- [x] Format de personnalité V2 avec traits avancés

### En cours

- [ ] Finalisation du flux d'authentification OAuth (certains adaptateurs)
- [ ] Pipeline d'analyse NLP amélioré
- [ ] Suite de tests complète
- [ ] Extension navigateur
- [ ] SDKs mobiles (iOS/Android)

### Limitations connues

- Configuration d'authentification manuelle requise pour la plupart des plateformes
- Le flux OAuth nécessite un polissage UI/UX
- Pas encore de service hébergé disponible
- Analyse de personnalité avancée (sentiment/contexte) en développement

---

## Version 1.1 - Expansion des plateformes (Actuelle)

**Statut** : Bêta | **Publication prévue** : 2026-05

### Expansion des plateformes (presque terminée ✅)

Avec 60 adaptateurs déjà implémentés, notre objectif de couverture des plateformes a été largement dépassé. Travail restant :

- [ ] Adaptateur générique de flux RSS/Atom
- [ ] Plateformes de niche supplémentaires (demandes de la communauté)
- [ ] Générateur de templates d'adaptateurs pour ajouter rapidement des plateformes

### OAuth et authentification

- [ ] Implémentation complète du flux OAuth 2.0 avec UI
- [ ] Stockage et renouvellement sécurisé des tokens (stockage local chiffré)
- [ ] Gestion de sessions multi-utilisateurs
- [ ] Gestion des révocations
- [ ] Serveur de callbacks OAuth pour le développement local

### Expérience développeur

- [ ] SDK Python (alpha)
- [ ] SDK Go (planifié)
- [ ] SDK Rust (intérêt de la communauté)
- [ ] Playground web interactif
- [ ] CLI de développement d'adaptateurs (`idiomark adapter:create`)

### Infrastructure d'hébergement

- [ ] Déploiement cloud (Vercel/AWS)
- [ ] API de service d'extraction géré
- [ ] Gestion du rate limiting et des quotas
- [ ] Dashboard d'analytique de base
- [ ] Option de déploiement Docker auto-hébergé

---

## Version 1.2 - Couche d'intelligence (3-6 mois)

**Publication prévue** : 2026-08

### Partenariats avec des modèles d'IA

- [ ] Intégration d'OpenRouter
- [ ] API Anthropic Claude
- [ ] OpenAI GPT-4/GPT-5
- [ ] Support des modèles open source (Llama, Mistral)
- [ ] Endpoints de fine-tuning personnalisés

### Analyse avancée

- [ ] Suivi de l'évolution temporelle de la personnalité
- [ ] Détection de ton sensible au contexte
- [ ] Support multilingue
- [ ] Détection du sarcasme et de l'ironie
- [ ] Classification du style d'humour
- [ ] Extraction de la hiérarchie des valeurs

### Métriques de qualité

- [ ] Score de correspondance de personnalité
- [ ] Évaluation de la qualité des réponses
- [ ] Framework de tests A/B
- [ ] Collecte de retours utilisateurs

### Mobile et navigateur

- [ ] Application mobile iOS (aperçu de personnalité)
- [ ] Application mobile Android
- [ ] Extension navigateur (Chrome, Firefox)
- [ ] Injection de personnalité en un clic

---

## Version 2.0 - Écosystème (6-12 mois)

**Publication prévue** : 2026-11 - 2027-02

### Fonctionnalités entreprise

- [ ] Extraction de personnalité de marque
- [ ] Personas d'équipe et d'organisation
- [ ] Options de déploiement white-label
- [ ] SLA et support prioritaire
- [ ] Fine-tuning de modèles personnalisé
- [ ] Déploiement on-premise

### Registre Idiomark

- [ ] Registre public de personnalités (à la GitHub)
- [ ] Profils de personnalité vérifiés
- [ ] Templates de personnalité communautaires
- [ ] Fork et remix de personnalités
- [ ] Historique des versions et diffs

### Plateforme d'analytique

- [ ] Dashboard d'évolution de personnalité
- [ ] Analyse du sentiment de l'audience
- [ ] Métriques de performance de contenu
- [ ] Résultats de tests A/B
- [ ] Exportation et reporting

### Marketplace

- [ ] Templates de personnalité
- [ ] Extracteurs de domaine personnalisés
- [ ] Plugins d'analyse premium
- [ ] Services de conseil
- [ ] Partage de revenus pour les créateurs

### Fonctionnalités avancées

- [ ] Mises à jour de personnalité en temps réel
- [ ] Fusion de personnalité multiplateforme
- [ ] Extraction avec préservation de la vie privée
- [ ] Fichiers Idiomark chiffrés
- [ ] Intégration d'identité décentralisée

---

## Version 3.0 - Standardisation (12+ mois)

**Publication prévue** : 2027+

### Standardisation du protocole

- [ ] Publication d'une RFC
- [ ] Proposition de groupe de travail W3C
- [ ] Soumission de norme ISO/IEC
- [ ] Compatibilité inter-fournisseurs

### Intégration à l'écosystème

- [ ] Support des principaux fournisseurs de modèles d'IA
- [ ] Intégration avec les plateformes d'IA populaires
- [ ] Certifications d'outils tiers
- [ ] Programme de certification développeurs

### Initiatives de recherche

- [ ] Partenariats de recherche académique
- [ ] Validation par la psychologie de la personnalité
- [ ] Études longitudinales
- [ ] Directives d'IA éthique

---

## Communauté et gouvernance

### Comment contribuer

Nous accueillons les contributions dans les domaines suivants :

1. **Adaptateurs de plateforme** - Ajouter le support de nouvelles plateformes
2. **SDKs de langages** - Construire des SDKs dans votre langage préféré
3. **Améliorations d'analyse** - Améliorer l'extraction de personnalité
4. **Documentation** - Améliorer les guides et exemples
5. **Rapports de bugs** - Nous aider à trouver et corriger les problèmes

Consultez [contributing.md](./contributing.md) pour les directives détaillées.

### Modèle de gouvernance

**Étape actuelle** : Dictature bienveillante

À mesure que le projet mûrit, nous prévoyons de transitionner vers :

1. **Comité technique** - Mainteneurs centraux avec droit de vote
2. **Groupes de travail** - Équipes spécialisées (adaptateurs, SDKs, docs)
3. **Processus RFC** - Changements de spécification pilotés par la communauté
4. **Fondation** - Supervision à but non lucratif (long terme)

### Prise de décision

- **Changements de spécification** : Nécessitent RFC + approbation du comité technique
- **Changements d'implémentation** : Revue de PR par les mainteneurs
- **Corrections de bugs** : Tout contributeur approuvé
- **Documentation** : Édition communautaire via PR

### Plateformes communautaires

- **GitHub** : [github.com/idiomark](https://github.com/idiomark)
- **Discord** : [bientôt disponible]
- **Blog** : [blog.idiomark.org](https://blog.idiomark.org)

---

## Résumé des jalons

| Jalon | Statut | Livrables clés |
|-----------|--------|------------------|
| **v1.0** | ✅ Terminée (fév 2026) | Fondation, CLI, 60 adaptateurs de plateforme, docs multilingues |
| **v1.1** | 🚧 En cours (mai 2026) | OAuth UI, SDK Python, hébergement, playground |
| **v1.2** | 📋 Planifiée (août 2026) | Partenariats IA, apps mobiles, analyse avancée |
| **v2.0** | 📋 Planifiée (nov 2026) | Entreprise, registre, analytique, marketplace |
| **v3.0** | 📋 Planifiée (2027+) | Standardisation, écosystème, recherche |

---

## Métriques de succès

Nous suivons les métriques suivantes pour mesurer la progression :

| Métrique | Actuel (v1.0) | Cible v1.1 | Cible v2.0 |
|--------|----------------|-------------|-------------|
| Adaptateurs de plateforme | 60 | 65 | 75+ |
| SDKs de langages | 1 (TypeScript) | 3 | 8+ |
| Utilisateurs actifs mensuels | - | 100 | 10 000+ |
| Personnalités enregistrées | - | - | 100 000+ |
| Intégrations de modèles | OpenRouter | 4+ | Tous les principaux |
| Langues de documentation | 8 | 10 | 15+ |

---

## Risques et défis

### Techniques

- **Changements d'API des plateformes** : Maintenance continue requise à mesure que les plateformes mettent à jour leurs APIs
- **Rate limiting** : Vitesse d'extraction limitée par les quotas des plateformes
- **Préoccupations de confidentialité** : Le traitement des données utilisateurs doit être transparent et sécurisé

### Business

- **Barrières d'adoption** : Une masse critique d'utilisateurs et de plateformes est nécessaire
- **Concurrence** : Les grandes entreprises technologiques pourraient construire des solutions propriétaires
- **Monétisation** : Équilibrer un protocole ouvert avec un business durable

### Réglementaire

- **Protection des données** : Exigences de conformité GDPR, CCPA
- **Régulation de l'IA** : Frameworks émergents de gouvernance de l'IA
- **Conditions des plateformes** : Restrictions d'utilisation d'OAuth et des APIs

---

## Participez

Prêt à aider à construire le futur de la personnalité en IA ?

1. **Mettez une étoile au repo** - Montrez votre soutien
2. **Rejoignez le Discord** - Connectez-vous avec la communauté
3. **Construisez un adaptateur** - Ajoutez votre plateforme préférée
4. **Partagez votre Idiomark** - Aidez-nous à nous améliorer
5. **Faites passer le mot** - Parlez-en à vos amis

---

**Fait avec passion par la communauté Idiomark**

*Dernière mise à jour : 2026-02-12*
