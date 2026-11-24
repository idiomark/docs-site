# Deployment-Leitfaden für Authentifizierung & Verschlüsselung

**Version:** 1.0.0
**Zuletzt aktualisiert:** 2025-02-13
**Zielgruppe:** DevOps-Engineers, Systemadministratoren

---

## Voraussetzungen

### Erforderliche Software

| Software | Version | Zweck |
|----------|---------|---------|
| Node.js | 20+ LTS | Runtime |
| pnpm | 8+ | Paketmanager |
| PostgreSQL | 16+ | Primäre Datenbank |
| Redis | 7+ | Sitzungscache & Rate Limiting |
| git | aktuellste | Versionskontrolle |

### Erforderliche Hardware

**Minimum für die Entwicklung:**
- 2 CPU-Kerne
- 4 GB RAM
- 20 GB Speicher

**Für Produktion empfohlen:**
- 4+ CPU-Kerne
- 8+ GB RAM
- 50+ GB SSD-Speicher
- Separater Datenbankserver (RDS)

---

## Umgebungsvariablen

### Erforderliche Variablen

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

### Sichere Secrets generieren

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## Lokale Entwicklungsumgebung

### 1. Repository klonen

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. Abhängigkeiten installieren

```bash
pnpm install
```

### 3. Dienste starten (Docker)

`docker-compose.yml` anlegen:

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

Dienste starten:

```bash
docker-compose up -d
```

### 4. Datenbank initialisieren

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. Dev-Server starten

```bash
# Terminal 1: API server
cd packages/api
pnpm dev

# Terminal 2: Web app
cd web
pnpm dev
```

### 6. Einrichtung prüfen

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## Produktions-Deployment

### Architekturoptionen

#### Option A: Einzelserver (kleine Produktion)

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

**Vorteile:** Einfach, kostengünstig
**Nachteile:** Single Point of Failure, begrenzte Skalierbarkeit
**Geeignet für:** &lt; 10.000 Benutzer

---

#### Option B: Microservices (skalierbare Produktion)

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

**Vorteile:** Hochverfügbar, skalierbar
**Nachteile:** Komplex, höhere Kosten
**Geeignet für:** &gt; 10.000 Benutzer

---

### Datenbank-Setup

#### PostgreSQL (managed oder selbst gehostet)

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

#### Redis (managed oder selbst gehostet)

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

### API-Server-Deployment

#### 1. API-Paket bauen

```bash
cd packages/api
pnpm build
```

#### 2. Systemd-Dienst anlegen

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

#### 3. PM2 konfigurieren

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. Nginx konfigurieren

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

Site aktivieren:

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Web-App-Deployment

#### 1. Web-App bauen

```bash
cd web
pnpm build
```

#### 2. Auf Vercel deployen (empfohlen)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**vercel.json**-Konfiguration:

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

#### Alternative: Selbst hosten mit Nginx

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

## Datenbankmigrationen

### Migrationen ausführen

```bash
cd packages/api
pnpm db:migrate
```

### Migrationsdateien

Zu finden unter: `packages/api/src/db/migrations/`

| Datei | Beschreibung |
|------|-------------|
| 001_encrypted_profiles.sql | AES-256-GCM-verschlüsselte Profilspalten hinzufügen |

### Rollback

```bash
cd packages/api
pnpm db:rollback
```

---

## SSL/TLS-Konfiguration

### Let's Encrypt (empfohlen)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### Manueller SSL (selbstsigniert oder Unternehmenszertifikat)

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## Monitoring & Logging

### Anwendungs-Logging

```javascript
// Use structured logging (JSON)
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### Metriken (Prometheus-Format)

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

### Health Checks

**API-Gesundheit:** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**Datenbank-Gesundheit:**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## Backup-Strategie

### PostgreSQL-Backups

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Redis-Persistenz

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## Security Hardening

### Firewall (UFW)

```bash
# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable
```

### fail2ban (Schutz vor Brute Force)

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

### Security-Header (Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## Disaster Recovery

### Datenbank-Wiederherstellung

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Redis-Wiederherstellung

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Git-Wiederherstellung

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## Fehlerbehebung

### Häufige Probleme

**Problem:** API startet nicht
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**Problem:** Datenbankverbindung fehlgeschlagen
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**Problem:** Redis-Verbindungstimeout
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**Problem:** Rate Limiting funktioniert nicht
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### Debug-Modus

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## Skalierungsplanung

### Vertikale Skalierung (Scale Up)

| Benutzer | CPU | RAM | Datenbank |
|--------|-----|-----|----------|
| 1.000 | 2 Kerne | 4 GB | Shared |
| 10.000 | 4 Kerne | 8 GB | Managed Small |
| 50.000 | 8 Kerne | 16 GB | Managed Medium |

### Horizontale Skalierung (Scale Out)

| Benutzer | API-Instanzen | Web-Instanzen | Datenbank |
|--------|--------------|--------------|----------|
| 10.000 | 4 | 2 | Managed Small |
| 50.000 | 8 | 4 | Managed Medium + Read Replica |
| 100.000+ | 16+ | 8+ | Managed Large + Connection Pooler |

---

## Produktions-Checkliste

### Vor dem Start

- [ ] Umgebungsvariablen konfiguriert
- [ ] SSL/TLS-Zertifikate installiert
- [ ] Datenbank migriert und mit Seed-Daten versehen
- [ ] Redis-Persistenz aktiviert
- [ ] fail2ban konfiguriert
- [ ] Firewall-Regeln angewendet
- [ ] Monitoring integriert (Datadog/NewRelic)
- [ ] Backup-Jobs eingeplant
- [ ] Health-Check-Endpunkt verifiziert
- [ ] Rate Limiting getestet
- [ ] MFA-Ablauf getestet

### Nach dem Start

- [ ] Fehlerraten überwachen (&lt; 0,1 %)
- [ ] Antwortzeiten überwachen (p50 &lt; 200 ms)
- [ ] Datenbankverbindungen überwachen
- [ ] Sicherheits-Logs täglich prüfen
- [ ] Backup-Wiederherstellung wöchentlich testen
- [ ] Abhängigkeiten monatlich aktualisieren
- [ ] Sicherheitsaudit quartalsweise

---

## Zugehörige Dokumentation

- [Architektur](./architecture) – Überblick über das Systemdesign
- **API-Referenz** – Endpunkt-Dokumentation
- [Sicherheit](/SECURITY) – Sicherheitsanalyse
- [Entwicklerleitfaden](./developer) – Beitragsrichtlinien

---

## Support

Bei Deployment-Problemen:
- 📧 GitHub-Issue mit Logs erstellen
- 💬 `#idiomark` auf Discord beitreten
- 📧 E-Mail: info@idiomark.org (nur für Produktionsnotfälle)

---

## Änderungsprotokoll

| Version | Datum | Änderungen |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Erste Version des Deployment-Leitfadens |
