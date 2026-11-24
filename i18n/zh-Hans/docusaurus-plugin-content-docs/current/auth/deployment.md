# 认证与加密部署指南

**版本:** 1.0.0
**最后更新:** 2025-02-13
**目标读者:** DevOps 工程师、系统管理员

---

## 前置条件 {#prerequisites}

### 所需软件

| 软件 | 版本 | 用途 |
|----------|---------|---------|
| Node.js | 20+ LTS | 运行时 |
| pnpm | 8+ | 包管理器 |
| PostgreSQL | 16+ | 主数据库 |
| Redis | 7+ | 会话缓存与限流 |
| git | 最新版 | 版本控制 |

### 所需硬件

**开发环境最低配置：**
- 2 个 CPU 核心
- 4 GB 内存
- 20 GB 存储

**生产环境推荐配置：**
- 4 个以上 CPU 核心
- 8 GB 以上内存
- 50 GB 以上 SSD 存储
- 独立数据库服务器（RDS）

---

## 环境变量 {#environment-variables}

### 必需变量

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

### 生成安全密钥

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## 本地开发环境搭建

### 1. 克隆仓库

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. 安装依赖

```bash
pnpm install
```

### 3. 启动服务（Docker）

创建 `docker-compose.yml`：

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

启动服务：

```bash
docker-compose up -d
```

### 4. 初始化数据库

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. 启动开发服务器

```bash
# Terminal 1: API server
cd packages/api
pnpm dev

# Terminal 2: Web app
cd web
pnpm dev
```

### 6. 验证安装

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## 生产环境部署 {#production-deployment}

### 架构选项

#### 选项 A：单服务器（小型生产环境）

```
┌────────────────────────────────────┐
│  Nginx (SSL Termination)      │
│  - Port 443 → 3000             │
└──────────────┬───────────────────┘
               │
        ┌──────┴────────────────────┐
        │  PM2 Process Manager         │
        │  - API: 4 instances          │
        │  - Web: 2 instances          │
        └──────┬────────────────────┘
                 │
        ┌──────────────────────────────────────────────────┐
        │  Single Ubuntu 22.04 LTS Server           │
        │  - PostgreSQL (local)                     │
        │  - Redis (local)                           │
        └──────────────────────────────────────────────────┘
```

**优点：** 简单、成本低
**缺点：** 单点故障，扩展性有限
**适用场景：** 用户数 < 10,000

---

#### 选项 B：微服务（可扩展生产环境）

```
┌────────────────────────────────────┐
│  Load Balancer (HAProxy/Nginx)│
└────────────────┬────────────────┘
                 │
        ┌──────────────────────────────────────────────────────────┐
        │  Application Servers (Auto-scaling group)          │
        │  ┌────────────┐  ┌────────────┐  ┌────────────┐  │
        │  │  API #1     │  │  API #2     │  │  API #3     │  │
        │  │  (Fastify)   │  │  (Fastify)   │  │  (Fastify)   │  │
        │  └──────────────┘  └──────────────┘  └──────────────┘  │
        └──────────────────────────────────────────────────────────────────┘
                            │
        ┌──────────────────────────────────────────────────────────────────┐
        │  Database Servers (Managed Cloud)                        │
        │  ┌───────────────────┐  ┌───────────────────┐            │
        │  │  PostgreSQL (RDS)  │  │  Redis (Elasticache) │            │
        │  └───────────────────┘  └───────────────────┘            │
        └──────────────────────────────────────────────────────────────────┘
```

**优点：** 高可用、可扩展
**缺点：** 复杂、成本更高
**适用场景：** 用户数 > 10,000

---

### 数据库搭建

#### PostgreSQL（托管或自托管）

```sql
-- Create database and user
CREATE DATABASE idiomark_protocol;
CREATE USER idiomark_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE idiomark_protocol TO idiomark_user;

-- Enable required extensions
\c idiomark_protocol
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- For UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";  -- For UUID functions
```

#### Redis（托管或自托管）

```bash
# Enable authentication (redis.conf)
requirepass your_redis_password

# Set memory limit (redis.conf)
maxmemory 2gb
maxmemory-policy allkeys-lru

# Enable persistence (redis.conf)
save 900 1
save 300 10
save 60 10000
```

---

### API 服务器部署

#### 1. 构建 API 包

```bash
cd packages/api
pnpm build
```

#### 2. 创建 Systemd 服务

`/etc/systemd/system/idiomark-api.service`：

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

#### 3. 配置 PM2

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. 配置 Nginx

`/etc/nginx/sites-available/idiomark-api.conf`：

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

    # Rate limiting (optional)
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

启用站点：

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Web 应用部署

#### 1. 构建 Web 应用

```bash
cd web
pnpm build
```

#### 2. 部署到 Vercel（推荐）

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**vercel.json** 配置：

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

#### 备选方案：使用 Nginx 自托管

`/etc/nginx/sites-available/idiomark-web.conf`：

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

## 数据库迁移 {#database-migrations}

### 执行迁移

```bash
cd packages/api
pnpm db:migrate
```

### 迁移文件

所在目录：`packages/api/src/db/migrations/`

| 文件 | 说明 |
|------|-------------|
| 001_encrypted_profiles.sql | 添加 AES-256-GCM 加密档案列 |

### 回滚

```bash
cd packages/api
pnpm db:rollback
```

---

## SSL/TLS 配置

### Let's Encrypt（推荐）

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### 手动 SSL（自签名或企业证书）

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## 监控与日志 {#monitoring-and-logging}

### 应用日志

```javascript
// Use structured logging (JSON)
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### 指标（Prometheus 格式）

```javascript
// Expose metrics at /metrics
fastify.get('/metrics', async (request, reply) => {
  const metrics = [
    `http_requests_total{method="${request.method}",route="${request.routerPath}",status="${reply.statusCode"} ${requestCounter}`,
    `http_request_duration_seconds{route="${request.routerPath}"} ${requestDuration}`,
  ].join('\n')

  reply.type('text/plain').send(metrics)
})
```

### 健康检查

**API 健康状态：** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**数据库健康状态：**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## 备份策略 {#backup-strategy}

### PostgreSQL 备份

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Redis 持久化

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## 安全加固 {#security-hardening}

### 防火墙（UFW）

```bash
# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable
```

### fail2ban（防暴力破解）

`/etc/fail2ban/jail.local/nginx-noscript.conf`：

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

### 安全响应头（Nginx）

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## 灾难恢复 {#disaster-recovery}

### 数据库恢复

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Redis 恢复

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Git 恢复

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## 故障排查 {#troubleshooting}

### 常见问题

**问题：** API 无法启动
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**问题：** 数据库连接失败
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**问题：** Redis 连接超时
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**问题：** 限流不生效
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### 调试模式

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## 扩容规划 {#scalability-planning}

### 垂直扩容（Scale Up）

| 用户数 | CPU | 内存 | 数据库 |
|--------|-----|-----|----------|
| 1,000 | 2 核 | 4 GB | 共享 |
| 10,000 | 4 核 | 8 GB | 托管小型 |
| 50,000 | 8 核 | 16 GB | 托管中型 |

### 水平扩容（Scale Out）

| 用户数 | API 实例 | Web 实例 | 数据库 |
|--------|--------------|--------------|----------|
| 10,000 | 4 | 2 | 托管小型 |
| 50,000 | 8 | 4 | 托管中型 + 只读副本 |
| 100,000+ | 16+ | 8+ | 托管大型 + 连接池 |

---

## 生产环境检查清单 {#production-checklist}

### 上线前

- [ ] 环境变量已配置
- [ ] SSL/TLS 证书已安装
- [ ] 数据库已迁移并填充种子数据
- [ ] Redis 持久化已启用
- [ ] fail2ban 已配置
- [ ] 防火墙规则已应用
- [ ] 监控已接入（Datadog/NewRelic）
- [ ] 备份任务已排期
- [ ] 健康检查端点已验证
- [ ] 限流已测试
- [ ] MFA 流程已测试

### 上线后

- [ ] 监控错误率（< 0.1%）
- [ ] 监控响应时间（p50 < 200ms）
- [ ] 监控数据库连接
- [ ] 每日审查安全日志
- [ ] 每周测试备份恢复
- [ ] 每月更新依赖
- [ ] 每季度安全审计

---

## 相关文档

- [架构](./architecture) - 系统设计概览
- **API 参考** - 端点文档
- [安全](/SECURITY) - 安全分析
- [开发者指南](./developer) - 贡献指南

---

## 支持

部署问题请通过以下方式反馈：
- 📧 携带日志创建 GitHub issue
- 💬 加入 Discord 的 `#idiomark` 频道
- 📧 邮箱：info@idiomark.org（仅限生产环境紧急事故）

---

## 变更日志

| 版本 | 日期 | 变更 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 初始部署指南 |
