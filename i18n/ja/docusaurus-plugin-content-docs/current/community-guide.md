# アダプターコミュニティコントリビューションクイックリファレンス

これは Idiomark にアダプターをコントリビュートするためのクイックリファレンスガイドです。詳細な情報については、完全なドキュメントを参照してください。

## クイックスタート（5 分）

```bash
# 1. bounties.yaml からアダプターを選ぶ
cat bounties.yaml | grep -A 5 "name: reddit"

# 2. 声明する（GitHub issue にコメントするか CLI を使う）
pnpm tsx scripts/bounty.ts claim reddit @yourusername

# 3. アダプターのスキャフォールドを生成
pnpm cli generate adapter

# 4. 実装、テスト、検証
cd packages/adapters/reddit
pnpm test
pnpm build
pnpm tsx ../../scripts/validate-adapter.ts reddit

# 5. PR を提出
git checkout -b adapter/reddit
git add .
git commit -m "feat: add Reddit adapter"
git push origin adapter/reddit
# その後、アダプターテンプレートを使って PR を作成
```

## 必須コマンド

```bash
# Bounty 管理
pnpm tsx scripts/bounty.ts list                      # List all bounties
pnpm tsx scripts/bounty.ts claim <platform> <user>   # Claim a bounty
pnpm tsx scripts/bounty.ts complete <platform>       # Mark complete
pnpm tsx scripts/bounty.ts stats                     # Show statistics

# アダプター開発
pnpm cli generate adapter                            # Generate scaffold
pnpm test --filter @idiomark/adapter-<name>               # Run tests
pnpm build --filter @idiomark/adapter-<name>              # Build
pnpm typecheck --filter @idiomark/adapter-<name>          # Type check
pnpm lint --filter @idiomark/adapter-<name>               # Lint

# 検証
pnpm tsx scripts/validate-adapter.ts <name>          # Validate adapter
```

## 品質チェックリスト

提出前に以下を確認してください:

- [ ] `PlatformAdapter` インターフェースを実装している
- [ ] すべての型が `types.ts` に定義されている
- [ ] レートリミット処理が実装されている
- [ ] 401、429、5xx のエラーハンドリングがある
- [ ] テストカバレッジが 80% 超
- [ ] 例を含む README がある
- [ ] ハードコードされた認証情報がない
- [ ] 警告なしでビルドできる

## ファイルの場所

```
E:/dev/projects/idiomark/
├── docs/
│   ├── contributing-adapters.md    # Full contribution guide
│   ├── adapter-quality.md          # Quality standards
│   └── adapters-guide.md           # Implementation details
├── bounties.yaml                   # Available bounties
├── HALL_OF_FAME.md                 # Top contributors
├── contributing.md                 # General contributing guide
├── packages/adapters/
│   ├── github/                     # Example adapter
│   ├── twitter/                    # Example adapter
│   └── registry.json               # Adapter registry
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── adapter_request.md      # Request new adapter
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── adapter.md              # PR template
│   └── workflows/
│       └── adapter-test.yml        # CI/CD tests
└── scripts/
    ├── bounty.ts                   # Bounty management
    └── validate-adapter.ts         # Validation tool
```

## Bounty レベル

| 優先度    | Bounty | 例                        |
| ----------- | ------ | ------------------------------- |
| P0（高）   | $100+  | Reddit、YouTube、Stack Overflow |
| P1（中） | $50-99 | Medium、DEV.to、Bluesky         |
| P2（低）    | $25-49 | Tumblr、Pinterest、Mastodon     |

## コードレビューのタイムライン

1. **初回レビュー**: 2〜3 営業日
2. **フィードバックへの対応**: 1 週間
3. **最終レビュー**: 2〜3 営業日
4. **マージ**: 承認 2 件以上で
5. **支払い**: 7 日以内

## ヘルプの入手 {#getting-help}

- **ドキュメント**: [docs](./) ディレクトリを参照
- **Issue**: GitHub issue を作成
- **Discussions**: GitHub Discussions を利用
- **メール**: info@idiomark.org

## 貢献の承認

コントリビューターは以下で承認されます:

- [Hall of Fame](https://idiomark.org/hall-of-fame) - トップコントリビューター
- アダプターの README - アダプター内にあなたの名前が載ります
- バッジ - GitHub プロフィール用

---

**コントリビュートする準備はできましたか？ [Bounties ページ](https://idiomark.org/bounties) をチェックして、今日からアダプターを引き受けましょう！**
