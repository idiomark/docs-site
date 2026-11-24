---
title: SDKs móviles
description: SDKs nativos para iOS y Android para integrar perfiles de personalidad de Idiomark en aplicaciones móviles
keywords: [mobile sdk, android sdk, ios sdk, kotlin, swift, personality, idiomark]
sidebar_position: 8
---

# SDKs móviles

Idiomark ofrece SDKs móviles nativos para las plataformas iOS y Android. Estos SDKs te permiten integrar perfiles de personalidad, sincronización en la nube e inferencia de IA directamente en tus aplicaciones móviles.

## Resumen {#overview}

Ambos SDKs proporcionan:

- **Almacenamiento** - Almacena y recupera archivos de personalidad Idiomark localmente y desde la nube
- **Sync** - Sincronización WebSocket en tiempo real entre dispositivos
- **Inferencia** - Genera respuestas de IA potenciadas por personalidad
- **Seguridad** - Cifrado en el cliente y almacenamiento seguro en el keychain
- **Estado reactivo** - Patrones reactivos modernos (StateFlow para Android, Combine para iOS)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Requisitos

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Android API 26+ (Android 8.0 Oreo)
- Kotlin 1.9+
- Gradle 8.0+

</TabItem>
<TabItem value="ios" label="iOS">

- iOS 15.0+
- macOS 12.0+ (para Mac Catalyst)
- Swift 5.9+
- Xcode 14.0+

</TabItem>
</Tabs>

## Instalación

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Gradle (Kotlin DSL)

Añade a tu `build.gradle.kts` (nivel de módulo):

```kotlin
dependencies {
    implementation("xyz.idiomark:sdk:1.0.0")
}
```

### Gradle (Groovy)

Añade a tu `build.gradle`:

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

Añade el SDK de Idiomark a tu `Package.swift`:

```swift
dependencies: [
    .package(
        url: "https://github.com/idiomark/mobile-sdk-ios.git",
        from: "1.0.0"
    )
]
```

O añádelo vía Xcode:

1. File > Add Packages...
2. Introduce: `https://github.com/idiomark/mobile-sdk-ios.git`
3. Selecciona la versión `1.0.0` o posterior

### CocoaPods

Añade a tu `Podfile`:

```ruby
pod 'IdiomarkSDK', '~> 1.0'
```

</TabItem>
</Tabs>

## Inicio rápido

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Inicializar el SDK

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK
import kotlinx.coroutines.launch

// En tu Activity o Fragment
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Iniciar el sync
        IdiomarkSDK.startSync()

        // Observar el estado
        lifecycleScope.launch {
            IdiomarkSDK.state.collect { state ->
                updateConnectionUI(state.connected)
            }
        }
    }
}
```

### Cargar una personalidad

```kotlin
lifecycleScope.launch {
    val file = IdiomarkSDK.load("personality-id")
    file?.let {
        println("Loaded: ${it.personality?.voice?.tone?.primary}")
    }
}
```

### Generar una respuesta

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

### Inicializar el SDK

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

### Cargar una personalidad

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

### Generar una respuesta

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

## Configuración

<Tabs groupId="platform">
<TabItem value="android" label="Android">

El SDK de Android usa un patrón singleton con configuración por defecto:

```kotlin
// La configuración se gestiona internamente con estos valores por defecto:
// - baseURL: "https://api.idiomark.org/storage"
// - syncURL: "wss://api.idiomark.org/ws"
// - enableSync: true
// - enableEncryption: true
// - timeout: 30000ms
// - maxRetries: 3
```

</TabItem>
<TabItem value="ios" label="iOS">

El SDK de iOS usa una instancia compartida con opciones configurables:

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
    syncInterval: 300,      // 5 minutos
    heartbeatInterval: 60,  // 1 minuto
    maxRetries: 3,
    timeout: 30,
    debug: false
)

await IdiomarkSDK.shared.initialize(config: config)
```

</TabItem>
</Tabs>

## API core {#core-api}

### Cargar personalidades

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
// Cargar por ID
val file = IdiomarkSDK.load("personality-id")

// Acceder a los datos de personalidad
file?.let {
    println("Voice: ${it.personality?.voice?.tone?.primary}")
    println("Domains: ${it.personality?.domains?.map { d -> d.name }}")
    println("Confidence: ${it.personality?.voice?.confidence}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
// Cargar por ID
let file = try await IdiomarkSDK.shared.load(id: "personality-id")

// Acceder a los datos de personalidad
print("Voice: \(file.personality?.voice.tone.primary ?? "Unknown")")
print("Domains: \(file.personality?.domains.map { $0.name } ?? [])")
print("Confidence: \(file.personality?.voice.confidence ?? 0)")
```

</TabItem>
</Tabs>

### Guardar personalidades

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

### Generar respuestas

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
lifecycleScope.launch {
    // Generar con ID de personalidad
    val response = IdiomarkSDK.respond(
        message = "Tell me about yourself",
        personalityId = "personality-id"
    )
    println("Response: $response")
}

// O usar el gestor de inferencia directamente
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
    // Generar con ID de personalidad
    let response = try await IdiomarkSDK.shared.respond(
        message: "Tell me about yourself",
        personalityId: "personality-id"
    )
    print("Response: \(response)")
}

// O establecer la personalidad activa para múltiples respuestas
let inference = IdiomarkInference(config: config)
inference.setPersonality(personality)
let response = try await inference.respond(
    message: "Hello!",
    personalityId: "personality-id"
)
```

</TabItem>
</Tabs>

### Control de sync

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
// Iniciar el sync automático
IdiomarkSDK.startSync()

// Detener el sync
IdiomarkSDK.stopSync()

// Observar el estado del sync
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
// Iniciar el sync automático
try await IdiomarkSDK.shared.startSync()

// Detener el sync
await IdiomarkSDK.shared.stopSync()

// Comprobar el estado de conexión
if IdiomarkSDK.shared.isConnected {
    print("Sync is active")
}

// Comprobar si está sincronizando
if IdiomarkSDK.shared.isSyncing {
    print("Currently syncing...")
}
```

</TabItem>
</Tabs>

## Estado reactivo

Ambos SDKs ofrecen gestión de estado reactiva para actualizaciones de UI.

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Usar StateFlow en Activities/Fragments

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Observar el estado con conciencia del ciclo de vida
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

### Usar StateFlow en Compose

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

### Usar propiedades @Published en SwiftUI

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
// Callback de cambio de archivo
IdiomarkSDK.onFileChanged = { file ->
    println("File changed: ${file.id}")
}

// Callback de sync completado
IdiomarkSDK.onSyncComplete = { result ->
    if (result.success) {
        println("Synced ${result.fileCount} files")
    } else {
        println("Sync failed: ${result.error}")
    }
}

// Callback de error
IdiomarkSDK.onError = { error ->
    println("Error: ${error.message}")
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
// Callback de cambio de archivo
IdiomarkSDK.shared.onFileChanged = { file in
    print("File changed: \(file.id)")
}

// Callback de sync completado
IdiomarkSDK.shared.onSyncComplete = { result in
    if result.success {
        print("Synced \(result.fileCount) files")
    } else {
        print("Sync failed: \(result.error ?? "Unknown error")")
    }
}

// Callback de error
IdiomarkSDK.shared.onError = { error in
    print("Error: \(error.localizedDescription)")
}
```

</TabItem>
</Tabs>

## Gestores de servicios

Accede a los gestores de servicios de nivel inferior para casos de uso avanzados.

### Storage

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
val storage = IdiomarkSDK.storage

// Listar archivos
val files = storage.list(ListRequest(limit = 50))

// Obtener un archivo específico
val file = storage.get("file-id")

// Crear archivo
val result = storage.create(file)

// Actualizar archivo
val result = storage.update(file)

// Eliminar archivo
storage.delete("file-id")

// Comprobar existencia
val exists = storage.exists("file-id")

// Vaciar la caché
storage.clearCache()
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let storage = IdiomarkStorage(config: config)

// Listar archivos
let files = try await storage.list(limit: 50, offset: 0)

// Obtener un archivo específico
let file = try await storage.get(id: "file-id")

// Crear archivo
let created = try await storage.create(file: file)

// Actualizar archivo
let updated = try await storage.update(id: "file-id", file: file)

// Eliminar archivo
try await storage.delete(id: "file-id")

// Comprobar existencia
let exists = try await storage.exists(id: "file-id")

// Almacenamiento local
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

// Conectar
sync.connect()

// Desconectar
sync.disconnect()

// Suscribirse a canales
sync.subscribe("idiomark:file-id")
sync.subscribe("user:user-id")

// Desuscribirse
sync.unsubscribe("idiomark:file-id")

// Actualizar presencia
sync.updatePresence("online", mapOf("device" to "Android"))

// Sync de descarga
sync.syncPull(since = timestamp)
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let sync = IdiomarkSync(config: config)

// Conectar
try await sync.connect()

// Desconectar
await sync.disconnect()

// Suscribirse a canales
await sync.subscribe(channels: ["idiomark:file-id", "user:user-id"])

// Sync de descarga
await sync.syncPull(since: Date(), fileId: nil)

// Comprobar conexión
if sync.isConnected {
    print("Connected")
}
```

</TabItem>
</Tabs>

### Inferencia

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
val inference = IdiomarkSDK.inference

// Establecer la personalidad activa
inference.setPersonality(personality)

// Limpiar la personalidad activa
inference.clearPersonality()

// Generar una respuesta
val response = inference.respond(
    message = "Hello!",
    personality = personality
)

// Respuesta en streaming (experimental)
inference.streamResponse(message, personality)
    .collect { chunk ->
        print(chunk.delta)
    }
```

</TabItem>
<TabItem value="ios" label="iOS">

```swift
let inference = IdiomarkInference(config: config)

// Establecer la personalidad activa
inference.setPersonality(personality)

// Limpiar la personalidad activa
inference.clearPersonality()

// Generar una respuesta
let response = try await inference.respond(
    message: "Hello!",
    personalityId: "personality-id"
)

// Respuesta en streaming
for try await chunk in inference.streamResponse(
    message: "Hello!",
    personalityId: "personality-id"
) {
    print(chunk)
}
```

</TabItem>
</Tabs>

## Características específicas de iOS

El SDK de iOS incluye características adicionales pensadas para las plataformas Apple.

### Gestor de perfiles

```swift
let profileManager = IdiomarkProfileManager()

// Cargar todos los perfiles
let profiles = try await profileManager.loadProfiles()

// Establecer el perfil activo
try profileManager.setActiveProfile(id: profile.id)

// Obtener el perfil activo
let active = profileManager.getActiveProfile()

// Buscar perfiles
let results = profileManager.searchProfiles(query: "developer")

// Filtrar por tipo de entidad
let humans = profileManager.filterProfiles(by: .human)

// Ordenar por confianza
let sorted = profileManager.sortByConfidence(ascending: false)
```

### Importar/Exportar

```swift
// Importar desde JSON
let jsonData = try Data(contentsOf: fileURL)
let profile = try await profileManager.importProfile(from: jsonData)

// Exportar a JSON
let exported = try await profileManager.exportProfile(id: profile.id)
try exported.write(to: exportURL)
```

### Cifrado

```swift
let encryption = IdiomarkEncryptionService()

// Cifrar un perfil
let encrypted = try await encryption.encryptProfile(profile)

// Descifrar un perfil
let decrypted = try await encryption.decryptProfile(encrypted)

// Derivar una clave desde una contraseña
let (key, salt) = try encryption.deriveKey(
    from: "secure-password",
    salt: nil
)
```

### Integración con Keychain

```swift
let keychain = IdiomarkKeychainService.default

// Almacenar token de autenticación
try keychain.storeAuthToken("your-token-here")

// Recuperar token
let token = try keychain.getAuthToken()

// Comprobar la disponibilidad biométrica
if keychain.isBiometricAvailable {
    let type = keychain.biometricType // .faceID o .touchID

    // Almacenar con protección biométrica
    try keychain.setWithBiometrics(
        key: .encryptionKey,
        value: sensitiveData,
        prompt: "Authenticate to access key"
    )
}
```

### Inyector de personalidad

```swift
let injector = IdiomarkInjector(personality: personality)

// Inyectar personalidad en texto
let input = "Hello, how are you?"
let output = injector.inject(into: input)

// Generar una respuesta
let response = injector.generateResponse(to: input)

// Con configuración personalizada
let config = IdiomarkInjectorConfig(
    strength: 0.8,
    enableEmoji: true,
    enablePunctuation: true,
    enableCapitalization: true
)
let injector = IdiomarkInjector(personality: personality, config: config)
```

## Manejo de errores

<Tabs groupId="platform">
<TabItem value="android" label="Android">

```kotlin
try {
    val response = IdiomarkSDK.respond(
        message = "Hello!",
        personalityId = "personality-id"
    )
} catch (e: StorageError.NetworkError) {
    // Manejar error de red
    println("Network error: ${e.message}")
} catch (e: StorageError.AuthenticationError) {
    // Manejar error de autenticación
    println("Authentication failed: ${e.message}")
} catch (e: StorageError.NotFoundError) {
    // Manejar no encontrado
    println("Profile not found: ${e.id}")
} catch (e: StorageError.ValidationError) {
    // Manejar error de validación
    println("Validation error: ${e.message}")
} catch (e: StorageError.RateLimitError) {
    // Manejar límite de peticiones
    println("Rate limited. Retry after: ${e.retryAfter}ms")
} catch (e: Exception) {
    // Manejar otros errores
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

## Modelos de datos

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

### Tipos de entidad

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

## Consideraciones multiplataforma

### Paridad de API

Ambos SDKs ofrecen APIs consistentes entre plataformas:

| Característica | Android | iOS |
|---------|---------|-----|
| Storage | IdiomarkStorage | IdiomarkStorage |
| Sync | IdiomarkSync | IdiomarkSync |
| Inference | IdiomarkInference | IdiomarkInference |
| Estado reactivo | StateFlow | @Published |
| Corrutinas/Async | Corrutinas | async/await |
| Cifrado | AES-GCM | CryptoKit AES-GCM |

### Diferencias entre plataformas

:::note
El SDK de iOS incluye características adicionales específicas de Apple como la integración con Keychain, la autenticación biométrica y modelos compatibles con SwiftUI.
:::

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Usa corrutinas de Kotlin y StateFlow
- OkHttp para redes
- Gson para serialización JSON
- Se requieren reglas de ProGuard/R8

</TabItem>
<TabItem value="ios" label="iOS">

- Usa Swift async/await y Combine
- URLSession para redes
- Codable para serialización JSON
- Keychain para almacenamiento seguro
- Integración con SwiftUI mediante `@Published`

</TabItem>
</Tabs>

### ProGuard / R8 (Android)

Añade a tu `proguard-rules.pro`:

```proguard
# Idiomark SDK
-keep class xyz.idiomark.sdk.** { *; }
-keepclassmembers class xyz.idiomark.sdk.models.** { *; }
-dontwarn xyz.idiomark.sdk.**
```

## Dependencias

<Tabs groupId="platform">
<TabItem value="android" label="Android">

El SDK requiere estas dependencias (incluidas automáticamente):

```kotlin
implementation("com.squareup.okhttp3:okhttp:4.12.0")
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
implementation("com.google.code.gson:gson:2.10.1")
```

</TabItem>
<TabItem value="ios" label="iOS">

El SDK solo usa frameworks de Apple (sin dependencias externas):

- Foundation
- SwiftUI
- Combine
- CryptoKit
- NaturalLanguage
- LocalAuthentication

</TabItem>
</Tabs>

## Pruebas

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Ejecuta las pruebas con:

```bash
./gradlew test
```

Para pruebas instrumentadas:

```bash
./gradlew connectedAndroidTest
```

</TabItem>
<TabItem value="ios" label="iOS">

Ejecuta las pruebas con:

```bash
swift test --enable-code-coverage
```

O vía Xcode: Product > Test (Cmd+U)

</TabItem>
</Tabs>

## Buenas prácticas

1. **Reutiliza la instancia del SDK** - Ambos SDKs usan singletons; no crees múltiples instancias
2. **Cachea los archivos de personalidad** - No los recargues en cada petición
3. **Maneja el offline con elegancia** - Ambos SDKs encolan eventos cuando no hay conexión
4. **Establece timeouts apropiados** - Ajústalos según tu caso de uso
5. **Usa el cifrado** - Activa el cifrado para perfiles sensibles
6. **Valida los perfiles** - Comprueba `isValid` antes de usar los datos de personalidad
7. **Implementa manejo de errores** - Envuelve siempre las llamadas en try/catch

## Soporte

- **Documentación**: [https://docs.idiomark.protocol](https://docs.idiomark.protocol)
- **Issues de Android**: [GitHub Issues](https://github.com/idiomark/mobile-sdk-android/issues)
- **Issues de iOS**: [GitHub Issues](https://github.com/idiomark/mobile-sdk-ios/issues)
- **Discord**: [https://discord.gg/idiomark](https://discord.gg/idiomark)
