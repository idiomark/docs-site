---
title: 移动端 SDK
description: 用于 iOS 和 Android 的原生 SDK，将 Idiomark 个性档案集成到移动应用中
keywords: [mobile sdk, android sdk, ios sdk, kotlin, swift, personality, idiomark]
sidebar_position: 8
---

# 移动端 SDK

Idiomark 为 iOS 和 Android 平台提供原生移动 SDK。这些 SDK 让你能够将个性档案、云端同步和 AI 推理直接集成到你的移动应用中。

## 概览

两个 SDK 都提供：

- **存储** - 在本地和云端存储、读取 Idiomark 个性文件
- **同步** - 跨设备的实时 WebSocket 同步
- **推理** - 生成由个性驱动的 AI 响应
- **安全** - 客户端加密与安全的 keychain 存储
- **响应式状态** - 现代响应式模式（Android 使用 StateFlow，iOS 使用 Combine）

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## 环境要求

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- Android API 26+（Android 8.0 Oreo）
- Kotlin 1.9+
- Gradle 8.0+

</TabItem>
<TabItem value="ios" label="iOS">

- iOS 15.0+
- macOS 12.0+（用于 Mac Catalyst）
- Swift 5.9+
- Xcode 14.0+

</TabItem>
</Tabs>

## 安装

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### Gradle（Kotlin DSL）

添加到你的 `build.gradle.kts`（模块级）：

```kotlin
dependencies {
    implementation("xyz.idiomark:sdk:1.0.0")
}
```

### Gradle（Groovy）

添加到你的 `build.gradle`：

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

将 Idiomark SDK 添加到你的 `Package.swift`：

```swift
dependencies: [
    .package(
        url: "https://github.com/idiomark/mobile-sdk-ios.git",
        from: "1.0.0"
    )
]
```

或通过 Xcode 添加：

1. File > Add Packages...
2. 输入：`https://github.com/idiomark/mobile-sdk-ios.git`
3. 选择 `1.0.0` 或更高版本

### CocoaPods

添加到你的 `Podfile`：

```ruby
pod 'IdiomarkSDK', '~> 1.0'
```

</TabItem>
</Tabs>

## 快速入门

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### 初始化 SDK

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK
import kotlinx.coroutines.launch

// In your Activity or Fragment
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // 启动同步
        IdiomarkSDK.startSync()

        // 观察状态
        lifecycleScope.launch {
            IdiomarkSDK.state.collect { state ->
                updateConnectionUI(state.connected)
            }
        }
    }
}
```

### 加载个性

```kotlin
lifecycleScope.launch {
    val file = IdiomarkSDK.load("personality-id")
    file?.let {
        println("Loaded: ${it.personality?.voice?.tone?.primary}")
    }
}
```

### 生成响应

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

### 初始化 SDK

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

### 加载个性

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

### 生成响应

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

## 配置

<Tabs groupId="platform">
<TabItem value="android" label="Android">

Android SDK 采用单例模式，并使用默认配置：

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

iOS SDK 使用共享实例，并支持可配置的选项：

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

## 核心 API

### 加载个性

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

### 保存个性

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

### 生成响应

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

### 同步控制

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

## 响应式状态

两个 SDK 都提供用于 UI 更新的响应式状态管理。

<Tabs groupId="platform">
<TabItem value="android" label="Android">

### 在 Activity/Fragment 中使用 StateFlow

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

### 在 Compose 中使用 StateFlow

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

### 在 SwiftUI 中使用 @Published 属性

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

## 回调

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

## 服务管理器

如需高级用法，可以直接访问底层的服务管理器。

### 存储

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

### 同步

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

### 推理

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

## iOS 专属功能

iOS SDK 包含针对 Apple 平台的额外功能。

### 档案管理器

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

### 导入/导出

```swift
// Import from JSON
let jsonData = try Data(contentsOf: fileURL)
let profile = try await profileManager.importProfile(from: jsonData)

// Export to JSON
let exported = try await profileManager.exportProfile(id: profile.id)
try exported.write(to: exportURL)
```

### 加密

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

### Keychain 集成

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

### 个性注入器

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

## 错误处理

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

## 数据模型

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

### 实体类型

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

## 跨平台注意事项

### API 一致性

两个 SDK 在各平台上提供一致的 API：

| 功能 | Android | iOS |
|---------|---------|-----|
| 存储 | IdiomarkStorage | IdiomarkStorage |
| 同步 | IdiomarkSync | IdiomarkSync |
| 推理 | IdiomarkInference | IdiomarkInference |
| 响应式状态 | StateFlow | @Published |
| 协程/异步 | Coroutines | async/await |
| 加密 | AES-GCM | CryptoKit AES-GCM |

### 平台差异

:::note
iOS SDK 包含额外的 Apple 专属功能，例如 Keychain 集成、生物识别认证，以及对 SwiftUI 友好的数据模型。
:::

<Tabs groupId="platform">
<TabItem value="android" label="Android">

- 使用 Kotlin 协程和 StateFlow
- 使用 OkHttp 进行网络请求
- 使用 Gson 进行 JSON 序列化
- 需要 ProGuard/R8 规则

</TabItem>
<TabItem value="ios" label="iOS">

- 使用 Swift async/await 和 Combine
- 使用 URLSession 进行网络请求
- 使用 Codable 进行 JSON 序列化
- 使用 Keychain 进行安全存储
- 通过 `@Published` 与 SwiftUI 集成

</TabItem>
</Tabs>

### ProGuard / R8（Android）

添加到你的 `proguard-rules.pro`：

```proguard
# Idiomark SDK
-keep class xyz.idiomark.sdk.** { *; }
-keepclassmembers class xyz.idiomark.sdk.models.** { *; }
-dontwarn xyz.idiomark.sdk.**
```

## 依赖

<Tabs groupId="platform">
<TabItem value="android" label="Android">

SDK 需要以下依赖（会自动包含）：

```kotlin
implementation("com.squareup.okhttp3:okhttp:4.12.0")
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
implementation("com.google.code.gson:gson:2.10.1")
```

</TabItem>
<TabItem value="ios" label="iOS">

SDK 仅使用 Apple 系统框架（无外部依赖）：

- Foundation
- SwiftUI
- Combine
- CryptoKit
- NaturalLanguage
- LocalAuthentication

</TabItem>
</Tabs>

## 测试

<Tabs groupId="platform">
<TabItem value="android" label="Android">

运行测试：

```bash
./gradlew test
```

运行设备端（instrumented）测试：

```bash
./gradlew connectedAndroidTest
```

</TabItem>
<TabItem value="ios" label="iOS">

运行测试：

```bash
swift test --enable-code-coverage
```

或通过 Xcode：Product > Test（Cmd+U）

</TabItem>
</Tabs>

## 最佳实践

1. **复用 SDK 实例** - 两个 SDK 都使用单例；不要创建多个实例
2. **缓存个性文件** - 不要在每次请求时都重新加载
3. **优雅处理离线状态** - 两个 SDK 都会在离线时将事件排队
4. **设置合适的超时时间** - 根据你的使用场景调整
5. **启用加密** - 对敏感档案启用加密
6. **校验档案** - 使用个性数据前先检查 `isValid`
7. **实现错误处理** - 始终用 try/catch 包裹调用

## 支持

- **文档**：[https://docs.idiomark.protocol](https://docs.idiomark.protocol)
- **Android 问题**：[GitHub Issues](https://github.com/idiomark/mobile-sdk-android/issues)
- **iOS 问题**：[GitHub Issues](https://github.com/idiomark/mobile-sdk-ios/issues)
- **Discord**：[https://discord.gg/idiomark](https://discord.gg/idiomark)
