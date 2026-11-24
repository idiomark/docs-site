---
title: Mobile SDKs
description: SDKs natifs pour iOS et Android pour intégrer les profils de personnalité Idiomark dans les applications mobiles
keywords: [mobile sdk, android sdk, ios sdk, kotlin, swift, personality, idiomark]
sidebar_position: 8
---

# SDK mobiles

Idiomark fournit des SDK mobiles natifs pour les plateformes iOS et Android. Ces SDK vous permettent d'intégrer des profils de personnalité, la synchronisation cloud et l'inférence IA directement dans vos applications mobiles.

## Vue d'ensemble {#overview}

Les deux SDK fournissent :

- **Storage** - Stocker et récupérer des fichiers de personnalité Idiomark localement et depuis le cloud
- **Sync** - Synchronisation WebSocket en temps réel entre appareils
- **Inference** - Générer des réponses IA propulsées par la personnalité
- **Security** - Chiffrement côté client et stockage sécurisé dans le keychain
- **État réactif** - Patterns réactifs modernes (StateFlow pour Android, Combine pour iOS)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Prérequis

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Android API 26+ (Android 8.0 Oreo)
- Kotlin 1.9+
- Gradle 8.0+

</TabItem>
<TabItem value="ios" label="iOS">

- iOS 15.0+
- macOS 12.0+ (pour Mac Catalyst)
- Swift 5.9+
- Xcode 14.0+

</TabItem>
</Tabs>

## Installation

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Gradle (Kotlin DSL)

Ajoutez à votre `build.gradle.kts` (au niveau du module) :

```kotlin
dependencies {
    implementation("xyz.idiomark:sdk:1.0.0")
}
```

### Gradle (Groovy)

Ajoutez à votre `build.gradle` :

```groovy
dependencies {
    implementation 'xyz.idiomark:sdk:1.0.0'
}
```

### Maven

```xml
<dependency>
    <groupId>xyz.idiomark</groupId>
    <artifactId>sdk</artifactId>
    <version>1.0.0</version>
</dependency>
```

</TabItem>
<TabItem value="ios" label="iOS">

### Swift Package Manager

Ajoutez le SDK Idiomark à votre `Package.swift` :

```swift
dependencies: [
    .package(
        url: "https://github.com/idiomark/mobile-sdk-ios.git",
        from: "1.0.0"
    )
]
```

Ou ajoutez via Xcode :

1. File > Add Packages...
2. Saisissez : `https://github.com/idiomark/mobile-sdk-ios.git`
3. Sélectionnez la version `1.0.0` ou ultérieure

### CocoaPods

Ajoutez à votre `Podfile` :

```ruby
pod 'IdiomarkSDK', '~> 1.0'
```

</TabItem>
</Tabs>

## Démarrage rapide

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Initialiser le SDK

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK
import kotlinx.coroutines.launch

// In your Activity or Fragment
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Start sync
        IdiomarkSDK.startSync()

        // Observe state
        lifecycleScope.launch {
            IdiomarkSDK.state.collect { state ->
                updateConnectionUI(state.connected)
            }
        }
    }
}
```

### Charger une personnalité

```kotlin
lifecycleScope.launch {
    val file = IdiomarkSDK.load("personality-id")
    file?.let {
        println("Loaded: ${it.personality?.voice?.tone?.primary}")
    }
}
```

### Générer une réponse

```kotlin
lifecycleScope.launch {
    val response = IdiomarkSDK.respond(
        message = "What's your opinion on Kotlin?",
        personalityId = "personality-id"
    )
    println(response)
}
```

</TabItem>
<TabItem value="ios" label="iOS">

### Initialiser le SDK

```swift
import SwiftUI
import IdiomarkSDK

@main
struct YourApp: App {
    @StateObject private var sdk = IdiomarkSDK.shared

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        .task {
            await sdk.initialize()
        }
    }
}
```

### Charger une personnalité

```swift
Task {
    do {
        let file = try await IdiomarkSDK.shared.load(id: "personality-id")
        print("Loaded: \(file.personality?.voice.tone.primary ?? "Unknown")")
    } catch {
        print("Error: \(error)")
    }
}
```

### Générer une réponse

```swift
Task {
    do {
        let response = try await IdiomarkSDK.shared.respond(
            message: "What's your opinion on Swift?",
            personalityId: "personality-id"
        )
        print(response)
    } catch {
        print("Error: \(error)")
    }
}
```

</TabItem>
</Tabs>

## Configuration

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Le SDK Android utilise un pattern singleton avec une configuration par défaut :

```kotlin
// Configuration is handled internally with these defaults:
// - baseURL: "https://api.idiomark.org/storage"
// - syncURL: "wss://api.idiomark.org/ws"
// - enableSync: true
// - enableEncryption: true
// - timeout: 30000ms
// - maxRetries: 3
```

</TabItem>
<TabItem value="ios" label="iOS">

Le SDK iOS utilise une instance partagée avec des options configurables :

```swift
let config = IdiomarkConfig(
    baseURL: "https://api.idiomark.org",
    apiKey: "your-api-key",
    storagePath: FileManager.default.urls(
        for: .documentDirectory,
        in: .userDomainMask
    ).first?.appendingPathComponent("idiomark"),
    enableSync: true,
    enableEncryption: true,
    syncInterval: 300,      // 5 minutes
    heartbeatInterval: 60,  // 1 minute
    maxRetries: 3,
    timeout: 30,
    debug: false
)

await IdiomarkSDK.shared.initialize(config: config)
```

</TabItem>
</Tabs>

## API cœur {#core-api}

### Charger des personnalités

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
// Load by ID
val file = IdiomarkSDK.load("personality-id")

// Access personality data
file?.let {
    println("Voice: ${it.personality?.voice?.tone?.primary}")
    println("Domains: ${it.personality?.domains?.map { d -> d.name }}")
    println("Confidence: ${it.personality?.voice?.confidence}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
// Load by ID
let file = try await IdiomarkSDK.shared.load(id: "personality-id")

// Access personality data
print("Voice: \(file.personality?.voice.tone.primary ?? "Unknown")")
print("Domains: \(file.personality?.domains.map { $0.name } ?? [])")
print("Confidence: \(file.personality?.voice.confidence ?? 0)")
```

</TabItem>
</Tabs>

### Enregistrer des personnalités

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
import xyz.idiomark.sdk.models.*
import java.util.Date
import java.util.UUID

lifecycleScope.launch {
    val file = IdiomarkFile(
        idiomark = "1.0.0",
        id = UUID.randomUUID().toString(),
        created = Date(),
        updated = Date(),
        metadata = IdiomarkMetadata(
            entity = IdiomarkEntityType.HUMAN,
            sources = listOf("twitter", "github"),
            extractedAt = Date(),
            sampleSize = 1000,
            extractor = "my-app@1.0.0"
        ),
        personality = personality,
        signature = null
    )

    val result = IdiomarkSDK.save(file)
    println("Saved: ${result.id}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let profile = IdiomarkProfile(
    idiomark: "1.0.0",
    id: UUID().uuidString,
    created: Date(),
    updated: Date(),
    metadata: IdiomarkMetadata(
        entity: IdiomarkEntity(
            name: "John Doe",
            type: .human,
            sources: ["twitter", "github"]
        )
    ),
    personality: personality
)

let profileManager = IdiomarkProfileManager()
try await profileManager.saveProfile(profile)
```

</TabItem>
</Tabs>

### Générer des réponses

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
lifecycleScope.launch {
    // Generate with personality ID
    val response = IdiomarkSDK.respond(
        message = "Tell me about yourself",
        personalityId = "personality-id"
    )
    println("Response: $response")
}

// Or use the inference manager directly
IdiomarkSDK.inference.setPersonality(personality)
val response = IdiomarkSDK.inference.respond(
    message = "Hello!",
    personality = personality
)
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
Task {
    // Generate with personality ID
    let response = try await IdiomarkSDK.shared.respond(
        message: "Tell me about yourself",
        personalityId: "personality-id"
    )
    print("Response: \(response)")
}

// Or set active personality for multiple responses
let inference = IdiomarkInference(config: config)
inference.setPersonality(personality)
let response = try await inference.respond(
    message: "Hello!",
    personalityId: "personality-id"
)
```

</TabItem>
</Tabs>

### Contrôle de la synchronisation

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
// Start automatic sync
IdiomarkSDK.startSync()

// Stop sync
IdiomarkSDK.stopSync()

// Observe sync state
lifecycleScope.launch {
    IdiomarkSDK.state.collect { state ->
        println("Connected: ${state.connected}")
        println("Reconnecting: ${state.reconnecting}")
        println("Pending events: ${state.pendingEvents}")
    }
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
// Start automatic sync
try await IdiomarkSDK.shared.startSync()

// Stop sync
await IdiomarkSDK.shared.stopSync()

// Check connection state
if IdiomarkSDK.shared.isConnected {
    print("Sync is active")
}

// Check if syncing
if IdiomarkSDK.shared.isSyncing {
    print("Currently syncing...")
}
```

</TabItem>
</Tabs>

## État réactif

Les deux SDK fournissent une gestion d'état réactive pour les mises à jour de l'UI.

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Utiliser StateFlow dans les Activities/Fragments

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Observe state with lifecycle awareness
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                IdiomarkSDK.state.collect { state ->
                    updateUI(state)
                }
            }
        }
    }

    private fun updateUI(state: IdiomarkState) {
        when {
            state.connected -> binding.status.text = "Connected"
            state.reconnecting -> binding.status.text = "Reconnecting..."
            else -> binding.status.text = "Disconnected"
        }
        binding.pendingEvents.text = "${state.pendingEvents} pending"
    }
}
```

### Utiliser StateFlow dans Compose

```kotlin
@Composable
fun IdiomarkScreen() {
    val state by IdiomarkSDK.state.collectAsState()

    Column {
        if (state.connected) {
            Text("Connected", color = Color.Green)
        }

        Text("Pending: ${state.pendingEvents} events")

        if (state.activePersonalityId != null) {
            Text("Active: ${state.activePersonalityId}")
        }
    }
}
```

</TabItem>
<TabItem value="ios" label="iOS">

### Utiliser les propriétés @Published dans SwiftUI

```swift
class ViewModel: ObservableObject {
    @Published var isConnected = false
    @Published var pendingEvents = 0

    init() {
        Task {
            await IdiomarkSDK.shared.initialize()
            await updateState()
        }
    }

    func updateState() async {
        self.isConnected = IdiomarkSDK.shared.isConnected
    }
}

struct ContentView: View {
    @StateObject var viewModel = ViewModel()

    var body: some View {
        VStack {
            if viewModel.isConnected {
                Text("Connected")
                    .foregroundColor(.green)
            } else {
                Text("Disconnected")
                    .foregroundColor(.red)
            }
        }
    }
}
```

</TabItem>
</Tabs>

## Callbacks

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
// File change callback
IdiomarkSDK.onFileChanged = { file ->
    println("File changed: ${file.id}")
}

// Sync complete callback
IdiomarkSDK.onSyncComplete = { result ->
    if (result.success) {
        println("Synced ${result.fileCount} files")
    } else {
        println("Sync failed: ${result.error}")
    }
}

// Error callback
IdiomarkSDK.onError = { error ->
    println("Error: ${error.message}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
// File change callback
IdiomarkSDK.shared.onFileChanged = { file in
    print("File changed: \(file.id)")
}

// Sync complete callback
IdiomarkSDK.shared.onSyncComplete = { result in
    if result.success {
        print("Synced \(result.fileCount) files")
    } else {
        print("Sync failed: \(result.error ?? "Unknown error")")
    }
}

// Error callback
IdiomarkSDK.shared.onError = { error in
    print("Error: \(error.localizedDescription)")
}
```

</TabItem>
</Tabs>

## Gestionnaires de services

Accédez aux gestionnaires de services de bas niveau pour des cas d'usage avancés.

### Storage

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
val storage = IdiomarkSDK.storage

// List files
val files = storage.list(ListRequest(limit = 50))

// Get specific file
val file = storage.get("file-id")

// Create file
val result = storage.create(file)

// Update file
val result = storage.update(file)

// Delete file
storage.delete("file-id")

// Check existence
val exists = storage.exists("file-id")

// Clear cache
storage.clearCache()
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let storage = IdiomarkStorage(config: config)

// List files
let files = try await storage.list(limit: 50, offset: 0)

// Get specific file
let file = try await storage.get(id: "file-id")

// Create file
let created = try await storage.create(file: file)

// Update file
let updated = try await storage.update(id: "file-id", file: file)

// Delete file
try await storage.delete(id: "file-id")

// Check existence
let exists = try await storage.exists(id: "file-id")

// Local storage
let localFile = try await storage.read(id: "file-id")
let result = try await storage.write(file: file)
```

</TabItem>
</Tabs>

### Sync

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
val sync = IdiomarkSDK.sync

// Connect
sync.connect()

// Disconnect
sync.disconnect()

// Subscribe to channels
sync.subscribe("idiomark:file-id")
sync.subscribe("user:user-id")

// Unsubscribe
sync.unsubscribe("idiomark:file-id")

// Update presence
sync.updatePresence("online", mapOf("device" to "Android"))

// Pull sync
sync.syncPull(since = timestamp)
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let sync = IdiomarkSync(config: config)

// Connect
try await sync.connect()

// Disconnect
await sync.disconnect()

// Subscribe to channels
await sync.subscribe(channels: ["idiomark:file-id", "user:user-id"])

// Pull sync
await sync.syncPull(since: Date(), fileId: nil)

// Check connection
if sync.isConnected {
    print("Connected")
}
```

</TabItem>
</Tabs>

### Inference

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
val inference = IdiomarkSDK.inference

// Set active personality
inference.setPersonality(personality)

// Clear active personality
inference.clearPersonality()

// Generate response
val response = inference.respond(
    message = "Hello!",
    personality = personality
)

// Stream response (experimental)
inference.streamResponse(message, personality)
    .collect { chunk ->
        print(chunk.delta)
    }
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let inference = IdiomarkInference(config: config)

// Set active personality
inference.setPersonality(personality)

// Clear active personality
inference.clearPersonality()

// Generate response
let response = try await inference.respond(
    message: "Hello!",
    personalityId: "personality-id"
)

// Stream response
for try await chunk in inference.streamResponse(
    message: "Hello!",
    personalityId: "personality-id"
) {
    print(chunk)
}
```

</TabItem>
</Tabs>

## Fonctionnalités spécifiques à iOS

Le SDK iOS inclut des fonctionnalités supplémentaires taillées pour les plateformes Apple.

### Gestionnaire de profils

```swift
let profileManager = IdiomarkProfileManager()

// Load all profiles
let profiles = try await profileManager.loadProfiles()

// Set active profile
try profileManager.setActiveProfile(id: profile.id)

// Get active profile
let active = profileManager.getActiveProfile()

// Search profiles
let results = profileManager.searchProfiles(query: "developer")

// Filter by entity type
let humans = profileManager.filterProfiles(by: .human)

// Sort by confidence
let sorted = profileManager.sortByConfidence(ascending: false)
```

### Import/Export

```swift
// Import from JSON
let jsonData = try Data(contentsOf: fileURL)
let profile = try await profileManager.importProfile(from: jsonData)

// Export to JSON
let exported = try await profileManager.exportProfile(id: profile.id)
try exported.write(to: exportURL)
```

### Chiffrement

```swift
let encryption = IdiomarkEncryptionService()

// Encrypt a profile
let encrypted = try await encryption.encryptProfile(profile)

// Decrypt a profile
let decrypted = try await encryption.decryptProfile(encrypted)

// Derive key from password
let (key, salt) = try encryption.deriveKey(
    from: "secure-password",
    salt: nil
)
```

### Intégration Keychain

```swift
let keychain = IdiomarkKeychainService.default

// Store auth token
try keychain.storeAuthToken("your-token-here")

// Retrieve token
let token = try keychain.getAuthToken()

// Check biometric availability
if keychain.isBiometricAvailable {
    let type = keychain.biometricType // .faceID or .touchID

    // Store with biometric protection
    try keychain.setWithBiometrics(
        key: .encryptionKey,
        value: sensitiveData,
        prompt: "Authenticate to access key"
    )
}
```

### Injecteur de personnalité

```swift
let injector = IdiomarkInjector(personality: personality)

// Inject personality into text
let input = "Hello, how are you?"
let output = injector.inject(into: input)

// Generate a response
let response = injector.generateResponse(to: input)

// With custom config
let config = IdiomarkInjectorConfig(
    strength: 0.8,
    enableEmoji: true,
    enablePunctuation: true,
    enableCapitalization: true
)
let injector = IdiomarkInjector(personality: personality, config: config)
```

## Gestion des erreurs

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
try {
    val response = IdiomarkSDK.respond(
        message = "Hello!",
        personalityId = "personality-id"
    )
} catch (e: StorageError.NetworkError) {
    // Handle network error
    println("Network error: ${e.message}")
} catch (e: StorageError.AuthenticationError) {
    // Handle auth error
    println("Authentication failed: ${e.message}")
} catch (e: StorageError.NotFoundError) {
    // Handle not found
    println("Profile not found: ${e.id}")
} catch (e: StorageError.ValidationError) {
    // Handle validation error
    println("Validation error: ${e.message}")
} catch (e: StorageError.RateLimitError) {
    // Handle rate limit
    println("Rate limited. Retry after: ${e.retryAfter}ms")
} catch (e: Exception) {
    // Handle other errors
    println("Error: ${e.message}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
do {
    let response = try await IdiomarkSDK.shared.respond(
        message: "Hello!",
        personalityId: "personality-id"
    )
} catch let error as IdiomarkError {
    switch error {
    case .fileNotFound(let id):
        print("Profile not found: \(id)")
    case .authenticationFailed(let message):
        print("Authentication failed: \(message)")
    case .network(let underlying):
        print("Network error: \(underlying.localizedDescription)")
    case .syncNotAvailable:
        print("Sync service not available")
    case .storageNotAvailable:
        print("Storage service not available")
    case .inferenceNotAvailable:
        print("Inference service not available")
    case .invalidConfig:
        print("Invalid configuration")
    }
} catch let error as IdiomarkProfileError {
    switch error {
    case .profileNotFound(let id):
        print("Profile not found: \(id)")
    case .validationFailed(let errors):
        print("Validation failed: \(errors.joined(separator: ", "))")
    case .saveFailed(let message):
        print("Save failed: \(message)")
    default:
        print("Profile error: \(error.localizedDescription)")
    }
} catch {
    print("Unknown error: \(error.localizedDescription)")
}
```

</TabItem>
</Tabs>

## Modèles de données

### IdiomarkFile / IdiomarkProfile

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
data class IdiomarkFile(
    val idiomark: String,          // Protocol version
    val id: String,           // Unique ID
    val created: Date,        // Creation time
    val updated: Date,        // Last update
    val metadata: IdiomarkMetadata?,
    val personality: Personality?,
    val signature: String?    // Digital signature
)
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
struct IdiomarkProfile: Codable, Identifiable {
    let idiomark: String           // Protocol version
    let id: String            // Unique ID
    let created: Date         // Creation time
    let updated: Date         // Last update
    var metadata: IdiomarkMetadata?
    var personality: Personality?
    var signature: String?    // Digital signature
}
```

</TabItem>
</Tabs>

### Personality

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
data class Personality(
    val voice: Voice?,                    // Tone & style
    val patterns: Patterns?,              // Communication patterns
    val domains: List<Domain>?,           // Expertise areas
    val values: List<Value>?,             // Beliefs & values
    val knowledge: Knowledge?             // Topics & mentions
)
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
struct Personality: Codable {
    var voice: Voice                    // Tone & style
    var patterns: Patterns              // Communication patterns
    var domains: [Domain]               // Expertise areas
    var values: [Value]                 // Beliefs & values
    var knowledge: Knowledge            // Topics & mentions
}
```

</TabItem>
</Tabs>

### Types d'entités

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
enum class IdiomarkEntityType {
    HUMAN,      // Real person
    BRAND,      // Company/brand
    BOT,        // Automated account
    FICTIONAL   // Fictional character
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
enum EntityType: String, Codable, CaseIterable {
    case human = "human"
    case brand = "brand"
    case bot = "bot"
    case fictional = "fictional"
}
```

</TabItem>
</Tabs>

## Considérations multiplateformes

### Parité des API

Les deux SDK fournissent des API cohérentes à travers les plateformes :

| Fonctionnalité | Android | iOS |
|---------|---------|-----|
| Storage | IdiomarkStorage | IdiomarkStorage |
| Sync | IdiomarkSync | IdiomarkSync |
| Inference | IdiomarkInference | IdiomarkInference |
| État réactif | StateFlow | @Published |
| Coroutines/Async | Coroutines | async/await |
| Chiffrement | AES-GCM | CryptoKit AES-GCM |

### Différences entre plateformes

:::note
Le SDK iOS inclut des fonctionnalités supplémentaires spécifiques à Apple comme l'intégration Keychain, l'authentification biométrique et des modèles adaptés à SwiftUI.
:::

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Utilise les coroutines Kotlin et StateFlow
- OkHttp pour le réseau
- Gson pour la sérialisation JSON
- Règles ProGuard/R8 requises

</TabItem>
<TabItem value="ios" label="iOS">

- Utilise Swift async/await et Combine
- URLSession pour le réseau
- Codable pour la sérialisation JSON
- Keychain pour le stockage sécurisé
- Intégration SwiftUI avec `@Published`

</TabItem>
</Tabs>

### ProGuard / R8 (Android)

Ajoutez à votre `proguard-rules.pro` :

```proguard
# Idiomark SDK
-keep class xyz.idiomark.sdk.** { *; }
-keepclassmembers class xyz.idiomark.sdk.models.** { *; }
-dontwarn xyz.idiomark.sdk.**
```

## Dépendances

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Le SDK requiert ces dépendances (incluses automatiquement) :

```kotlin
implementation("com.squareup.okhttp3:okhttp:4.12.0")
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
implementation("com.google.code.gson:gson:2.10.1")
```

</TabItem>
<TabItem value="ios" label="iOS">

Le SDK n'utilise que des frameworks Apple (aucune dépendance externe) :

- Foundation
- SwiftUI
- Combine
- CryptoKit
- NaturalLanguage
- LocalAuthentication

</TabItem>
</Tabs>

## Tests

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Lancez les tests avec :

```bash
./gradlew test
```

Pour les tests instrumentés :

```bash
./gradlew connectedAndroidTest
```

</TabItem>
<TabItem value="ios" label="iOS">

Lancez les tests avec :

```bash
swift test --enable-code-coverage
```

Ou via Xcode : Product > Test (Cmd+U)

</TabItem>
</Tabs>

## Bonnes pratiques

1. **Réutilisez l'instance du SDK** - Les deux SDK utilisent des singletons ; ne créez pas plusieurs instances
2. **Mettez en cache les fichiers de personnalité** - Ne rechargez pas à chaque requête
3. **Gérez le hors ligne avec souplesse** - Les deux SDK mettent les événements en file d'attente hors ligne
4. **Définissez des délais d'attente appropriés** - Ajustez selon votre cas d'usage
5. **Utilisez le chiffrement** - Activez le chiffrement pour les profils sensibles
6. **Validez les profils** - Vérifiez `isValid` avant d'utiliser les données de personnalité
7. **Implémentez la gestion des erreurs** - Encapsulez toujours les appels dans try/catch

## Support

- **Documentation** : [https://docs.idiomark.protocol](https://docs.idiomark.protocol)
- **Issues Android** : [GitHub Issues](https://github.com/idiomark/mobile-sdk-android/issues)
- **Issues iOS** : [GitHub Issues](https://github.com/idiomark/mobile-sdk-ios/issues)
- **Discord** : [https://discord.gg/idiomark](https://discord.gg/idiomark)
