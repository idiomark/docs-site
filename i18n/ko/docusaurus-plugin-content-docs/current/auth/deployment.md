# 인증 및 암호화 배포 가이드

**버전:** 1.0.0
**마지막 업데이트:** 2025-02-13
**대상 독자:** DevOps 엔지니어, 시스템 관리자

---

## 사전 준비

### 필수 소프트웨어

| 소프트웨어 | 버전 | 용도 |
|----------|---------|---------|
| Node.js | 20+ LTS | 런타임 |
| pnpm | 8+ | 패키지 매니저 |
| PostgreSQL | 16+ | 기본 데이터베이스 |
| Redis | 7+ | 세션 캐시 및 rate limiting |
| git | 최신 | 버전 관리 |

### 필수 하드웨어

**최소 개발 환경:**
- CPU 2코어
- RAM 4 GB
- 스토리지 20 GB

**프로덕션 권장:**
- CPU 4코어 이상
- RAM 8 GB 이상
- SSD 스토리지 50 GB 이상
- 별도 데이터베이스 서버 (RDS)

---

## 환경 변수

### 필수 변수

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

### 보안 시크릿 생성

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## 로컬 개발 환경 구성

### 1. 저장소 클론

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. 의존성 설치

```bash
pnpm install
```

### 3. 서비스 시작 (Docker)

`docker-compose.yml` 생성:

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

서비스 시작:

```bash
docker-compose up -d
```

### 4. 데이터베이스 초기화

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. 개발 서버 시작

```bash
# Terminal 1: API server
cd packages/api
pnpm dev

# Terminal 2: Web app
cd web
pnpm dev
```

### 6. 설정 검증

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## 프로덕션 배포

### 아키텍처 옵션

#### 옵션 A: 단일 서버 (소규모 프로덕션)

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

**장점:** 단순함, 비용 효율적
**단점:** 단일 장애 지점, 확장성 제한
**적합 대상:** 사용자 10,000명 미만

---

#### 옵션 B: 마이크로서비스 (확장 가능한 프로덕션)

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
        └──────────────────────────────────────────────────────────────────────────┘
```

**장점:** 고가용성, 확장 가능
**단점:** 복잡함, 높은 비용
**적합 대상:** 사용자 10,000명 초과

---

### 데이터베이스 설정

#### PostgreSQL (관리형 또는 자체 호스팅)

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

#### Redis (관리형 또는 자체 호스팅)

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

### API 서버 배포

#### 1. API 패키지 빌드

```bash
cd packages/api
pnpm build
```

#### 2. Systemd 서비스 생성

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

#### 3. PM2 구성

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. Nginx 구성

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

사이트 활성화:

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### 웹 앱 배포

#### 1. 웹 앱 빌드

```bash
cd web
pnpm build
```

#### 2. Vercel 배포 (권장)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**vercel.json** 구성:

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

#### 대안: Nginx로 자체 호스팅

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

## 데이터베이스 마이그레이션

### 마이그레이션 실행

```bash
cd packages/api
pnpm db:migrate
```

### 마이그레이션 파일

위치: `packages/api/src/db/migrations/`

| 파일 | 설명 |
|------|-------------|
| 001_encrypted_profiles.sql | AES-256-GCM으로 암호화된 프로필 컬럼 추가 |

### 롤백

```bash
cd packages/api
pnpm db:rollback
```

---

## SSL/TLS 구성

### Let's Encrypt (권장)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### 수동 SSL (자체 서명 또는 기업 인증서)

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## 모니터링 및 로깅

### 애플리케이션 로깅

```javascript
// Use structured logging (JSON)
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### 메트릭 (Prometheus 형식)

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

### 헬스 체크

**API 헬스:** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**데이터베이스 헬스:**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## 백업 전략

### PostgreSQL 백업

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Redis 영속성

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## 보안 강화

### 방화벽 (UFW)

```bash
# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable
```

### fail2ban (무차별 대입 공격 방어)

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

### 보안 헤더 (Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## 재해 복구

### 데이터베이스 복구

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Redis 복구

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Git 복구

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## 문제 해결

### 일반적인 문제

**문제:** API가 시작되지 않음
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**문제:** 데이터베이스 연결 실패
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**문제:** Redis 연결 타임아웃
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**문제:** Rate limiting이 작동하지 않음
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### 디버그 모드

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## 확장성 계획

### 수직 확장 (스케일 업)

| 사용자 수 | CPU | RAM | 데이터베이스 |
|--------|-----|-----|----------|
| 1,000 | 2코어 | 4 GB | 공유 |
| 10,000 | 4코어 | 8 GB | 관리형 소형 |
| 50,000 | 8코어 | 16 GB | 관리형 중형 |

### 수평 확장 (스케일 아웃)

| 사용자 수 | API 인스턴스 | 웹 인스턴스 | 데이터베이스 |
|--------|--------------|--------------|----------|
| 10,000 | 4 | 2 | 관리형 소형 |
| 50,000 | 8 | 4 | 관리형 중형 + 읽기 복제본 |
| 100,000+ | 16+ | 8+ | 관리형 대형 + 커넥션 풀러 |

---

## 프로덕션 체크리스트

### 출시 전

- [ ] 환경 변수 구성 완료
- [ ] SSL/TLS 인증서 설치 완료
- [ ] 데이터베이스 마이그레이션 및 시드 완료
- [ ] Redis 영속성 활성화
- [ ] fail2ban 구성 완료
- [ ] 방화벽 규칙 적용
- [ ] 모니터링 통합 (Datadog/NewRelic)
- [ ] 백업 작업 예약
- [ ] 헬스 체크 엔드포인트 검증
- [ ] Rate limiting 테스트
- [ ] MFA 흐름 테스트

### 출시 후

- [ ] 에러율 모니터링 (0.1% 미만)
- [ ] 응답 시간 모니터링 (p50 200ms 미만)
- [ ] 데이터베이스 커넥션 모니터링
- [ ] 보안 로그 매일 검토
- [ ] 백업 복구 주간 테스트
- [ ] 의존성 월간 업데이트
- [ ] 보안 감사 분기별 수행

---

## 관련 문서

- [아키텍처](./architecture) - 시스템 설계 개요
- **API 레퍼런스** - 엔드포인트 문서
- [보안](/SECURITY) - 보안 분석
- [개발자 가이드](./developer) - 기여 가이드

---

## 지원

배포 관련 문제:
- 📧 로그와 함께 GitHub 이슈 생성
- 💬 Discord의 `#idiomark` 채널 참여
- 📧 이메일: info@idiomark.org (프로덕션 긴급 상황 전용)

---

## 변경 로그

| 버전 | 날짜 | 변경 내용 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 최초 배포 가이드 |
