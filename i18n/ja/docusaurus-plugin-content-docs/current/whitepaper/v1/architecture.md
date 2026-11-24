# Idiomark v1.0 アーキテクチャ

**現行**: Production | **バージョン**: 1.0.0 | **ステータス**: Stable

---

## システムアーキテクチャの概要

Idiomark v1.0 は、パーソナリティを抽出、保存、注入するために連携する **7 つのコアパッケージ**で構成されます：

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## コンポーネントの責務

| コンポーネント | 責務 |
|-----------|---------------|
| **@idiomark/core** | Idiomark ファイルフォーマット、抽出ロジック、検証スキーマ |
| **@idiomark/adapters** | プラットフォーム統合（Twitter、GitHub、Reddit など） |
| **@idiomark/cli** | すべての操作をカバーするコマンドラインインターフェース |
| **@idiomark/sdk** | プログラム的アクセスのための TypeScript SDK |
| **@idiomark/web** | デモサイトと結果ビューア |

---

## データフロー

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### ステップバイステップ

1. **ユーザーが実行**: `idiomark extract --twitter --github`
2. **CLI が初期化**: OAuth 認証情報つきでアダプターを初期化
3. **アダプターが取得**: 最近のコンテンツ（投稿、コメント、コミット）
4. **アナライザーが処理**: NLP + LLM 分析でコンテンツを処理
5. **Idiomark ファイル生成**: パーソナリティディメンションつきで生成
6. **ユーザーが検証**: `idiomark validate personality.idiomark.json`

---

## パッケージの相互作用

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
EOFMK'
echo "v1/architecture.md created"
