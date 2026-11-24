# Limitations d'accès aux données des adaptateurs Idiomark

## Vérification de la réalité

**Les adaptateurs Idiomark ne peuvent pas accéder magiquement aux données privées de qui que ce soit.** Ce document explique ce que chaque adaptateur peut réellement accéder, compte tenu des contraintes des plateformes.

---

## La vérité fondamentale

La plupart des plateformes sociales ne fournissent **PAS** d'API publiques permettant de récupérer les données d'utilisateurs arbitraires. Les jetons OAuth n'accordent l'accès qu'aux **propres données de l'utilisateur authentifié** (et parfois à celles de ses amis/abonnés).

**Ce que cela signifie :**
- Vous ne pouvez pas simplement saisir « @elonmusk » et obtenir ses données Twitter
- Vous ne pouvez pas saisir « @defunkt » et obtenir ses dépôts GitHub privés
- Idiomark n'est **PAS un outil de surveillance**
- Idiomark n'est **PAS un service de vérification d'antécédents**

---

## Modèles d'accès des adaptateurs

### Modèle 1 : OAuth — « mes données uniquement »

Ces adaptateurs utilisent des jetons OAuth qui n'accordent l'accès qu'aux **propres données de l'utilisateur authentifié**.

| Adaptateur | Ce à quoi vous pouvez accéder | Ce à quoi vous NE POUVEZ PAS accéder |
|---------|---------------------|----------------------|
| **GitHub** | Votre profil public, commits, issues, PR, commentaires. Vos dépôts privés SI le jeton a le scope repo. | Les données privées d'autrui. Les données de quiconque sans son jeton. |
| **Twitter/X** | Vos propres tweets, réponses, likes, retweets. Informations de profil. | Les tweets privés ou DM d'autrui. Les données d'utilisateurs arbitraires via l'API. |
| **Reddit** | Vos publications, commentaires, upvotes, subreddits suivis. | Les subreddits privés d'autrui, publications sauvegardées ou activité masquée. |
| **Mastodon** | Vos propres pouets, boosts, favoris. | Les pouets privés/réservés aux abonnés d'autres utilisateurs. |
| **Bluesky** | Vos propres publications, likes, abonnements. | Les publications privées d'autres utilisateurs. |
| **LinkedIn** | Votre propre profil, publications, commentaires (limité par l'API). | Les messages privés ou données de profil d'autrui. |
| **Instagram** | Vos propres publications, stories, commentaires (limité). | Les messages privés ou listes de proches d'autrui. |
| **Threads** | Vos propres publications et réponses. | Les interactions privées d'autrui. |
| **Pinterest** | Vos propres épingles, tableaux, likes. | Les tableaux privés d'autrui. |
| **Medium** | Vos propres publications publiques (RSS/API). | Le contenu réservé aux membres d'autrui. |
| **Flickr** | Vos propres photos publiques, favoris. | Les albums privés d'autrui. |
| **Tumblr** | Vos propres articles de blog, likes. | Les articles privés d'autrui. |
| **SoundCloud** | Vos propres pistes, playlists, likes. | Les pistes privées d'autrui. |
| **Spotify** | Vos propres playlists, titres enregistrés (limité). | L'historique d'écoute privé d'autrui. |
| **Vimeo** | Vos propres vidéos, commentaires, likes. | Les vidéos privées d'autrui. |
| **YouTube** | Vos propres vidéos publiques, commentaires. | Les vidéos privées/non répertoriées d'autrui ou son historique de visionnage. |
| **Twitch** | Vos propres streams, clips, infos de chaîne. | Les streams privés d'autrui ou ses nombres d'abonnés. |
| **Stack Exchange** | Vos propres questions, réponses, commentaires. | L'activité privée ou les schémas de vote d'autrui. |
| **GitLab** | Vos propres projets, issues, MR (avec jeton). | Les projets privés d'autrui sans leur jeton. |
| **Bitbucket** | Vos propres dépôts, PR, issues (avec authentification). | Les données privées d'autrui. |
| **Codeberg** | Vos propres dépôts publics et votre activité. | Les données privées d'autrui. |

**Authentification requise :** flux OAuth 2.0 — l'utilisateur doit autoriser votre application.

---

### Modèle 2 : jeton de bot — « là où le bot a accès »

Ces adaptateurs utilisent des jetons de bot qui accordent l'accès aux **serveurs/canaux où le bot est installé**.

| Adaptateur | Ce à quoi vous pouvez accéder | Ce à quoi vous NE POUVEZ PAS accéder |
|---------|---------------------|----------------------|
| **Discord** | Messages des serveurs où VOTRE bot est invité. Données de profil de l'utilisateur sur ces serveurs. | Les serveurs sans votre bot. Les DM avec des utilisateurs n'ayant pas interagi avec le bot. |
| **Slack** | Messages des espaces de travail où VOTRE bot est installé. Canaux auxquels le bot a accès. | Les autres espaces de travail. Les DM privés. |
| **Telegram** | Messages des groupes où VOTRE bot est ajouté. | Les discussions privées sans le bot. Les groupes sans le bot. |

**Authentification requise :** jeton de bot créé via le portail développeur.

**Limitation :** les utilisateurs doivent inviter VOTRE bot sur leurs serveurs. Vous ne pouvez pas utiliser VOTRE bot pour accéder à LEURS serveurs sans invitation.

---

### Modèle 3 : import de fichiers locaux — « données privées, export manuel »

Ces adaptateurs lisent des **fichiers de données exportés localement**. C'est la SEULE façon d'accéder à des communications réellement privées.

| Adaptateur | Ce à quoi vous pouvez accéder | Source |
|---------|---------------------|---------|
| **Signal** | TOUS les messages (directs + groupes), réactions, pièces jointes, contacts. Métadonnées des conversations. | Base de données SQLite locale de Signal Desktop. |
| **WhatsApp** | TOUS les messages, discussions de groupe, métadonnées des médias. | Archive de discussion WhatsApp exportée (.txt ou .zip). |
| **Minecraft** | Journaux de chat, statistiques de joueurs, succès depuis les journaux du serveur local. | Fichiers journaux du serveur (il faut être administrateur du serveur ou y avoir accès). |

**Authentification requise :** chemin de fichier local ou fichier téléversé.

**Honnêteté :** cela exige que les utilisateurs exportent/importent manuellement les fichiers. Idiomark ne peut pas récupérer ces données par magie.

---

### Modèle 4 : scraping web — « public uniquement, fragile »

Ces adaptateurs tentent de récupérer des données publiquement disponibles. Ils sont fragiles, peuvent violer les CGU et ne peuvent accéder qu'aux profils publics.

| Adaptateur | Ce à quoi vous pouvez accéder | Fiabilité |
|---------|---------------------|--------------|
| **TikTok** | Vidéos publiques, commentaires, likes (via scraping). | Faible — TikTok bloque activement les scrapers. |
| **Behance** | Projets publics, commentaires, abonnés (via scraping). | Faible — pas d'API publique officielle. |
| **Roblox** | Profil public, jeux, amis. | Moyenne — données publiques limitées. |
| **VRChat** | Informations de profil publiques, liste d'amis, dates d'arrivée. | Moyenne — API limitée. |
| **Fortnite** | Statistiques publiques de joueur (via trackers tiers). | Faible — pas d'API officielle. |
| **Snapchat** | Stories publiques + souvenirs (via scraping de l'appli mobile). | Très faible — nécessite une session active. |

**Authentification requise :** cookies de session, clés API ou scrapers.

**Risque :** ces méthodes peuvent violer les Conditions d'utilisation des plateformes. Utilisez-les à vos propres risques.

---

### Modèle 5 : clé API — « public ou privé limité »

| Adaptateur | Ce à quoi vous pouvez accéder | Remarques |
|---------|---------------------|-------|
| **Steam** | Profil public, jeux, succès, temps de jeu. | Pas de messages privés ni de liste d'amis. |
| **Xbox** | Profil public, succès, clips, activité. | Limité par l'API Xbox Live. |
| **Gmail** | VOS e-mails (avec le scope OAuth). | Impossible d'accéder aux e-mails d'autrui. |
| **Outlook** | VOS e-mails et calendrier (avec le scope OAuth). | Impossible d'accéder aux e-mails d'autrui. |

---

## Ce que cela implique pour l'interface web

### Problèmes du flux actuel

Le flux actuel de la page `/extract` est **trompeur** :

1. **Étape 1 — Plateformes :** l'utilisateur sélectionne les plateformes ✅ (honnête)
2. **Étape 2 — Handles :** l'UI demande un « nom d'utilisateur » ⚠️ **TROMPEUR**
3. **Étape 3 — Options :** configuration de l'extraction ✅ (honnête)

### Pourquoi l'étape « Handles » est trompeuse

Pour les adaptateurs OAuth (GitHub, Twitter, etc.), saisir le nom d'utilisateur de quelqu'un d'autre ne fonctionne pas. Le jeton OAuth est lié à **VOTRE compte**, pas au sien.

**Ce qui se passe réellement :**
1. L'utilisateur saisit « elonmusk » pour Twitter
2. L'adaptateur utilise SON PROPRE jeton OAuth
3. L'adaptateur récupère SES PROPRES tweets, pas ceux d'Elon
4. Résultat : le profil de personnalité est faux, mais il est traité quand même

### Comportement d'UI honnête attendu

Au lieu de demander des « handles », l'UI devrait :

1. **Pour les adaptateurs OAuth :** afficher un bouton « Connecter [Plateforme] » → ouvre OAuth → jeton stocké → récupère VOS données
2. **Pour les adaptateurs d'import local :** afficher un champ de téléversement pour les données exportées
3. **Pour les adaptateurs à jeton de bot :** afficher un champ de jeton de bot + instructions pour inviter le bot
4. **Pour les adaptateurs publics uniquement :** afficher un champ de nom d'utilisateur + avertissement « Seules les données publiques sont disponibles »

---

## Limitations spécifiques aux plateformes

### GitHub
- ✅ Peut accéder à : vos commits, issues, PR, commentaires, discussions (avec les scopes OAuth appropriés)
- ❌ Ne peut pas accéder à : les dépôts privés sans le scope `repo` explicite, les données privées d'autrui
- ⚠️ Limites de débit : 5 000 requêtes/heure authentifié, 60/heure non authentifié

### Twitter/X
- ✅ Peut accéder à : vos tweets, réponses, likes (3200 derniers tweets)
- ❌ Ne peut pas accéder à : les DM, tweets protégés, données privées d'autrui
- ⚠️ Limites de débit : selon le palier (Free : 15 req/15 min, Basic : 100/jour, Pro : 300/3 h)

### Discord
- ✅ Peut accéder à : les messages des serveurs où se trouve VOTRE bot
- ❌ Ne peut pas accéder à : les serveurs sans votre bot, les DM d'autrui
- ⚠️ Le bot doit d'abord être invité sur les serveurs

### Signal
- ✅ Peut accéder à : TOUS les messages, groupes, contacts (depuis la base locale)
- ⚠️ Nécessite : que l'utilisateur localise/indique manuellement la base SQLite de Signal Desktop
- ⚠️ Pas d'accès API — c'est la seule méthode

### Reddit
- ✅ Peut accéder à : vos publications, commentaires, upvotes, subreddits suivis
- ❌ Ne peut pas accéder à : les subreddits privés d'autrui, publications sauvegardées, activité masquée
- ⚠️ Limites de débit : 60 requêtes/minute

### Instagram
- ✅ Peut accéder à : vos publications, stories, commentaires (limité)
- ❌ Ne peut pas accéder à : les messages privés d'autrui, listes de proches
- ⚠️ L'API Instagram est fortement restreinte

---

## Déclaration de confidentialité et d'éthique

### À quoi Idiomark est destiné

Idiomark est conçu pour l'**auto-souveraineté numérique** — permettre aux individus de :
1. Extraire LEUR PROPRE empreinte numérique
2. Créer des profils de personnalité portables
3. Utiliser ce profil dans différents systèmes d'IA

### À quoi Idiomark n'est PAS destiné

- ❌ Stalking ou surveillance
- ❌ Vérifications d'antécédents sur des individus
- ❌ Collecte de renseignement concurrentiel
- ❌ Harcèlement ou doxxing
- ❌ Accès aux données privées d'autrui sans consentement

### Usage éthique

Les utilisateurs ne devraient extraire des données que depuis :
- ✅ Leurs propres comptes (via OAuth)
- ✅ Des comptes pour lesquels ils ont une permission explicite d'accès
- ✅ Des informations publiquement disponibles uniquement

### Considérations juridiques

- Respectez les Conditions d'utilisation des plateformes
- Conformez-vous aux lois sur la protection des données (GDPR, CCPA)
- Obtenez le consentement avant d'accéder aux données d'autrui (le cas échéant)
- Respectez les limites de débit et les recommandations des API

---

## Questions fréquentes

### Q : Puis-je extraire la personnalité de quelqu'un d'autre sans sa permission ?
**R :** Non. Les jetons OAuth n'accordent l'accès qu'à vos propres données. Le scraping public est limité et peut violer les CGU.

### Q : Pourquoi l'UI demande-t-elle des « handles » alors qu'OAuth est requis ?
**R :** C'est un problème connu. L'UI devrait être mise à jour pour être plus claire sur les exigences d'authentification.

### Q : Et si je veux analyser l'empreinte numérique de mon enfant/un membre de ma famille ?
**R :** Il devrait autoriser lui-même votre application (OAuth) ou vous fournir ses fichiers de données exportés (pour des plateformes comme Signal/WhatsApp).

### Q : Idiomark peut-il accéder aux messages privés ?
**R :** Uniquement pour les adaptateurs d'import local (Signal, WhatsApp) où l'utilisateur fournit les données exportées. Les API OAuth n'accordent pas l'accès aux messages privés.

### Q : Est-ce légal ?
**R :** Utiliser vos propres données via un OAuth autorisé est légal et conforme aux CGU des plateformes. Le scraping de données publiques existe dans une zone grise. Respectez toujours les CGU et les lois sur la confidentialité.

---

## Recommandations

### Pour les utilisateurs

1. **Comprenez ce que vous extrayez :** OAuth = vos données. Import local = données privées (les vôtres ou fournies).
2. **Vérifiez les permissions :** n'accordez que les scopes OAuth nécessaires.
3. **Respectez la vie privée :** n'essayez pas d'accéder aux données d'autrui sans consentement.
4. **Vérifiez les CGU de la plateforme :** certaines méthodes d'extraction (scraping) peuvent violer les conditions.

### Pour les développeurs

1. **Corrigez l'UI :** mettez à jour `/extract` pour refléter la réalité de l'authentification.
2. **Documentez par adaptateur :** chaque adaptateur doit indiquer clairement ce qu'il peut/ne peut pas accéder.
3. **Ajoutez des avertissements :** avertissez les utilisateurs quand les méthodes de scraping peuvent violer les CGU.
4. **Proposez des alternatives :** privilégiez les API officielles au scraping.

---

## Conclusion

Idiomark est un outil d'**auto-souveraineté numérique**, pas de surveillance. Soyez honnête quant aux données accessibles et à leur provenance.

**L'UI actuelle induit les utilisateurs en erreur** en leur faisant croire qu'ils peuvent extraire la personnalité publique de n'importe qui en saisissant simplement un nom d'utilisateur. C'est fondamentalement faux pour la plupart des plateformes.

**Corrigez-le.**

---

*Dernière mise à jour : 2025-02-12*
