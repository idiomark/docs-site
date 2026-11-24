# Idiomark Cloud – Benutzerdokumentation

Ihre Identität, überall. Idiomark Cloud bietet souveräne Identität (self-sovereign identity) für KI-Persönlichkeitsprofile.

## Überblick

Mit Idiomark Cloud erstellen Sie ein einzelnes Konto über einen beliebigen OAuth-Anbieter und nutzen diese Identität dann auf allen KI-Plattformen. Ihr Persönlichkeitsprofil reist mit Ihnen.

### Kernfunktionen

- **Ein Konto, viele Adapter** – verbinden Sie sich über GitHub, X, Discord oder Bluesky
- **Souveräne Identität** – Sie besitzen Ihre Schlüssel, nicht wir
- **Passwortlos** – Ihr verbundenes Konto IST Ihre Identität
- **Tragbare Profile** – exportieren Sie Ihre Persönlichkeit an jede KI

---

## Erste Schritte {#getting-started}

### Konto erstellen

1. Besuchen Sie [cloud.idiomark.org](https://cloud.idiomark.org)
2. Klicken Sie auf Ihren bevorzugten Adapter (GitHub, X, Discord usw.)
3. Autorisieren Sie sich beim Anbieter
4. Ihre Identität wird automatisch erstellt

> **Hinweis:** Ihr privater Schlüssel wird lokal generiert und NUR einmal bei der Anmeldung übermittelt. Speichern Sie ihn sicher – wir können ihn nicht wiederherstellen.

---

## Dashboard

Die Hauptseite der Cloud zeigt verfügbare Adapter und ermöglicht das Verbinden neuer Konten.

### Adapter verbinden

1. Klicken Sie auf eine beliebige Adapter-Schaltfläche
2. Durchlaufen Sie die OAuth-Autorisierung
3. Ihr Adapter ist nun verknüpft

---

## Profilseite {#profile-page}

Sehen und verwalten Sie Ihr Persönlichkeitsprofil unter `/cloud/profile`.

### Was Sie sehen

| Abschnitt | Beschreibung |
|---------|-------------|
| **Voice** | Ihr Kommunikationsstil (Ton, Formalität, Humor) |
| **Domains** | Ihre Expertise-Bereiche mit Confidence-Scores |
| **Values** | Themen, die Ihnen wichtig sind, mit Sentiment |
| **Raw JSON** | technische Ansicht (standardmäßig ausgeblendet) |

### Aktionen

- **Teilen** – erzeugt einen teilbaren Link zu Ihrem Profil
- **Herunterladen** – exportiert Ihr Profil als JSON

### Sicherheit

- Raw JSON ist standardmäßig ausgeblendet (klicken Sie auf „Anzeigen", um es einzublenden)
- Betrachten Sie es wie das Anzeigen eines Passworts – nur einblenden, wenn nötig

---

## Kontoseite {#account-page}

Verwalten Sie Ihre Identität und verbundenen Adapter unter `/cloud/account`.

### Ihre Identität

Zeigt:
- Ihre eindeutige Nutzer-ID
- wann Ihre Identität erstellt wurde
- Ihren öffentlichen Schlüssel (kann geteilt werden)

### Verbundene Adapter

Sehen Sie, welche Anbieter mit Ihrem Konto verknüpft sind:
- Verbindungsstatus einsehen
- weitere Adapter verbinden
- Adapter trennen

### Gefahrenzone

**Identität löschen** – entfernt Ihr Konto und alle Daten dauerhaft.

> **Warnung:** Diese Aktion ist irreversibel. Sie müssen `DELETE MY IDENTITY` eingeben, um zu bestätigen.

---

## Sicherheitsfunktionen

### Abmelden

Klicken Sie in der Navigationsleiste auf **Abmelden**, um Ihre Sitzung zu beenden.

### Löschschutz

Das Löschen Ihrer Identität erfordert die Eingabe der exakten Phrase `DELETE MY IDENTITY`, um versehentliches Löschen zu verhindern.

### Raw-JSON-Umschalter

Profildaten im JSON-Format sind standardmäßig ausgeblendet. Klicken Sie nur dann auf „Anzeigen", wenn Sie die technische Ansicht benötigen.

---

## Häufig gestellte Fragen

### Was passiert, wenn ich meinen privaten Schlüssel verliere?

Ihr privater Schlüssel wird bei der Anmeldung generiert und Ihnen EINMAL übermittelt. Wenn Sie ihn verlieren:
- können Sie sich weiterhin über Ihren verbundenen Adapter anmelden
- können Sie das Eigentum an Ihrer Identität nicht kryptografisch nachweisen
- erwägen Sie, eine neue Identität zu erstellen und Ihr Profil zu übertragen

### Kann ich mehrere Identitäten haben?

Ja, aber jede Identität erfordert ein separates Konto mit einem anderen Adapter oder einer anderen E-Mail.

### Sind meine Persönlichkeitsdaten verschlüsselt?

Profildaten werden sicher gespeichert. Für maximale Privatsphäre sollten Sie in Betracht ziehen, Idiomark lokal auszuführen.

### Welche Adapter werden unterstützt?

Derzeit unterstützt:
- GitHub
- X (Twitter)
- Discord
- Bluesky
- Mastodon (demnächst)
- LinkedIn (demnächst)
- Reddit (demnächst)

---

## Hilfe benötigt?

- [Dokumentation](/)
- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- [Discord-Community](https://discord.gg/idiomark)
