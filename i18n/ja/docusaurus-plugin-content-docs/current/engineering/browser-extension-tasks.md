# Idiomark ブラウザ拡張 - 残タスク

## ✅ 完了(ローカルのみ)
- [x] プラットフォーム検出(ChatGPT、Claude、Perplexity)
- [x] ローカルプロフィールストレージ (chrome.storage.local)
- [x] パーソナリティプロンプトの構築
- [x] コンテンツスクリプトによるプロフィール注入
- [x] ビジュアルインジケーター(アクティブプロフィールバッジ)
- [x] サンプルプロフィールの同梱
- [x] SPA ナビゲーション対応

## 🚧 未実装のコンポーネント

### 高優先度

#### 1. Idiomark クラウド API バックエンド
**ステータス:** 外部 API のデプロイ待ちでブロック中
**ファイル:** なし(新規サービス)
**工数:** 2〜3 日

**必要なエンドポイント:**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**技術スタック:** Fastify/Express + PostgreSQL + Redis

---

#### 2. 本物の暗号化(Libsodium)
**ステータス:** テンプレートのみ
**ファイル:** `packages/browser-extension/src/services/cloud-api.ts`
**工数:** 1 日

**現状:**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Libsodium を使った適切な暗号化を実装する
  return btoa(JSON.stringify(profile))  // ❌ 本物の暗号化ではない
}
```

**必要な実装:**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... 実際の Libsodium 暗号化
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... 実際の Libsodium 復号
  }
}
```

---

#### 3. X (Twitter) プラットフォーム対応
**ステータス:** 未着手
**ファイル:** `src/content-scripts/x.ts` の作成が必要
**工数:** 4〜6 時間

**プラットフォーム固有の要件:**
- ツイート作成画面への注入(チャットインターフェースではない)
- 文字数制限への対応(280 文字)
- ハッシュタグ挿入ロジック
- 異なる UI セレクター(Grok 統合)

---

#### 4. Copilot プラットフォーム対応
**ステータス:** 未着手
**ファイル:** `src/content-scripts/copilot.ts` の作成が必要
**工数:** 4〜6 時間

**プラットフォーム固有の要件:**
- Bing チャットの統合
- Microsoft アカウント OAuth
- 異なる会話コンテキスト構造

---

### 中優先度

#### 5. プロフィールエディター UI
**ステータス:** テンプレートのみ(popup.html は存在するが基本的なもの)
**ファイル:** `src/popup.ts`、`src/popup.html`、`src/popup.css`
**工数:** 3〜5 日

**必要な機能:**
- リアルタイムのパーソナリティスライダー(トーン、フォーマリティ、ユーモアなど)
- 生成プロンプトのライブプレビュー
- ビジュアルな特性ビルダー
- トップ絵文字用の絵文字ピッカー
- 知識ドメインエディター
- バリューのセンチメントエディター

---

#### 6. 利用アナリティクス
**ステータス:** 未着手
**ファイル:** `packages/browser-extension/src/services/analytics.ts`
**工数:** 2〜3 日

**追跡するイベント:**
- プロフィール注入イベント
- プラットフォーム利用状況(どのプラットフォームが最も使われているか)
- エラー率
- 同期の成功/失敗
- プロフィールの作成/削除

**プライバシー:** 匿名、ローカルのみ(ユーザーデータはサーバーに送信しない)

---

### 低優先度(あれば望ましい)

#### 7. プロフィールの共有/エクスポート
**ステータス:** 未着手
**工数:** 2〜3 日

**機能:**
- プロフィールを .idiomark ファイルとしてエクスポート
- 共有リンクのクリップボードへのコピー
- モバイルインポート用の QR コード
- 公開/非公開プロフィールの切り替え

---

#### 8. Chrome ウェブストアへの公開
**ステータス:** 準備未完了
**工数:** 1 週間

**チェックリスト:**
- [ ] ストアリスティングの作成(スクリーンショット、説明文)
- [ ] 5 ドルの開発者手数料の支払い
- [ ] プライバシーポリシーページ
- [ ] 利用規約
- [ ] レビューへの提出
- [ ] レビュープロセスへの対応

---

## 推奨エージェント割り当て

**エージェント 1: クラウド API バックエンド**(汎用エージェント)
- Fastify/Express API サーバーの構築
- すべてのエンドポイントの実装
- PostgreSQL スキーマのセットアップ
- Redis キャッシュレイヤー
- OAuth トークン処理

**エージェント 2: X プラットフォーム コンテンツスクリプト**(汎用エージェント)
- `src/content-scripts/x.ts` の作成
- ツイート作成画面の検出を実装
- 文字数制限への対応
- ハッシュタグ/メンションのロジック
- Grok インターフェースでの注入テスト

**エージェント 3: Libsodium 暗号化**(汎用エージェント)
- base64 エンコードを本物の暗号化に置き換え
- 鍵ペアの生成
- プロフィールの暗号化/復号
- クラウド API クライアントとの統合

---

## 実行順序

1. **エージェント 1 を開始**(クラウド API)- エージェント 2 と 3 をブロック(共有には暗号化と API が必要)
2. **エージェント 2 を開始**(X プラットフォーム)- 独立
3. **エージェント 3 を開始**(暗号化)- エージェント 1 の API エンドポイントが準備でき次第

---

## 工数見積もり

| タスク | 工数 | 依存関係 |
|-------|----------|--------------|
| クラウド API バックエンド | 2〜3 日 | なし |
| X プラットフォーム対応 | 4〜6 時間 | なし |
| Libsodium 暗号化 | 1 日 | クラウド API(テスト用) |
| **クリティカルパス合計** | **約 5〜7 日** | |

---

*エージェントの起動準備ができています。どれから始めましょうか?*
