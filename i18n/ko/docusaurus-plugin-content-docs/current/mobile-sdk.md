---
title: 모바일 SDK
description: iOS와 Android를 위한 네이티브 SDK로 모바일 애플리케이션에 Idiomark 성격 프로필을 통합합니다
keywords: [mobile sdk, android sdk, ios sdk, kotlin, swift, personality, idiomark]
sidebar_position: 8
---

# 모바일 SDK

Idiomark는 iOS와 Android 플랫폼 모두를 위한 네이티브 모바일 SDK를 제공합니다. 이 SDK들을 사용하면 성격 프로필, 클라우드 동기화, AI 추론을 모바일 애플리케이션에 직접 통합할 수 있습니다.

## 개요 {#overview}

두 SDK 모두 다음을 제공합니다:

- **스토리지** - Idiomark 성격 파일을 로컬 및 클라우드에서 저장하고 조회
- **싱크** - 기기 간 실시간 WebSocket 동기화
- **추론** - 성격 기반 AI 응답 생성
- **보안** - 클라이언트 측 암호화와 안전한 키체인 저장
- **리액티브 상태** - 모던 리액티브 패턴 (Android는 StateFlow, iOS는 Combine)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## 요구 사항

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Android API 26+ (Android 8.0 Oreo)
- Kotlin 1.9+
- Gradle 8.0+

</TabItem>
<TabItem value="ios" label="iOS">

- iOS 15.0+
- macOS 12.0+ (Mac Catalyst용)
- Swift 5.9+
- Xcode 14.0+

</TabItem>
</Tabs>

## 설치

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Gradle (Kotlin DSL)

`build.gradle.kts`(모듈 수준)에 추가:

```kotlin
dependencies {
    implementation("xyz.idiomark:sdk:1.0.0")
}
```

### Gradle (Groovy)

`build.gradle`에 추가:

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

`Package.swift`에 Idiomark SDK를 추가:

```swift
dependencies: [
    .package(
        url: "https://github.com/idiomark/mobile-sdk-ios.git",
        from: "1.0.0"
    )
]
```

또는 Xcode에서 추가:

1. File > Add Packages...
2. 입력: `https://github.com/idiomark/mobile-sdk-ios.git`
3. 버전 `1.0.0` 이상 선택

### CocoaPods

`Podfile`에 추가:

```ruby
pod 'IdiomarkSDK', '~> 1.0'
```

</TabItem>
</Tabs>

## 빠른 시작

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### SDK 초기화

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

### 성격 로드

```kotlin
lifecycleScope.launch {
    val file = IdiomarkSDK.load("personality-id")
    file?.let {
        println("Loaded: ${it.personality?.voice?.tone?.primary}")
    }
}
```

### 응답 생성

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

### SDK 초기화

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

### 성격 로드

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

### 응답 생성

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

## 설정

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Android SDK는 기본 설정을 갖춘 싱글턴 패턴을 사용합니다:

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

iOS SDK는 설정 가능한 옵션을 갖춘 공유 인스턴스를 사용합니다:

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

## 코어 API {#core-api}

### 성격 로드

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

### 성격 저장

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

### 응답 생성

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

### 싱크 제어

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

## 리액티브 상태

두 SDK 모두 UI 갱신을 위한 리액티브 상태 관리를 제공합니다.

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Activity/Fragment에서 StateFlow 사용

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

### Compose에서 StateFlow 사용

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

### SwiftUI에서 @Published 프로퍼티 사용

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

## 콜백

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

## 서비스 매니저

고급 사용 사례를 위해 하위 수준 서비스 매니저에 접근합니다.

### 스토리지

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

### 싱크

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

### 추론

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

## iOS 전용 기능

iOS SDK에는 Apple 플랫폼에 맞춘 추가 기능이 포함되어 있습니다.

### 프로필 매니저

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

### 임포트/익스포트

```swift
// Import from JSON
let jsonData = try Data(contentsOf: fileURL)
let profile = try await profileManager.importProfile(from: jsonData)

// Export to JSON
let exported = try await profileManager.exportProfile(id: profile.id)
try exported.write(to: exportURL)
```

### 암호화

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

### 키체인 통합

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

### 성격 인젝터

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

## 오류 처리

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

## 데이터 모델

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

### 엔티티 유형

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

## 크로스 플랫폼 고려 사항

### API 동등성

두 SDK 모두 플랫폼 전반에서 일관된 API를 제공합니다:

| 기능 | Android | iOS |
|---------|---------|-----|
| 스토리지 | IdiomarkStorage | IdiomarkStorage |
| 싱크 | IdiomarkSync | IdiomarkSync |
| 추론 | IdiomarkInference | IdiomarkInference |
| 리액티브 상태 | StateFlow | @Published |
| 코루틴/비동기 | Coroutines | async/await |
| 암호화 | AES-GCM | CryptoKit AES-GCM |

### 플랫폼 차이

:::note
iOS SDK에는 키체인 통합, 생체 인증, SwiftUI 친화적 모델 같은 Apple 전용 추가 기능이 포함되어 있습니다.
:::

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Kotlin 코루틴과 StateFlow 사용
- 네트워킹에 OkHttp
- JSON 직렬화에 Gson
- ProGuard/R8 규칙 필요

</TabItem>
<TabItem value="ios" label="iOS">

- Swift async/await와 Combine 사용
- 네트워킹에 URLSession
- JSON 직렬화에 Codable
- 안전한 저장에 키체인
- `@Published`를 통한 SwiftUI 통합

</TabItem>
</Tabs>

### ProGuard / R8 (Android)

`proguard-rules.pro`에 추가:

```proguard
# Idiomark SDK
-keep class xyz.idiomark.sdk.** { *; }
-keepclassmembers class xyz.idiomark.sdk.models.** { *; }
-dontwarn xyz.idiomark.sdk.**
```

## 의존성

<Tabs groupId="platform">
<TabItem value="android" label="Android">

SDK에는 다음 의존성이 필요합니다 (자동 포함):

```kotlin
implementation("com.squareup.okhttp3:okhttp:4.12.0")
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
implementation("com.google.code.gson:gson:2.10.1")
```

</TabItem>
<TabItem value="ios" label="iOS">

SDK는 Apple 프레임워크만 사용합니다 (외부 의존성 없음):

- Foundation
- SwiftUI
- Combine
- CryptoKit
- NaturalLanguage
- LocalAuthentication

</TabItem>
</Tabs>

## 테스팅

<Tabs groupId="platform">
<TabItem value="android" label="Android">

테스트 실행:

```bash
./gradlew test
```

인스트루먼트 테스트:

```bash
./gradlew connectedAndroidTest
```

</TabItem>
<TabItem value="ios" label="iOS">

테스트 실행:

```bash
swift test --enable-code-coverage
```

또는 Xcode에서: Product > Test (Cmd+U)

</TabItem>
</Tabs>

## 모범 사례

1. **SDK 인스턴스 재사용** - 두 SDK 모두 싱글턴을 사용합니다; 여러 인스턴스를 만들지 마세요
2. **성격 파일 캐싱** - 요청할 때마다 다시 로드하지 마세요
3. **오프라인을 우아하게 처리** - 두 SDK 모두 오프라인 시 이벤트를 큐에 넣습니다
4. **적절한 타임아웃 설정** - 사용 사례에 맞게 조정하세요
5. **암호화 사용** - 민감한 프로필에는 암호화를 활성화하세요
6. **프로필 검증** - 성격 데이터를 사용하기 전에 `isValid`를 확인하세요
7. **오류 처리 구현** - 항상 호출을 try/catch로 감싸세요

## 지원

- **문서**: [https://docs.idiomark.protocol](https://docs.idiomark.protocol)
- **Android 이슈**: [GitHub Issues](https://github.com/idiomark/mobile-sdk-android/issues)
- **iOS 이슈**: [GitHub Issues](https://github.com/idiomark/mobile-sdk-ios/issues)
- **Discord**: [https://discord.gg/idiomark](https://discord.gg/idiomark)
