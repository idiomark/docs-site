# 認証・暗号化デプロイガイド

**バージョン:** 1.0.0
**最終更新:** 2025-02-13
**対象読者:** DevOps エンジニア、システム管理者

---

## 前提条件

### 必須ソフトウェア

| ソフトウェア | バージョン | 用途 |
|----------|---------|---------|
| Node.js | 20+ LTS | ランタイム |
| pnpm | 8+ | パッケージマネージャー |
| PostgreSQL | 16+ | プライマリデータベース |
| Redis | 7+ | セッションキャッシュ・レート制限 |
| git | 最新 | バージョン管理 |

### 必須ハードウェア

**開発環境の最小構成:**
- CPU 2 コア
- RAM 4 GB
- ストレージ 20 GB

**本番環境の推奨構成:**
- CPU 4 コア以上
- RAM 8 GB 以上
- SSD ストレージ 50 GB 以上
- データベースサーバーの分離(RDS)

---

## 環境変数

### 必須の変数

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=your_secure_password_here

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password
REDIS_DB=0

# API Configuration
API_PORT=3000
NODE_ENV=production
API_URL=https://api.idiomark.org

# JWT Secret (generate with: openssl rand -base64 32)
JWT_SECRET=your_jwt_secret_minimum_32_characters

# Frontend Configuration
NEXT_PUBLIC_API_URL=https://api.idiomark.org

# OAuth (optional, for future Google/GitHub login)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Email (for production MFA verification tokens)
SMTP_HOST=smtp.resend.com
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_resend_api_key
SMTP_FROM=noreply@idiomark.org

# Monitoring (optional)
DATADOG_API_KEY=
NEWRELIC_LICENSE_KEY=
```

### 安全なシークレットの生成

```bash
# JWT シークレット(32 バイト以上)
openssl rand -base64 32

# データベースパスワード(24 バイト以上)
openssl rand -base64 24

# Redis パスワード(24 バイト以上)
openssl rand -base64 24
```

---

## ローカル開発環境のセットアップ

### 1. リポジトリのクローン

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. 依存関係のインストール

```bash
pnpm install
```

### 3. サービスの起動(Docker)

`docker-compose.yml` を作成します:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: idiomark_protocol
      POSTGRES_USER: idiomark_user
      POSTGRES_PASSWORD: dev_password_123
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass dev_password_123
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

サービスを起動します:

```bash
docker-compose up -d
```

### 4. データベースの初期化

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. 開発サーバーの起動

```bash
# ターミナル 1: API サーバー
cd packages/api
pnpm dev

# ターミナル 2: Web アプリ
cd web
pnpm dev
```

### 6. セットアップの確認

```bash
# API のヘルスチェック
curl http://localhost:3000/api/health

# Web アプリの確認
open http://localhost:3001
```

---

## 本番環境へのデプロイ

### アーキテクチャの選択肢

#### 選択肢 A: 単一サーバー(小規模な本番環境)

```
┌────────────────────────────────────┐
│  Nginx(SSL 終端)               │
│  - ポート 443 → 3000             │
└──────────────┬───────────────────┘
               │
        ┌──────┴────────────────────┐
        │  PM2 プロセスマネージャー         │
        │  - API: 4 インスタンス          │
        │  - Web: 2 インスタンス          │
        └──────┬────────────────────┘
                 │
        ┌──────────────────────────────────────────────────┐
        │  Ubuntu 22.04 LTS サーバー(単一)           │
        │  - PostgreSQL(ローカル)                     │
        │  - Redis(ローカル)                           │
        └──────────────────────────────────────────────────┘
```

**メリット:** シンプル、コスト効率が良い
**デメリット:** 単一障害点、スケーラビリティに限界
**適した規模:** ユーザー 10,000 人未満

---

#### 選択肢 B: マイクロサービス(拡張性のある本番環境)

```
┌────────────────────────────────────┐
│  ロードバランサー (HAProxy/Nginx)│
└────────────────┬────────────────┘
                 │
        ┌──────────────────────────────────────────────────────────┐
        │  アプリケーションサーバー(オートスケーリンググループ)          │
        │  ┌────────────┐  ┌────────────┐  ┌────────────┐  │
        │  │  API #1     │  │  API #2     │  │  API #3     │  │
        │  │  (Fastify)   │  │  (Fastify)   │  │  (Fastify)   │  │
        │  └──────────────┘  └──────────────┘  └──────────────┘  │
        └──────────────────────────────────────────────────────────────────┘
                            │
        ┌──────────────────────────────────────────────────────────────────┐
        │  データベースサーバー(マネージドクラウド)                        │
        │  ┌───────────────────┐  ┌───────────────────┐            │
        │  │  PostgreSQL (RDS)  │  │  Redis (Elasticache) │            │
        │  └───────────────────┘  └───────────────────┘            │
        └──────────────────────────────────────────────────────────────────────────┘
```

**メリット:** 高可用性、拡張性
**デメリット:** 複雑、コストが高い
**適した規模:** ユーザー 10,000 人超

---

### データベースのセットアップ

#### PostgreSQL(マネージドまたはセルフホスト)

```sql
-- データベースとユーザーの作成
CREATE DATABASE idiomark_protocol;
CREATE USER idiomark_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE idiomark_protocol TO idiomark_user;

-- 必要な拡張の有効化
\c idiomark_protocol
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- UUID 生成用
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";  -- UUID 関数用
```

#### Redis(マネージドまたはセルフホスト)

```bash
# 認証の有効化 (redis.conf)
requirepass your_redis_password

# メモリ上限の設定 (redis.conf)
maxmemory 2gb
maxmemory-policy allkeys-lru

# 永続化の有効化 (redis.conf)
save 900 1
save 300 10
save 60 10000
```

---

### API サーバーのデプロイ

#### 1. API パッケージのビルド

```bash
cd packages/api
pnpm build
```

#### 2. Systemd サービスの作成

`/etc/systemd/system/idiomark-api.service`:

```ini
[Unit]
Description=Idiomark API Server
After=network.target

[Service]
Type=simple
User=idiomark
WorkingDirectory=/var/www/idiomark-api
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=POSTGRES_HOST=postgres.internal
Environment=POSTGRES_PORT=5432
Environment=POSTGRES_DB=idiomark_protocol
Environment=POSTGRES_USER=idiomark_user
Environment=POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
Environment=REDIS_HOST=redis.internal
Environment=REDIS_PORT=6379
Environment=REDIS_PASSWORD=${REDIS_PASSWORD}
Environment=JWT_SECRET=${JWT_SECRET}
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```

#### 3. PM2 の設定

```bash
# API インスタンスを 4 つ起動
pm2 start server.js -i 4 --name idiomark-api

# PM2 設定の保存
pm2 save
pm2 startup
```

#### 4. Nginx の設定

`/etc/nginx/sites-available/idiomark-api.conf`:

```nginx
upstream idiomark_api {
    least_conn;
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003;
}

server {
    listen 443 ssl http2;
    server_name api.idiomark.org;

    ssl_certificate /etc/letsencrypt/live/idiomark.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/idiomark.org/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;

    # レート制限(任意)
    limit_req_zone $binary_remote_addr zone=api_limit:10m/s rate=5r/m;

    location / {
        proxy_pass http://idiomark_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}
```

サイトを有効化します:

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Web アプリのデプロイ

#### 1. Web アプリのビルド

```bash
cd web
pnpm build
```

#### 2. Vercel へのデプロイ(推奨)

```bash
# Vercel CLI のインストール
npm i -g vercel

# デプロイ
vercel --prod
```

**vercel.json** の設定:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"],
  "env": {
    "NEXT_PUBLIC_API_URL": "https://api.idiomark.org"
  }
}
```

#### 代替手段: Nginx でのセルフホスト

`/etc/nginx/sites-available/idiomark-web.conf`:

```nginx
upstream idiomark_web {
    least_conn;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}

server {
    listen 443 ssl http2;
    server_name idiomark.org;

    ssl_certificate /etc/letsencrypt/live/idiomark.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/idiomark.org/privkey.pem;

    location / {
        proxy_pass http://idiomark_web;
        proxy_http_version 1.1;
    }
}
```

---

## データベースマイグレーション

### マイグレーションの実行

```bash
cd packages/api
pnpm db:migrate
```

### マイグレーションファイル

配置場所: `packages/api/src/db/migrations/`

| ファイル | 説明 |
|------|-------------|
| 001_encrypted_profiles.sql | AES-256-GCM で暗号化されたプロフィールカラムの追加 |

### ロールバック

```bash
cd packages/api
pnpm db:rollback
```

---

## SSL/TLS の設定

### Let's Encrypt(推奨)

```bash
# Certbot のインストール
sudo apt install certbot python3-certbot-nginx

# 証明書の生成
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# 自動更新(自動的に設定されます)
sudo certbot renew --dry-run
```

### 手動 SSL(自己署名またはコーポレート証明書)

```bash
# 自己署名証明書の生成(開発用途のみ)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## モニタリングとロギング

### アプリケーションのロギング

```javascript
// 構造化ロギング(JSON)を使用
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### メトリクス(Prometheus 形式)

```javascript
// /metrics でメトリクスを公開
fastify.get('/metrics', async (request, reply) => {
  const metrics = [
    `http_requests_total{method="${request.method}",route="${request.routerPath}",status="${reply.statusCode"} ${requestCounter}`,
    `http_request_duration_seconds{route="${request.routerPath}"} ${requestDuration}`,
  ].join('\n')

  reply.type('text/plain').send(metrics)
})
```

### ヘルスチェック

**API ヘルス:** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**データベースヘルス:**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## バックアップ戦略

### PostgreSQL のバックアップ

```bash
# 日次バックアップ (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# 30 日間保持
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Redis の永続化

```bash
# 1 時間ごとの RDB スナップショット
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## セキュリティハードニング

### ファイアウォール(UFW)

```bash
# SSH を許可
sudo ufw allow 22/tcp

# HTTP/HTTPS を許可
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# ファイアウォールの有効化
sudo ufw enable
```

### fail2ban(総当たり攻撃対策)

`/etc/fail2ban/jail.local/nginx-noscript.conf`:

```ini
[nginx-noscript]
enabled = true
port = http,https
filter = nginx-noscript
logpath = /var/log/nginx/*.log
maxretry = 5
findtime = 600
bantime = 3600
```

### セキュリティヘッダー(Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## 障害復旧

### データベースの復旧

```bash
# バックアップからの復元
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Redis の復旧

```bash
# RDB スナップショットからの復元
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Git での復旧

```bash
# 本番リリースにタグを付ける
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# 必要に応じてロールバック
git checkout v0.9.9
```

---

## トラブルシューティング

### よくある問題

**問題:** API が起動しない
```
解決策: 環境変数が設定されているか確認
env | grep POSTGRES
```

**問題:** データベース接続に失敗する
```
解決策: PostgreSQL が実行中か確認
sudo systemctl status postgresql
```

**問題:** Redis 接続のタイムアウト
```
解決策: Redis にアクセスできるか確認
redis-cli -h localhost -p your_redis_password ping
```

**問題:** レート制限が機能しない
```
解決策: Redis INCR が動作しているか確認
redis-cli INCR test:counter
```

### デバッグモード

```bash
# デバッグロギングの有効化
DEBUG=* pnpm dev
```

---

## スケーラビリティ計画

### 垂直スケーリング(スケールアップ)

| ユーザー数 | CPU | RAM | データベース |
|--------|-----|-----|----------|
| 1,000 | 2 コア | 4 GB | 共有 |
| 10,000 | 4 コア | 8 GB | マネージド Small |
| 50,000 | 8 コア | 16 GB | マネージド Medium |

### 水平スケーリング(スケールアウト)

| ユーザー数 | API インスタンス | Web インスタンス | データベース |
|--------|--------------|--------------|----------|
| 10,000 | 4 | 2 | マネージド Small |
| 50,000 | 8 | 4 | マネージド Medium + リードレプリカ |
| 100,000+ | 16+ | 8+ | マネージド Large + コネクションプーラー |

---

## 本番環境チェックリスト

### ローンチ前

- [ ] 環境変数の設定
- [ ] SSL/TLS 証明書のインストール
- [ ] データベースのマイグレーションとシード
- [ ] Redis 永続化の有効化
- [ ] fail2ban の設定
- [ ] ファイアウォールルールの適用
- [ ] モニタリングの統合(Datadog/NewRelic)
- [ ] バックアップジョブのスケジュール設定
- [ ] ヘルスチェックエンドポイントの検証
- [ ] レート制限のテスト
- [ ] MFA フローのテスト

### ローンチ後

- [ ] エラー率の監視(0.1% 未満)
- [ ] レスポンスタイムの監視(p50 < 200ms)
- [ ] データベース接続の監視
- [ ] セキュリティログの日次レビュー
- [ ] バックアップ復元の週次テスト
- [ ] 依存関係の月次更新
- [ ] セキュリティ監査の四半期実施

---

## 関連ドキュメント

- [アーキテクチャ](./architecture) - システム設計の概要
- **API リファレンス** - エンドポイントのドキュメント
- [セキュリティ](/SECURITY) - セキュリティ分析
- [開発者ガイド](./developer) - コントリビュートガイド

---

## サポート

デプロイに関する問題は:
- 📧 ログを添えて GitHub issue を作成
- 💬 Discord の `#idiomark` に参加
- 📧 メール: info@idiomark.org(本番環境の緊急時のみ)

---

## 変更履歴

| バージョン | 日付 | 変更内容 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | デプロイガイド初版 |
