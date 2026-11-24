# Idiomark Cloud - Documentation utilisateur

Votre identité, partout. Idiomark Cloud fournit une identité auto-souveraine pour les profils de personnalité IA.

## Aperçu

Idiomark Cloud vous permet de créer un compte unique avec n'importe quel fournisseur OAuth, puis d'utiliser cette identité sur toutes les plateformes IA. Votre profil de personnalité vous accompagne.

### Fonctionnalités clés

- **Un compte, plusieurs adaptateurs** - Connexion via GitHub, X, Discord ou Bluesky
- **Identité auto-souveraine** - Vos clés vous appartiennent, pas à nous
- **Sans mot de passe** - Votre compte connecté EST votre identité
- **Profils portables** - Exportez votre personnalité vers n'importe quelle IA

---

## Premiers pas {#getting-started}

### Créer votre compte

1. Visitez [cloud.idiomark.org](https://cloud.idiomark.org)
2. Cliquez sur l'adaptateur de votre choix (GitHub, X, Discord, etc.)
3. Autorisez l'accès auprès du fournisseur
4. Votre identité est créée automatiquement

> **Remarque :** votre clé privée est générée localement et envoyée UNE SEULE fois lors de l'inscription. Conservez-la en lieu sûr — nous ne pouvons pas la récupérer.

---

## Tableau de bord

La page principale du cloud affiche les adaptateurs disponibles et permet de connecter de nouveaux comptes.

### Connexion d'adaptateurs

1. Cliquez sur n'importe quel bouton d'adaptateur
2. Complétez l'autorisation OAuth
3. Votre adaptateur est désormais lié

---

## Page de profil {#profile-page}

Consultez et gérez votre profil de personnalité sur `/cloud/profile`.

### Ce que vous verrez

| Section | Description |
|---------|-------------|
| **Voice** | Votre style de communication (ton, formalité, humour) |
| **Domains** | Vos domaines d'expertise avec scores de confiance |
| **Values** | Les sujets qui vous importent avec leur sentiment |
| **Raw JSON** | Vue technique (masquée par défaut) |

### Actions

- **Share** - Génère un lien partageable vers votre profil
- **Download** - Exporte votre profil en JSON

### Sécurité

- Le JSON brut est masqué par défaut (cliquez sur « Show » pour l'afficher)
- Considérez-le comme la consultation d'un mot de passe — ne l'affichez qu'en cas de besoin

---

## Page de compte {#account-page}

Gérez votre identité et vos adaptateurs connectés sur `/cloud/account`.

### Votre identité

Affiche :
- votre ID utilisateur unique
- la date de création de votre identité
- votre clé publique (sans risque de partage)

### Adaptateurs connectés

Consultez les fournisseurs liés à votre compte :
- voir le statut des connexions
- connecter des adaptateurs supplémentaires
- déconnecter des adaptateurs

### Zone de danger

**Delete Identity** - Supprime définitivement votre compte et toutes vos données.

> **Avertissement :** cette action est irréversible. Vous devez taper `DELETE MY IDENTITY` pour confirmer.

---

## Fonctionnalités de sécurité

### Déconnexion

Cliquez sur **Logout** dans la barre de navigation pour terminer votre session.

### Protection contre la suppression

La suppression de votre identité exige de taper exactement la phrase `DELETE MY IDENTITY` pour éviter toute suppression accidentelle.

### Bascule du JSON brut

Les données de profil au format JSON sont masquées par défaut. Cliquez sur « Show » uniquement lorsque vous avez besoin de la vue technique.

---

## Questions fréquentes

### Que se passe-t-il si je perds ma clé privée ?

Votre clé privée est générée lors de l'inscription et vous est envoyée UNE SEULE fois. Si vous la perdez :
- vous pouvez toujours vous connecter via votre adaptateur connecté
- vous ne pouvez pas prouver cryptographiquement la propriété de votre identité
- envisagez de créer une nouvelle identité et de transférer votre profil

### Puis-je avoir plusieurs identités ?

Oui, mais chaque identité nécessite un compte séparé avec un adaptateur ou un e-mail différent.

### Mes données de personnalité sont-elles chiffrées ?

Les données de profil sont stockées de manière sécurisée. Pour une confidentialité maximale, envisagez d'exécuter Idiomark localement.

### Quels adaptateurs sont pris en charge ?

Actuellement pris en charge :
- GitHub
- X (Twitter)
- Discord
- Bluesky
- Mastodon (bientôt disponible)
- LinkedIn (bientôt disponible)
- Reddit (bientôt disponible)

---

## Besoin d'aide ?

- [Documentation](/)
- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- [Communauté Discord](https://discord.gg/idiomark)
