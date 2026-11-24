# Idiomark v0 : le parcours fondateur

**Statut** : Historique | **Version** : 0.x.0 | **Date** : février 2026

*Ce document retrace les origines expérimentales d'Idiomark. Pour la spécification stable actuelle, voir [v1.0](/whitepaper/v1). Pour la vision future, voir [v2.0](/whitepaper/v2).*

---

## Résumé

Chaque protocole a une histoire originelle. Idiomark v0 documente le parcours d'une simple question — *« Pourrions-nous capturer la manière dont un humain communique, la stocker dans un fichier, et faire parler une IA comme lui ? »* — jusqu'à l'Idiomark stable qui existe aujourd'hui.

Ce livre blanc préserve la réflexion expérimentale, les approches ratées et les décisions de conception qui ont façonné Idiomark. Il existe non pas comme une spécification à implémenter, mais comme le contexte nécessaire pour comprendre pourquoi Idiomark est conçu tel qu'il l'est.

---

## Table des matières

1. [La question originelle](#1-the-original-question)
2. [Phase de preuve de concept](#2-proof-of-concept-phase)
3. [Premières expérimentations](#3-early-experiments)
4. [Évolution de la philosophie de conception](#4-design-philosophy-evolution)
5. [Ce que nous avons appris](#5-what-we-learned)
6. [Le prototype v0.1](#6-the-v01-prototype)
7. [De v0 à v1](#7-from-v0-to-v1)

---

## 1. La question originelle {#1-the-original-question}

### 1.1 L'étincelle

**Date** : début 2025  
**Contexte** : voir les assistants IA générer des réponses de plus en plus génériques

La question est née d'une observation simple :

> *« Pourquoi toutes les IA parlent-elles comme le même stagiaire d'entreprise ? »*

- Les mêmes précautions polies
- La même structure générique
- Le même refus de prendre position
- Le même ton plat et mécanique

### 1.2 La découverte du vide

Alors que les **capacités des IA** explosaient (meilleur raisonnement, plus de connaissances, réponses plus rapides, code plus solide), la **personnalité des IA** stagnait :

- Une seule voix générique
- Aucune adaptation à l'utilisateur
- Aucune cohérence entre les sessions
- Aucun moyen d'injecter « votre vous »

### 1.3 La question qui a tout déclenché

> **« Pourrions-nous capturer la manière dont un humain communique, la stocker dans un fichier, et faire parler une IA comme lui ? »**

Cette simple question a engendré des mois d'expérimentations, de prototypes ratés, de conceptions sans issue et, finalement : l'Idiomark.

---

## 2. Phase de preuve de concept {#2-proof-of-concept-phase}

### 2.1 Hypothèse initiale

> Si nous extrayons suffisamment de texte de l'empreinte numérique publique d'une personne, nous pouvons générer un system prompt qui fait parler une IA comme elle.

**Hypothèses de travail** :
- le contenu public contient un signal de personnalité
- les modèles d'IA peuvent être pilotés par des caractéristiques de personnalité
- le format de fichier JSON suffit pour le stockage
- l'ingénierie manuelle de prompts est viable

### 2.2 Premières expérimentations

**Expérience 1 : analyseur de commits GitHub**
- **Entrée** : 500 messages de commit
- **Processus** : ingénierie manuelle de prompts
- **Résultat** : sarcasme détecté, mais de manière incohérente
- **Verdict** : le signal existe, l'extraction doit être automatisée

**Expérience 2 : classificateur de ton Twitter**
- **Entrée** : 1000 tweets
- **Processus** : analyse de sentiment + matching de motifs
- **Résultat** : 70 % de précision sur casual vs formel
- **Verdict** : faisable, mais des caractéristiques trop simples

**Expérience 3 : injection de system prompt**
- **Entrée** : profil de personnalité façonné manuellement
- **Processus** : injection dans le system prompt de GPT-4
- **Résultat** : différence de personnalité perceptible
- **Verdict** : concept central validé

### 2.3 Conclusion de la preuve de concept

Après 3 mois d'expérimentations :

**Validé** :
- les données publiques contiennent un signal de personnalité
- les modèles d'IA répondent au pilotage par personnalité
- le format de fichier JSON convient au stockage

**Insuffisant** :
- aucun format standard
- aucune automatisation de l'extraction
- aucune couche de validation
- aucune compatibilité multiplateforme

**Étape suivante** : construire le prototype v0.1.

---

## 3. Premières expérimentations {#3-early-experiments}

### 3.1 Approches d'extraction de caractéristiques

**Approche A : sac de mots** — trop simple, la nuance échappait

**Approche B : pipeline NLP** — meilleure, mais lente (30 s+ par extraction)

**Approche C : analyse LLM** (retenue) — rapide, précise, extensible

### 3.2 Évolution du format

**Format v0-alpha** : JSON à plat (pas de suivi de version, pas de métadonnées)

**Format v0-beta** : structuré mais rigide (difficile à étendre)

**Format v0.1** : dimensions imbriquées (retenu)
- séparation claire (voice vs patterns)
- structure extensible
- données statistiques préservées

---

## 4. Évolution de la philosophie de conception {#4-design-philosophy-evolution}

### 4.1 Principes fondamentaux qui ont émergé

1. **Agnostique du modèle** — fonctionne avec n'importe quel fournisseur d'IA
2. **Universel entre plateformes** — extrait de toute plateforme à contenu public
3. **Confidentialité d'abord** — les données brutes ne quittent jamais le contrôle de l'utilisateur
4. **Extensible** — les nouvelles dimensions s'ajoutent sans casser la compatibilité
5. **Lisible par les humains** — format JSON ; débogable et inspectable

### 4.2 Raffinements des principes

| Erreur | Correction |
|---------|------------|
| Trop minimal → signaux manqués | Ajout de la dimension « domains » |
| Prompts spécifiques à un modèle | Abstraction vers un format indépendant du fournisseur |
| Pas de validation → fichiers cassés | Ajout d'un schéma JSON et d'une couche de validation |

---

## 5. Ce que nous avons appris {#5-what-we-learned}

### 5.1 Leçons techniques

| Leçon | Source | Impact sur la v1.0 |
|--------|--------|----------------|
| Les formats binaires perdent la nuance | Expérience binaire | Utiliser des échelles continues (0.0-1.0) |
| Les modèles ne passent pas à l'échelle | Expérience de gabarits | Générer les prompts, ne pas les pré-écrire |
| Une dimension unique est insuffisante | Expérience mono-dimension | Cinq dimensions centrales au minimum |
| La confiance compte | v0.1 sans confiance | Ajouter la confiance à toutes les métriques |

### 5.2 Leçons de conception

| Leçon | Source | Impact sur la v1.0 |
|--------|--------|----------------|
| Confidentialité d'abord | Retour de bâton sur l'apprentissage temps réel | Aucun stockage de données sans consentement |
| Contrôle utilisateur | Retours des testeurs | Fichiers exportables et modifiables |
| Indépendance de plateforme | Limitation GitHub uniquement | Framework d'adaptateurs dès la v1.0 |
| La validation prévient les casses | Rapports de fichiers cassés | Schéma + couche de validation |

### 5.3 Leçons philosophiques

**Enseignement de la v0** :
> *« Commencer par des questions, pas par des réponses. »*

Les expérimentations doivent précéder la spécification. Preuve de concept avant standardisation.

**Manifestation en v1.0** :
> *« La stabilité permet l'innovation. »*

Un cœur stable permet des extensions expérimentales sans casser les utilisateurs existants.

---

## 6. Le prototype v0.1 {#6-the-v01-prototype}

### 6.1 Ce que faisait la v0.1

**Publiée** : avril 2025  
**Utilisateurs** : ~50 bêta-testeurs

**Capacités** :
- extraction depuis GitHub uniquement (adaptateur unique)
- génération de system prompt (pas d'intégration IA directe)
- validation manuelle

**Limitations** :
- plateforme unique
- pas d'intégration IA directe
- pas de métriques de confiance
- pas d'analyse domains/values

### 6.2 Format de fichier v0.1

```json
{
  "version": "0.1.0",
  "extracted_at": "2025-04-15T00:00:00Z",
  "source": "github",
  "username": "developer",
  "personality": {
    "tone_primary": "casual",
    "tone_secondary": "humorous",
    "formality_score": 0.3,
    "patterns": {
      "avg_sentence_length": 12.4
    }
  }
}
```

Ce format a informé la conception de la v1.0 mais n'est pas compatible avec les outils Idiomark actuels.

---

## 7. De v0 à v1 {#7-from-v0-to-v1}

### 7.1 Ce qui a changé

| Domaine | v0.1 | v1.0 |
|------|------|------|
| **Version du fichier** | `version: "0.1.0"` | `idiomark: "1.0.0"` |
| **Métadonnées** | En ligne | Objet `metadata` imbriqué |
| **Voix** | Chaîne `tone_primary` | `tone: { primary, confidence }` |
| **Motifs** | Moyenne simple | Moyenne + écart-type |
| **Domaines** | Absent | Tableau avec confiance |
| **Valeurs** | Absent | Tableau avec sentiment |
| **Connaissances** | Absent | Termes fréquents, mentions, sujets |

### 7.2 La publication de la v1.0

Après que le prototype v0.1 a validé le concept central, l'équipe a passé plusieurs mois à :

1. **Étendre les adaptateurs** — de 1 à plus de 60 plateformes
2. **Affiner les dimensions** — ajout des domains, values, knowledge
3. **Construire l'outillage** — CLI, SDK, interface web
4. **Rédiger la documentation** — docs multilingues

Le résultat : Idiomark v1.0, le protocole stable qui alimente l'écosystème aujourd'hui.

---

## Conclusion

Idiomark v0 représente la **période fondatrice expérimentale** — le parcours d'une simple question à un protocole fonctionnel :

1. **v0-alpha** : question → hypothèse initiale
2. **v0-beta** : expérimentations ratées → approches repensées
3. **v0.1** : prototype fonctionnel → validation terrain
4. **v1.0** : spécification stable → prêt pour la production

Le parcours de *« Pourquoi toutes les IA parlent-elles pareil ? »* à un protocole de personnalité standardisé n'a pas été rectiligne — mais chaque impasse, chaque expérience ratée et chaque refonte nous a appris quelque chose.

**La v0 est l'endroit où les idées sont allées faire leurs preuves.**

Pour la spécification stable actuelle, voir [Idiomark v1.0](/whitepaper/v1).

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
