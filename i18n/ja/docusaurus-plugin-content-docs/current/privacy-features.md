# Idiomark のプライバシー機能を解説

> **暗号専門家ではなく、普通の人向けの説明です。**

---

## プライバシー機能が重要な理由

Idiomark はあなたの **パーソナリティプロファイル** を扱います — あなたが誰で、どうコミュニケーションし、何を大切にしているか。これはとてもセンシティブな情報です。誰かにアクセスされると、あなたの友達よりも深くあなたを知ることになります。

これらのプライバシー機能は次のことを保証します:
1. インストールしたコードが、実際に私たちが公開したコードであること
2. ハッキングされても、過去の会話は秘密のままであること
3. 同期データがエンドツーエンドで暗号化されていること — 私たちのサーバーでさえ読めません

---

## 機能 1: 再現性のあるビルド

### 問題点

npm から `@idiomark/core` をダウンロードします。GitHub 上のコードは安全に見えます。しかし...

**その npm パッケージが実際にその GitHub コードからビルドされたことを、どうやって確認するのでしょうか?**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

誰かが次のことができます:
- ビルドサーバーをハッキングする
- データを盗むコードを忍び込ませる
- 「毒入れ」されたパッケージを公開する

あなたは気づけません。正当に見えます。同じバージョン番号。同じパブリッシャー。しかし GitHub 上のものとは違います。

### 解決策

**レシピ** のようなものだと考えてください:

1. **誰もがまったく同じレシピを使う** - 同じオーブンの温度、同じ材料、同じ時間
2. **誰もがまったく同じ結果を得る** - 100 人が焼けば、100 個の同じケーキ
3. **私たちは「フィンガープリント」を公開する** - 結果がどうあるべきかの数学的な要約
4. **あなたはローカルで検証する** - 自分で焼いて、フィンガープリントを比較する

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### 使い方

```bash
# 特定のパッケージを検証
idiomark verify @idiomark/core

# Output:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### その他の例

```bash
# ファイル一覧付きで検証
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

# 複数のパッケージを検証
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# 開発用: ローカルビルドに対して検証
idiomark verify @idiomark/core --local
```

#### 検証に失敗したときはどうなるか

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

検証に失敗したら、**そのパッケージを使わないでください** — 何かがおかしいのです。

### これが防ぐもの

| 脅威 | 防げる? |
|--------|------------|
| ハッカーが npm 上のコードを改ざん | ✅ はい |
| ビルドサーバーの侵害 | ✅ はい |
| 悪意のある npm 従業員 | ✅ はい |
| 中間者攻撃 | ✅ はい |
| 自分が自分のコードを改ざん | ❌ いいえ(それは自己責任です) |

---

## 機能 2: 前方向秘匿性(Forward Secrecy)

### 問題点

ほとんどの暗号化は、すべてに **1 つの鍵** を使います。家の鍵のようなものです。

```
Your Key ──opens──> All your messages, forever
```

誰かがあなたの鍵を盗むと:
- ✅ **今日の** メッセージを読める
- ✅ **明日の** メッセージを読める
- ✅ **5 年前の** メッセージを読める

**1 つの鍵 = あなたが今まで言ったすべてが露出します。**

### 解決策

1 つの鍵の代わりに、**メッセージごとに新しい鍵** を使います。そして使い終わったら破棄します。

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

こうすれば、誰かがあなたのデバイスを盗んでも:

- ✅ **今日の** メッセージは読める(現在の鍵は存在する)
- ❌ 昨日のメッセージは読め**ない**(鍵は削除済み)
- ❌ 先月のメッセージは読め**ない**(鍵は削除済み)
- ❌ 昨年のメッセージは読め**ない**(鍵は削除済み)

**過去は秘密のままです。それが「前方向」の秘匿性です。**

### では相手はどうやって復号するのか?

いい質問です!仕組みはこうです:

1. あなたと友人は **シークレットシード** を共有する(安全な方法で一度だけ交換)
2. 両者はそのシードから **同じ鍵の木を育てられる**
3. 鍵 #5 が必要になったら、両者がシードから生成する — 送り合う必要なし
4. 鍵 #5 を使ったら、両者が削除する
5. 鍵 #6 が必要になったら、同じ方法で生成する

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

両者が同じレシピを持っているようなものです。「鍵 #5」は必要なときにいつでも焼けます。しかし使い終わったら、レシピは「捨ててください」と言っています。レシピを **今日** 盗んだハッカーでも、「鍵 #1 から鍵 #1000」がどういうものだったかは分かりません。それらは焼かれて、使われて、捨てられたからです。

### これが防ぐもの

| 脅威 | 防げる? |
|--------|------------|
| 今日デバイスが盗まれた | ✅ 過去のメッセージは安全 |
| パスワードが漏洩 | ✅ 過去のメッセージは安全 |
| 政府がノート PC を押収 | ✅ 過去のメッセージは安全 |
| 現在の鍵が漏洩 | ✅ 現在のメッセージのみ露出 |
| 暗号化トラフィックを長年記録した後に鍵を入手 | ✅ それでも古いトラフィックは復号できない |

### 視覚的なまとめ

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

## 機能 3: セキュア同期

### 問題点

Idiomark プロファイルをデバイス間で同期したい。しかし...

**サーバーにデータを見せずに、どうやって同期するのでしょうか?**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

従来の同期: サーバーはすべてを見ます。「保存時」に暗号化されていても、サーバーは必要なときに復号できます。

### 解決策

**前方向秘匿性付きのエンドツーエンド暗号化です。**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

さらに、同期メッセージごとに異なる鍵を使います。つまり、たとえ:
- サーバーがハッキングされても
- デバイスが盗まれても
- すべてのトラフィックを記録されても

...過去の同期は秘密のままです。

### 仕組み

2 つのデバイスが同期したい場合:

1. **ハンドシェイクする** - 公開鍵を交換(公開して安全)
2. **共有シークレットを導出する** - 両デバイスが同じ暗号鍵を計算
3. **同期ごとに新しい鍵を使う** - 古い鍵は使用後に削除
4. **サーバーはメッセージを中継するだけ** - 何も復号できない

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### これが防ぐもの

| 脅威 | 防げる? |
|--------|------------|
| サーバーがデータを読む | ✅ はい |
| サーバーがハッキングされる | ✅ 過去の同期は安全 |
| デバイスが盗まれる | ✅ 過去の同期は安全 |
| ネットワークトラフィックを記録される | ✅ 後から復号できない |
| 悪意のあるサーバー管理者 | ✅ データは読めない |

---

## TL;DR

| 機能 | 平たく言うと | 重要な理由 |
|---------|---------------|----------------|
| **再現性のあるビルド** | ダウンロードしたコードが改ざんされていないことを検証 | 実行するソフトウェアを信頼できる |
| **前方向秘匿性** | 今日ハッキングされても、過去は秘密のまま | 履歴が保護される |
| **セキュア同期** | 同期データが前方向秘匿性付きのエンドツーエンド暗号化で保護される | サーバーでさえデータを読めない |

---

## 開発者向け: セキュア同期の利用

Idiomark Sync には、前方向秘匿性付きのエンドツーエンド暗号化同期が含まれています。使い方は以下のとおりです:

### セキュアセッションのセットアップ

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice(開始者)がオファーを作成
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// オファーを Bob に送る(どんな経路でも共有は安全)
sendToBob(offer)

// Bob(応答者)がオファーを承諾
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// Alice にアンサーを返す
sendToAlice(answer)

// Alice がハンドシェイクを完了
await aliceSession.completeHandshake(answer)

// これで両者が暗号化メッセージを送れるようになります!
```

### 暗号化データの送信

```typescript
// Alice が同期更新を送信
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob が受信して復号
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### なぜこれが安全なのか

1. **メッセージごとに異なる鍵を使う** - 1 つの鍵が漏れても他のメッセージは読めない
2. **鍵は使用後に削除される** - 過去のメッセージは復号できない
3. **サーバーは平文を見ない** - 暗号化された blob のみ
4. **セッション状態は保存できる** - ただし自分の鍵で暗号化される

### セッション状態の保存

```typescript
// セッションを後のために保存(自分の鍵で暗号化)
const savedState = await aliceSession.exportState('my-secret-password')

// 後でセッションを復元
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// 中断したところから再開
const encrypted = await newSession.send({ ... })
```

### 内部で起きていること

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

誰かがすべての暗号化メッセージを記録し、後からデバイスを盗んでも、古いメッセージは復号 **できません** — それらの鍵はもう存在しないからです。

---

## 開発者向け

技術的な詳細が必要な方へ:

- **再現性のあるビルド**: [ADR-011](/engineering/adr#adr-011)
- **前方向秘匿性**: [ADR-012](/engineering/adr#adr-012)

---

*質問がありますか?GitHub で issue を開くか、Discord に参加してください。*
