---
sidebar_position: 3
---

# Installation

Installez et lancez Idiomark sur votre machine.

---

## Prérequis

- **Node.js** 20.0 ou supérieur
- **pnpm**, **npm** ou **yarn**

---

## Installer la CLI

### Installation globale (recommandée)

Installez la CLI Idiomark globalement pour utiliser la commande `idiomark` partout :

```bash npm2yarn
npm install -g @idiomark/cli
```

Vérifiez l'installation :

```bash
idiomark --version
```

### Installation dans un projet

Installez comme dépendance de projet :

```bash npm2yarn
npm install @idiomark/cli
```

Puis exécutez avec :

```bash
npx idiomark --version
```

---

## Installer le SDK core

Pour un usage programmatique, installez le paquet core :

```bash npm2yarn
npm install @idiomark/core
```

---

## Paquets d'adaptateurs

Idiomark utilise des adaptateurs pour extraire la personnalité de différentes plateformes. Installez-les selon vos besoins :

| Adaptateur | Paquet | Description |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | Extraire depuis les tweets |
| GitHub | `@idiomark/adapter-github` | Extraire depuis les issues, PR et commentaires |
| Reddit | `@idiomark/adapter-reddit` | Extraire depuis les publications et commentaires |
| Personnalisé | Voir le [Guide des adaptateurs](adapters-guide.md) | Créer le vôtre |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## Prochaines étapes

- [Guide de démarrage rapide](quickstart.md) - Votre première extraction de personnalité
- [Référence CLI](cli.md) - Toutes les commandes CLI
- [Guide SDK](sdk.md) - Usage programmatique
- [Adaptateurs](adapters-guide.md) - Créer des adaptateurs personnalisés

---

## Dépannage {#troubleshooting}

### `idiomark: command not found`

1. Vérifiez que vous avez installé globalement : `npm install -g @idiomark/cli`
2. Vérifiez que le répertoire global bin de npm est dans votre PATH
3. Essayez `npx @idiomark/cli --version` pour tester sans installation

### Erreurs de permissions

Sur les systèmes Unix, `sudo` peut être nécessaire pour les installations globales :

```bash
sudo npm install -g @idiomark/cli
```

Ou utilisez un gestionnaire de versions de Node comme `nvm` ou `fnm` pour éviter sudo.
