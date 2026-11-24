# Stratégie de chaîne YouTube Idiomark

**Date :** 2025-02-12  
**Statut :** Draft  
**Responsable :** équipe Idiomark

---

## Aperçu

Ce document décrit la stratégie de la chaîne YouTube Idiomark, axée sur **l'adoption par les développeurs** avec un ton **technique et direct**, opérée comme une entreprise de **créateur solo**.

**Objectif principal :** faire construire des adaptateurs et intégrations aux développeurs, et les faire utiliser Idiomark dans leurs projets.

---

## Identité de la chaîne

### Voix et ton
- **Direct, sans fioritures** — des ingénieurs qui parlent à des ingénieurs
- **Le code d'abord** — montrer, pas seulement raconter
- **Authentique plutôt que poli** — du vrai travail, pas de la valeur de production
- **Respecter le temps des développeurs** — arriver vite au sujet

### Style visuel (recommandation à définir)
- en attente des décisions de marque (couleurs, logo)
- à considérer : esthétique terminal épurée, accents en dégradé (miroir de l'interface web)
- miniatures : texte en gras, proposition de valeur claire, distraction minimale

---

## Stratégie de contenu : approche hybride

La chaîne utilisera un **format de contenu à quatre niveaux** pour équilibrer portée, éducation et construction de communauté.

### Niveau 1 : extraits explicatifs (60-90 secondes)

**Objectif :** notoriété, découvrabilité, valeur rapide

**Sujets :**
- « Qu'est-ce qu'Idiomark en 60 secondes »
- « Une fonctionnalité à connaître : l'injection de personnalité »
- « Pourquoi votre IA a besoin d'un fichier de personnalité »
- « Idiomark vs JSON : quelle est la différence »

**Production :** capture d'écran + voix off, montage minimal, tournage rapide

**Fréquence :** 2-3 par semaine

**Appel à l'action :** « lisez la doc » ou « construisez un adaptateur »

---

### Niveau 2 : tutoriels de code (5-10 minutes)

**Objectif :** éducation pratique, autonomisation des développeurs

**Sujets :**
- « Construire un adaptateur GitHub de zéro »
- « Utiliser le CLI Idiomark pour l'extraction de personnalité »
- « Intégrer Idiomark dans votre application Next.js »
- « Valider des fichiers Idiomark programmatiquement »
- « Serveur d'inférence Idiomark : installation et usage »

**Structure :**
1. énoncé du problème (30 s)
2. prérequis (30 s)
3. codage en direct (6-8 min)
4. démo du résultat (1 min)
5. ressources/liens (30 s)

**Production :** capture d'écran, audio clair, chapitres horodatés

**Fréquence :** 1 par semaine

**Appel à l'action :** « star le dépôt » ou « rejoignez le Discord »

---

### Niveau 3 : plongées approfondies (15-20 minutes)

**Objectif :** compréhension de l'architecture, concepts avancés

**Sujets :**
- « Format de fichier Idiomark : décomposition complète »
- « V1 vs V2 : comprendre le versionnage Idiomark »
- « Construire le framework d'adaptateurs à partir des premiers principes »
- « Traits Big Five : comment Idiomark modélise la personnalité »
- « Injection de personnalité : plongée dans l'ingénierie de prompts »

**Structure :**
1. contexte et motivation (2 min)
2. aperçu technique (5 min)
3. revue de code (8 min)
4. bonnes pratiques (3 min)
5. limitations et travaux futurs (2 min)

**Production :** plus soigné, slides + code, sections claires

**Fréquence :** 2-3 par mois

**Appel à l'action :** « contribuez » ou « essayez la bêta »

---

### Niveau 4 : série de construction (20-30 minutes)

**Objectif :** engagement communautaire, authenticité, construction en public

**Format :** sessions de développement en direct, non poli, résolution de problèmes réelle

**Sujets :**
- « Ajout de l'adaptateur Bluesky : partie 1 — intégration API »
- « Débogage du rate limiter Twitter »
- « Refonte du pipeline d'extraction de personnalité »
- « Implémentation des fonctionnalités V2 : intégration Big Five »

**Structure :**
1. ce que nous construisons et pourquoi (2 min)
2. le problème/défi (3 min)
3. codage et réflexion en direct (15-20 min)
4. ce qui a marché, ce qui a échoué (3 min)
5. prochaines étapes (2 min)

**Production :** prise unique, montage minimal, montrer le débogage

**Fréquence :** 1 par mois

**Appel à l'action :** « commentez quel adaptateur vous voulez ensuite »

---

## Calendrier de contenu de lancement (8 premières semaines)

### Semaines 1-2 : fondations (extraits explicatifs)
1. Qu'est-ce qu'Idiomark ?
2. Pourquoi la personnalité compte pour l'IA
3. Le format de fichier Idiomark expliqué
4. Premiers pas avec le CLI

### Semaines 3-4 : premiers tutoriels
1. Installer et lancer le CLI Idiomark
2. Extraire la personnalité depuis GitHub
3. Valider et inspecter des fichiers Idiomark
4. Générer des réponses avec la personnalité

### Semaines 5-6 : première plongée approfondie
1. Décomposition complète de l'architecture Idiomark

### Semaines 7-8 : première série de construction
1. Construire un adaptateur personnalisé (plateforme à définir)

---

## Workflow de production (créateur solo)

### Pré-production
- maintenir un backlog de sujets (GitHub Issues ou Projects)
- plan approximatif, pas mot à mot
- préparer l'environnement de code / les exemples à l'avance
- tests d'enregistrement pour la qualité audio

### Production
- utiliser l'enregistrement d'écran avec des tailles de police claires
- enregistrer l'audio séparément si possible pour une meilleure qualité
- prise unique pour les extraits et la série de construction
- prises multiples pour les tutoriels si nécessaire

### Post-production
- coupes rapides des erreurs (pas d'obsession)
- ajouter des marqueurs de chapitres (crucial pour le long format)
- rédiger les descriptions avec horodatages
- créer la miniature (outil ou gabarit)

### Outils (recommandations)
- **Enregistrement :** OBS Studio (gratuit) ou CleanShot X
- **Audio :** micro intégré ou micro USB à 50-100 $
- **Montage :** DaVinci Resolve (gratuit) ou CapCut
- **Miniatures :** gabarit Canva ou Figma

---

## SEO et découverte

### Formule de titre
- Tutoriels : « Construisez [X] avec Idiomark | tutoriel de [durée] »
- Explicatifs : « [X] en 60 secondes — Idiomark »
- Plongées : « [Sujet] : décomposition complète | Idiomark »
- Série de construction : « Construire [fonctionnalité] | dev log Idiomark #[N] »

### Tags
- Cœur : `Idiomark`, `Characterization of Personality`, `AI Personality`
- Tech : `TypeScript`, `Node.js`, `AI Development`
- Cas d'usage : `AI Agents`, `Chatbot Personality`, `LLM Customization`

### Stratégie de miniatures
- côté gauche : capture de code/terminal
- côté droit : titre en gras
- accent en dégradé (cohérent avec la marque)
- contraste élevé, lisible en petit format

---

## Intégration communautaire

### Multiplateforme
- annoncer les vidéos sur Discord
- intégrer les tutoriels dans la documentation
- partager des clips sur Twitter/X
- référencer les vidéos dans le README GitHub

### Boucle de retour
- terminer les vidéos par : « Que devrions-nous construire ensuite ? »
- sonder la communauté sur les sujets de tutoriels
- présenter les adaptateurs construits par la communauté
- répondre aux commentaires avec des exemples de code

### Projecteur sur les contributeurs
- vidéo mensuelle mettant en avant un adaptateur communautaire
- « Adapter Spotlight : [plateforme] par [contributeur] »
- encourage les contributions, construit la communauté

---

## Métriques et succès

### Indicateurs avancés (suivi hebdomadaire)
- vues par vidéo
- taux de clic (miniatures)
- durée de visionnage moyenne (rétention)
- taux de croissance des abonnés
- commentaires et engagement

### Indicateurs retardés (suivi mensuel)
- corrélation étoiles/forks GitHub
- corrélation téléchargements NPM
- contributions d'adaptateurs venant des spectateurs
- croissance des membres Discord

### Critères de succès (cible à 6 mois)
- 1 000 abonnés
- 10 000 vues au total
- 5+ adaptateurs communautaires attribuables à la chaîne
- corrélation directe avec le trafic GitHub

---

## Considérations futures

### Court terme (0-3 mois)
- établir un calendrier cohérent
- construire la bibliothèque de contenu initiale
- développer un gabarit de miniature
- intégrer avec la doc existante

### Moyen terme (3-6 mois)
- expérimenter les YouTube Shorts pour les extraits
- apparitions d'invités de la communauté
- sessions de Q&R de codage en direct
- sponsors/dons si durable

### Long terme (6-12 mois)
- série de cours ou d'ateliers
- conférences (enregistrées)
- partenariats de plateformes
- monétisation (si alignée avec la mission)

---

## Questions ouvertes

1. **Marque :** quelles sont les couleurs et le logo officiels de la marque Idiomark ?
2. **Ressources :** un budget est-il disponible pour un micro, un logiciel de montage ou des outils de miniatures ?
3. **Plateforme :** faut-il aussi distribuer sur PeerTube, ou YouTube uniquement pour l'instant ?
4. **Hébergement :** où seront stockés les fichiers vidéo pour l'intégration dans la doc ?
5. **Fréquence :** l'hebdomadaire est-il tenable, ou commencer en bimensuel ?

---

## Prochaines étapes

1. [ ] Confirmer les couleurs de marque et l'identité visuelle
2. [ ] Configurer la chaîne YouTube avec la marque
3. [ ] Créer un gabarit de miniature dans Figma/Canva
4. [ ] Enregistrer les 4 premiers extraits explicatifs
5. [ ] Lancer avec 2-3 vidéos en ligne
6. [ ] Annoncer sur Discord, Twitter, GitHub
7. [ ] Revoir les métriques à 30 jours, ajuster la stratégie

---

**Références :**
- [README Idiomark](../intro.md)
- [Lignes directrices de contribution](../contributing.md)
- [Standards d'ingénierie](../engineering/standards.md)
