# Stratégie communauté et plateformes Idiomark

**Date :** 2025-02-12  
**Statut :** Draft  
**Responsable :** équipe Idiomark

---

## Principe central : infrastructure, pas club social

Idiomark est de **l'infrastructure**. Les développeurs l'intègrent, construisent dessus et livrent. Nous ne construisons pas une communauté pour la communauté — nous construisons un protocole qui fonctionne.

**Le signal avant le bruit. Le code avant le chat.**

---

## Stratégie de plateformes : asynchrone d'abord

Nous rejoignons les développeurs là où ils se trouvent déjà. Nous ne créons pas de nouveaux endroits où ils devraient être.

| Plateforme | Objectif | Engagement | Stratégie |
|----------|---------|-----------|----------|
| **GitHub** | Code, bugs, fonctionnalités, discussions | 2-3 h/semaine | Foyer principal de toute interaction technique |
| **YouTube** | Éducation, notoriété | 3-5 h/semaine | Communication à sens unique, échelle via la vidéo |
| **Twitter/X** | Annonces, conversations rapides | 15 min/jour | Amplification du signal, pas du support |
| **Discord** | **Aucun. Pas encore.** | 0 h | Lancement uniquement si la communauté le réclame |

**Engagement hebdomadaire total : 6-9 heures maximum**

---

## La question Discord : pourquoi nous n'en avons pas (encore)

### La vérité honnête

La plupart des projets d'infrastructure n'ont pas besoin de Discord. Anthropic ne tient pas de Discord. Vercel ne tient pas de Discord. L'équipe Postgres ne tient pas de Discord.

Ils n'en ont pas besoin parce qu'ils traitent leurs produits comme de **l'infrastructure**, pas comme des communautés.

### Ce pour quoi Discord est bon
- les produits grand public (jeux, applis, plateformes sociales)
- les startups en phase précoce construisant *avec* leurs utilisateurs
- la collaboration en temps réel sur des projets actifs
- les audiences natives de Discord (web3, gaming)

### Ce pour quoi Discord n'est PAS bon
- les protocoles d'infrastructure
- les fondateurs solo au temps limité
- les projets où les attentes dépassent la capacité
- les outils de développement B2B

### Le problème de la taxe

Chaque canal Discord crée :
- une attente de réponse en temps réel
- une compulsion à « vérifier » constamment
- du bruit qui noie le signal
- de la culpabilité quand on ignore

En tant qu'opérateur solo construisant plusieurs produits, vous ne pouvez pas vous permettre cette taxe.

---

## Notre approche asynchrone d'abord

### GitHub : la source unique de vérité

**Issues** — bugs, demandes de fonctionnalités, changements rupture
- étiquettes de réponse : `bug`, `enhancement`, `question`
- triage hebdomadaire, pas quotidien
- laisser la communauté s'entraider

**Discussions** — architecture, show-and-tell, idées
- catégorie « Montrez votre adaptateur »
- propositions de conception
- vitrines communautaires

**Pull Requests** — là où se produit la vraie collaboration
- la code review est notre « chat »
- les contributions sont notre « engagement »

**Docs** — support en libre-service (investir une fois, en bénéficier pour toujours)
- guides complets
- FAQ pour les questions courantes
- exemples de code

### YouTube : communication à sens unique

- du contenu éducatif qui passe à l'échelle
- les commentaires fournissent l'engagement (répondez quand vous le voulez)
- aucune attente d'interaction en temps réel
- la vidéo sert 1 000 spectateurs aussi facilement que 10

### Twitter/X : amplification du signal

- annoncer les versions
- partager les cas d'usage intéressants
- mettre en avant le travail communautaire
- conversations rapides (DM ou réponses)

---

## Quand nous lancerons Discord

Lancez Discord **uniquement quand** la communauté le réclame. Le signal sera évident.

### Métriques déclencheuses (toutes doivent être vraies)

- ✅ 500+ étoiles GitHub
- ✅ des demandes répétées d'un espace de chat
- ✅ 5+ adaptateurs communautaires actifs
- ✅ plusieurs contributeurs réguliers
- ✅ vous avez la bande passante pour engager 3+ h/semaine

### Pourquoi ces seuils ?

**500 étoiles** = assez d'utilisateurs pour que certains s'entraident organiquement  
**Demandes répétées** = besoin réel, pas besoin supposé  
**5+ adaptateurs** = assez d'écosystème pour une collaboration significative  
**Plusieurs contributeurs** = la communauté peut se soutenir sans vous  
**Bande passante** = vous pouvez réellement être présent

---

## Config Discord-Lite (au lancement)

Quand nous lancerons Discord, ce sera **minimal par conception**.

### Structure

```
Idiomark
├── 📢 announcements      (read-only, you only)
├── 💻 show-your-work     (community posts adapters)
├── ❓ support            (redirects to GitHub - auto-response)
└── 🔒 locked             (all other channels)
```

### Règles d'engagement

1. **Vérifier une fois par semaine** — réponses par lots, ne pas y vivre
2. **Épingler partout** — « le support se fait sur GitHub Issues »
3. **Ignorer les questions à faible effort** — laisser la communauté répondre ou laisser s'éteindre
4. **Répondre uniquement au signal à forte valeur** — discussions d'architecture, rapports de bugs, vitrines
5. **Pas de chat général** — ce n'est pas un coin traînard

### Alternative support-only

Encore plus minimal : Discord n'existe **que** pour le support en temps réel pendant des heures définies, ou utilise un bot qui met les questions en file pour des réponses par lots.

---

## Philosophie de communication

### Comment nous nous présentons

Nous ne sommes pas désespérés à l'idée d'avoir de l'engagement. Nous construisons de la vraie infrastructure.

```
"We don't run a Discord. We run a protocol.

Support: GitHub Issues
Discussions: GitHub Discussions
Contributing: CONTRIBUTING.md
```

Cela signale la maturité. Vous n'êtes pas une startup quémandant de l'engagement — vous construisez de l'infrastructure sérieuse.

### Ce que nous valorisons

- le code avant le chat
- la doc avant les DM
- les issues avant les messages instantanés
- l'asynchrone avant le synchrone
- le long terme avant le court terme

---

## Budget de temps : la réalité de l'opérateur solo

### Allocation hebdomadaire (6-9 heures au total)

| Activité | Temps | Notes |
|----------|------|-------|
| Triage des GitHub Issues | 2 h | Par lot une ou deux fois par semaine |
| GitHub Discussions | 1 h | Répondre aux fils à fort signal |
| Mises à jour de la doc | 2 h | Réponses FAQ, clarifications |
| Production YouTube | 3-5 h | Scripts, enregistrement, montage |
| Twitter/X | 1,5 h | Réparti au quotidien (15 min) |
| Discord | 0 h | Pas encore lancé |

### Revues mensuelles

À la fin de chaque mois, examiner :
- le nombre d'étoiles GitHub
- les contributeurs actifs
- le nombre d'adaptateurs communautaires
- le temps passé sur la communauté
- les demandes de Discord/chat en temps réel

**Lancez Discord quand** les métriques et la préparation s'alignent.

---

## Anti-schémas à éviter

| Anti-schéma | Pourquoi | Alternative |
|--------------|-----|-------------|
| Lancer Discord « parce qu'il le faut » | Crée une attente que vous ne pouvez pas satisfaire | Attendre que la demande soit évidente |
| Répondre à tout instantanément | Établit un précédent insoutenable | Réponses par lots, fixer des limites |
| Culpabilité sur les messages « manqués » | Tous les messages ne méritent pas de réponse | Se concentrer sur les interactions à fort signal |
| Étendre l'empreinte des plateformes | Chaque nouvelle plateforme = plus d'obligations | Moins de plateformes, investissement plus profond |
| Mesurer le succès par « l'engagement » | Le bruit ≠ le progrès | Contributions, étoiles, adaptateurs |

---

## Métriques de succès

### Indicateurs avancés
- taux de croissance des étoiles GitHub
- délai de réponse aux issues (par lot, c'est très bien)
- PRs venant de la communauté
- trafic de la doc et requêtes de recherche

### Indicateurs retardés
- adaptateurs communautaires construits
- usage en production (téléchargements NPM)
- citations/références dans d'autres projets
- vues et rétention YouTube

### Anti-métrique (à NE PAS optimiser)
- nombre de membres Discord (ne veut rien dire sans qualité)
- volume de messages (bruit ≠ valeur)
- « l'engagement » pour l'engagement

---

## Prochaines étapes

### Immédiat (maintenant)
- [x] Documenter cette stratégie
- [ ] Ajouter une section « Communauté » au README avec l'approche asynchrone d'abord
- [ ] Configurer les catégories GitHub Discussions
- [ ] Créer une doc FAQ pour les questions courantes

### Court terme (0-3 mois)
- [ ] Être réactif sur les GitHub Issues
- [ ] Construire la bibliothèque de contenu YouTube
- [ ] Surveiller les demandes de Discord communautaires
- [ ] Suivre les métriques chaque mois

### Long terme (quand les métriques atteignent les seuils)
- [ ] Réexaminer la décision Discord
- [ ] Si oui : lancer avec une config minimale
- [ ] Fixer des attentes claires sur le délai de réponse
- [ ] Épingler la redirection vers GitHub pour le support

---

## Modèle de message

Pour quiconque demande « Pourquoi pas de Discord ? » :

> Nous sommes une équipe asynchrone d'abord. Toute discussion technique se déroule sur GitHub, où elle est cherchable, référençable et permanente.
>
> - **Bugs & fonctionnalités :** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
> - **Discussions :** [GitHub Discussions](https://github.com/idiomark/idiomarkengine/discussions)
> - **Montrez votre travail :** mentionnez-nous ou utilisez #IdiomarkProtocol
> - **Mises à jour :** via le site du projet
>
> Nous lancerons Discord quand la communauté démontrera un besoin de chat en temps réel. D'ici là : le code parle plus fort que le chat.

---

**Documents associés :**
- [Stratégie de chaîne YouTube](./youtube-channel-strategy.md)
- [Lignes directrices de contribution](../contributing.md)
- [Standards d'ingénierie](../engineering/standards.md)
