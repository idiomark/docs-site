# Guide de déploiement : authentification et chiffrement

**Version :** 1.0.0
**Dernière mise à jour :** 13/02/2025
**Public visé :** ingénieurs DevOps, administrateurs système

---

## Prérequis

### Logiciels requis

| Logiciel | Version | Utilité |
|----------|---------|---------|
| Node.js | 20+ LTS | Runtime |
| pnpm | 8+ | Gestionnaire de paquets |
| PostgreSQL | 16+ | Base de données principale |
| Redis | 7+ | Cache de sessions et limitation de débit |
| git | Dernière version | Gestion de versions |

### Matériel requis

**Minimum en développement :**
- 2 cœurs CPU
- 4 Go de RAM
- 20 Go de stockage

**Recommandé en production :**
- 4+ cœurs CPU
- 8+ Go de RAM
- 50+ Go de stockage SSD
- Serveur de base de données séparé (RDS)

---

## Variables d'environnement

### Variables requises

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

### Générer des secrets sécurisés

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## Installation en développement local

### 1. Cloner le dépôt

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. Installer les dépendances

```bash
pnpm install
```

### 3. Démarrer les services (Docker)

Créez un fichier `docker-compose.yml` :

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

Démarrez les services :

```bash
docker-compose up -d
```

### 4. Initialiser la base de données

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. Démarrer les serveurs de développement

```bash
# Terminal 1: API server
cd packages/api
pnpm dev

# Terminal 2: Web app
cd web
pnpm dev
```

### 6. Vérifier l'installation

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## Déploiement en production

### Options d'architecture

#### Option A : serveur unique (petite production)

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

**Avantages :** simple, économique
**Inconvénients :** point de défaillance unique, scalabilité limitée
**Adapté à :** &lt; 10 000 utilisateurs

---

#### Option B : microservices (production scalable)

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

**Avantages :** hautement disponible, scalable
**Inconvénients :** complexité, coût plus élevé
**Adapté à :** &gt; 10 000 utilisateurs

---

### Configuration de la base de données

#### PostgreSQL (géré ou auto-hébergé)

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

#### Redis (géré ou auto-hébergé)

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

### Déploiement du serveur API

#### 1. Construire le paquet API

```bash
cd packages/api
pnpm build
```

#### 2. Créer le service systemd

`/etc/systemd/system/idiomark-api.service` :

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

#### 3. Configurer PM2

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. Configurer Nginx

`/etc/nginx/sites-available/idiomark-api.conf` :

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

Activez le site :

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Déploiement de l'application web

#### 1. Construire l'application web

```bash
cd web
pnpm build
```

#### 2. Déployer sur Vercel (recommandé)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Configuration **vercel.json** :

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

#### Alternative : auto-hébergement avec Nginx

`/etc/nginx/sites-available/idiomark-web.conf` :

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

## Migrations de base de données

### Exécuter les migrations

```bash
cd packages/api
pnpm db:migrate
```

### Fichiers de migration

Emplacement : `packages/api/src/db/migrations/`

| Fichier | Description |
|------|-------------|
| 001_encrypted_profiles.sql | Ajoute les colonnes de profil chiffrées AES-256-GCM |

### Rollback

```bash
cd packages/api
pnpm db:rollback
```

---

## Configuration SSL/TLS

### Let's Encrypt (recommandé)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### SSL manuel (auto-signé ou d'entreprise)

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## Supervision et journalisation

### Journalisation applicative

```javascript
// Use structured logging (JSON)
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### Métriques (format Prometheus)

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

### Health checks

**Santé de l'API :** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**Santé de la base de données :**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## Stratégie de sauvegarde

### Sauvegardes PostgreSQL

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Persistance Redis

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## Durcissement de la sécurité

### Pare-feu (UFW)

```bash
# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable
```

### fail2ban (protection contre la force brute)

`/etc/fail2ban/jail.local/nginx-noscript.conf` :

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

### En-têtes de sécurité (Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## Reprise après sinistre

### Récupération de la base de données

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Récupération Redis

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Récupération Git

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## Dépannage

### Problèmes courants

**Problème :** l'API ne démarre pas
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**Problème :** échec de connexion à la base de données
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**Problème :** délai d'attente dépassé pour la connexion Redis
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**Problème :** la limitation de débit ne fonctionne pas
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### Mode débogage

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## Planification de la scalabilité

### Scalabilité verticale (scale up)

| Utilisateurs | CPU | RAM | Base de données |
|--------|-----|-----|----------|
| 1 000 | 2 cœurs | 4 Go | Partagée |
| 10 000 | 4 cœurs | 8 Go | Gérée, petite |
| 50 000 | 8 cœurs | 16 Go | Gérée, moyenne |

### Scalabilité horizontale (scale out)

| Utilisateurs | Instances API | Instances web | Base de données |
|--------|--------------|--------------|----------|
| 10 000 | 4 | 2 | Gérée, petite |
| 50 000 | 8 | 4 | Gérée, moyenne + réplica de lecture |
| 100 000+ | 16+ | 8+ | Gérée, grande + pooler de connexions |

---

## Liste de contrôle production

### Avant le lancement

- [ ] Variables d'environnement configurées
- [ ] Certificats SSL/TLS installés
- [ ] Base de données migrée et alimentée
- [ ] Persistance Redis activée
- [ ] fail2ban configuré
- [ ] Règles de pare-feu appliquées
- [ ] Supervision intégrée (Datadog/NewRelic)
- [ ] Tâches de sauvegarde planifiées
- [ ] Point de terminaison de health check vérifié
- [ ] Limitation de débit testée
- [ ] Flux MFA testé

### Après le lancement

- [ ] Surveiller les taux d'erreur (&lt; 0,1 %)
- [ ] Surveiller les temps de réponse (p50 &lt; 200 ms)
- [ ] Surveiller les connexions à la base de données
- [ ] Examiner les journaux de sécurité quotidiennement
- [ ] Tester la restauration des sauvegardes chaque semaine
- [ ] Mettre à jour les dépendances chaque mois
- [ ] Audit de sécurité chaque trimestre

---

## Documentation associée

- [Architecture](./architecture) - Vue d'ensemble de la conception du système
- **Référence API** - Documentation des points de terminaison
- [Sécurité](/SECURITY) - Analyse de sécurité
- [Guide du développeur](./developer) - Guide de contribution

---

## Support

Pour tout problème de déploiement :
- 📧 Créez une issue GitHub avec les journaux
- 💬 Rejoignez `#idiomark` sur Discord
- 📧 E-mail : info@idiomark.org (urgences de production uniquement)

---

## Journal des modifications

| Version | Date | Modifications |
|---------|------|---------|
| 1.0.0 | 13/02/2025 | Guide de déploiement initial |
