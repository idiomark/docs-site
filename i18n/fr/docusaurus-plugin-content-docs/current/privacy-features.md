# Fonctionnalités de confidentialité d'Idiomark expliquées

> **Pour les humains ordinaires, pas pour les cryptographes.**

---

## Pourquoi les fonctionnalités de confidentialité comptent

Idiomark manipule votre **profil de personnalité** — qui vous êtes, comment vous communiquez, ce que vous valorisez. C'est une matière sensible. Si quelqu'un y accède, il vous connaît mieux que vos amis.

Ces fonctionnalités de confidentialité garantissent :
1. Que le code que vous installez est bien le code que nous avons publié
2. Que même si vous êtes piraté, vos conversations passées restent secrètes
3. Que vos données de synchronisation sont chiffrées de bout en bout — même nos serveurs ne peuvent pas les lire

---

## Fonctionnalité 1 : builds reproductibles

### Le problème

Vous téléchargez `@idiomark/core` depuis npm. Le code sur GitHub semble sûr. Mais...

**Comment savoir si le paquet npm a réellement été construit à partir de ce code GitHub ?**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

Quelqu'un pourrait :
- Pirater le serveur de build
- Glisser du code qui vole vos données
- Publier le paquet « empoisonné »

Vous ne le sauriez jamais. Il semble légitime. Même numéro de version. Même éditeur. Mais ce n'est pas ce qui se trouve sur GitHub.

### La solution

Pensez-y comme une **recette** :

1. **Tout le monde utilise exactement la même recette** — même température de four, mêmes ingrédients, mêmes durées
2. **Tout le monde obtient exactement le même résultat** — 100 personnes la cuisent, 100 gâteaux identiques
3. **Nous publions une « empreinte »** — un résumé mathématique de ce que le résultat devrait être
4. **Vous vérifiez localement** — cuisez-la vous-même, comparez les empreintes

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### Comment l'utiliser

```bash
# Verify a specific package
idiomark verify @idiomark/core

# Output:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### Plus d'exemples

```bash
# Verify with detailed file listing
idiomark verify @idiomark/core --verbose

# Output:
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# Verify multiple packages
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# For development: verify against local build
idiomark verify @idiomark/core --local
```

#### Que se passe-t-il en cas d'échec de la vérification

```bash
idiomark verify @idiomark/core

# Output:
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

Si la vérification échoue, **n'utilisez pas le paquet** — quelque chose ne va pas.

### Contre quoi cela protège

| Menace | Protégé ? |
|--------|------------|
| Un pirate modifie le code sur npm | ✅ Oui |
| Serveur de build compromis | ✅ Oui |
| Employé npm malveillant | ✅ Oui |
| Attaque de l'homme du milieu | ✅ Oui |
| Vous modifiant votre propre code | ❌ Non (ça, c'est pour vous) |

---

## Fonctionnalité 2 : confidentialité forward (perfect forward secrecy)

### Le problème

La plupart des chiffrements utilisent **une seule clé** pour tout. Comme une clé de maison.

```
Your Key ──opens──> All your messages, forever
```

Si quelqu'un vole votre clé :
- ✅ Il peut lire les messages **d'aujourd'hui**
- ✅ Il peut lire les messages **de demain**
- ✅ Il peut lire les messages **d'il y a 5 ans**

**Une seule clé = tout ce que vous avez jamais dit est exposé.**

### La solution

Au lieu d'une seule clé, utilisez **une nouvelle clé pour chaque message**. Puis détruisez-la.

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

Maintenant, si quelqu'un vole votre appareil :

- ✅ Il peut lire les messages **d'aujourd'hui** (la clé actuelle existe)
- ❌ Il NE PEUT PAS lire hier (clé supprimée)
- ❌ Il NE PEUT PAS lire le mois dernier (clé supprimée)
- ❌ Il NE PEUT PAS lire l'an dernier (clé supprimée)

**Le passé reste secret. C'est ça, la confidentialité « forward ».**

### Mais comment l'autre personne déchiffre-t-elle ?

Bonne question ! Voici la magie :

1. Vous et votre ami partagez une **graine secrète** (échangée de façon sécurisée, une seule fois)
2. Tous deux peuvent **faire pousser le même arbre de clés** à partir de cette graine
3. Quand vous avez besoin de la clé n°5, vous la générez tous deux à partir de la graine — aucun envoi requis
4. Après avoir utilisé la clé n°5, vous la supprimez tous deux
5. Quand vous avez besoin de la clé n°6, vous la générez tous deux de la même manière

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

C'est comme si vous aviez tous deux la même recette. Vous pouvez chacun cuire la « clé n°5 » quand vous en avez besoin. Mais une fois utilisée, la recette dit « jetez-la ». Un pirate qui vole la recette **aujourd'hui** ne peut pas reconstituer à quoi ressemblaient les « clés 1 à 1000 », car elles ont été cuites, utilisées puis jetées.

### Contre quoi cela protège

| Menace | Protégé ? |
|--------|------------|
| Appareil volé aujourd'hui | ✅ Messages passés en sécurité |
| Mot de passe compromis | ✅ Messages passés en sécurité |
| L'État saisit l'ordinateur portable | ✅ Messages passés en sécurité |
| Clé actuelle divulguée | ✅ Seuls les messages actuels exposés |
| Quelqu'un enregistre le trafic chiffré pendant des années puis obtient la clé | ✅ Ne peut toujours pas déchiffrer l'ancien trafic |

### Résumé visuel

```
WITHOUT Forward Secrecy:
═══════════════════════

Key compromised ──────────────────────────────────> 🔴 ALL messages exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Exposed:   [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]  😱


WITH Forward Secrecy:
════════════════════

Key compromised ──────────────────────────────────> 🟡 Only NOW exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Keys:      [del] [del] [del] [del] [del] [del] [active]
Exposed:                                    [Jul] only  😌
```

---

## Fonctionnalité 3 : synchronisation sécurisée

### Le problème

Vous voulez synchroniser votre profil Idiomark entre appareils. Mais...

**Comment synchroniser sans révéler vos données au serveur ?**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

Synchronisation traditionnelle : le serveur voit tout. Même si les données sont chiffrées « au repos », le serveur peut les déchiffrer au besoin.

### La solution

**Chiffrement de bout en bout avec confidentialité forward.**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

De plus, chaque message de synchronisation utilise une clé différente. Donc même si :
- Le serveur est piraté
- Votre appareil est volé
- Quelqu'un enregistre tout le trafic

...vos synchronisations passées restent secrètes.

### Comment cela fonctionne

Quand deux appareils veulent se synchroniser :

1. **Ils se serrent la main** — échangent leurs clés publiques (sans risque de partage public)
2. **Ils dérivent des secrets partagés** — les deux appareils calculent les mêmes clés de chiffrement
3. **Chaque synchronisation utilise une nouvelle clé** — les anciennes clés sont supprimées après usage
4. **Le serveur ne fait que relayer les messages** — il ne peut rien déchiffrer

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### Contre quoi cela protège

| Menace | Protégé ? |
|--------|------------|
| Le serveur lit vos données | ✅ Oui |
| Serveur piraté | ✅ Synchronisations passées en sécurité |
| Votre appareil volé | ✅ Synchronisations passées en sécurité |
| Trafic réseau enregistré | ✅ Impossible à déchiffrer plus tard |
| Administrateur serveur malveillant | ✅ Ne peut pas lire vos données |

---

## TL;DR

| Fonctionnalité | En termes simples | Pourquoi c'est important |
|---------|---------------|----------------|
| **Builds reproductibles** | Vérifier que personne n'a altéré le code que vous avez téléchargé | Faire confiance au logiciel que vous exécutez |
| **Confidentialité forward** | Si vous êtes piraté aujourd'hui, votre passé reste secret | Votre historique est protégé |
| **Synchronisation sécurisée** | Vos données de sync sont chiffrées de bout en bout avec confidentialité forward | Même le serveur ne peut pas lire vos données |

---

## Pour les développeurs : utiliser la synchronisation sécurisée

Idiomark Sync inclut désormais une synchronisation chiffrée de bout en bout avec confidentialité forward. Voici comment l'utiliser :

### Mettre en place une session sécurisée

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice (initiator) creates an offer
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// Send offer to Bob (via any channel - it's safe to share)
sendToBob(offer)

// Bob (responder) accepts the offer
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// Send answer back to Alice
sendToAlice(answer)

// Alice completes the handshake
await aliceSession.completeHandshake(answer)

// Now both can send encrypted messages!
```

### Envoyer des données chiffrées

```typescript
// Alice sends a sync update
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob receives and decrypts
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### Pourquoi c'est sûr

1. **Chaque message utilise une clé différente** — même si quelqu'un obtient une clé, il ne peut pas lire les autres messages
2. **Les clés sont supprimées après usage** — les messages passés ne peuvent pas être déchiffrés
3. **Le serveur ne voit jamais le texte en clair** — uniquement des blobs chiffrés
4. **L'état de session peut être sauvegardé** — mais il est chiffré avec votre propre clé

### Sauvegarder l'état de session

```typescript
// Save session for later (encrypt with your own key)
const savedState = await aliceSession.exportState('my-secret-password')

// Later, restore the session
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// Continue where you left off
const encrypted = await newSession.send({ ... })
```

### Ce qui se passe sous le capot

```
Alice                                          Bob
  │                                              │
  │───── Offer (public key) ────────────────────>│
  │                                              │
  │<──── Answer (public key) ───────────────────│
  │                                              │
  │    Both derive SAME encryption keys         │
  │    from the exchanged public keys           │
  │                                              │
  │───── Encrypted Message #1 ─────────────────>│
  │       (Key A, then delete Key A)            │
  │                                              │
  │<──── Encrypted Message #2 ─────────────────│
  │       (Key B, then delete Key B)            │
  │                                              │
```

Même si quelqu'un enregistre tous les messages chiffrés ET vole votre appareil plus tard, il **ne peut pas** déchiffrer les anciens messages — ces clés ont disparu.

---

## Pour les développeurs

Si vous voulez les détails techniques :

- **Builds reproductibles** : [ADR-011](/engineering/adr#adr-011)
- **Confidentialité forward** : [ADR-012](/engineering/adr#adr-012)

---

*Des questions ? Ouvrez une issue sur GitHub ou rejoignez notre Discord.*
