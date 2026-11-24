# Guia de Implantação de Autenticação e Criptografia

**Versão:** 1.0.0
**Última atualização:** 2025-02-13
**Público-alvo:** Engenheiros de DevOps, administradores de sistemas

---

## Pré-requisitos

### Software necessário

| Software | Versão | Finalidade |
|----------|---------|---------|
| Node.js | 20+ LTS | Runtime |
| pnpm | 8+ | Gerenciador de pacotes |
| PostgreSQL | 16+ | Banco de dados principal |
| Redis | 7+ | Cache de sessões e rate limiting |
| git | Mais recente | Controle de versão |

### Hardware necessário

**Mínimo para desenvolvimento:**
- 2 núcleos de CPU
- 4 GB de RAM
- 20 GB de armazenamento

**Recomendado para produção:**
- 4+ núcleos de CPU
- 8+ GB de RAM
- 50+ GB de armazenamento SSD
- Servidor de banco de dados separado (RDS)

---

## Variáveis de ambiente

### Variáveis necessárias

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

### Gere segredos seguros

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## Configuração de desenvolvimento local

### 1. Clone o repositório

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. Instale as dependências

```bash
pnpm install
```

### 3. Inicie os serviços (Docker)

Crie o `docker-compose.yml`:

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

Inicie os serviços:

```bash
docker-compose up -d
```

### 4. Inicialize o banco de dados

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. Inicie os servidores de desenvolvimento

```bash
# Terminal 1: servidor da API
cd packages/api
pnpm dev

# Terminal 2: aplicação web
cd web
pnpm dev
```

### 6. Verifique a configuração

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## Implantação em produção

### Opções de arquitetura

#### Opção A: Servidor único (produção pequena)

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

**Prós:** simples, econômico
**Contras:** ponto único de falha, escalabilidade limitada
**Adequado para:** menos de 10.000 usuários

---

#### Opção B: Microsserviços (produção escalável)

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

**Prós:** alta disponibilidade, escalável
**Contras:** complexo, custo maior
**Adequado para:** mais de 10.000 usuários

---

### Configuração do banco de dados

#### PostgreSQL (gerenciado ou auto-hospedado)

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

#### Redis (gerenciado ou auto-hospedado)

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

### Implantação do servidor da API

#### 1. Compile o pacote da API

```bash
cd packages/api
pnpm build
```

#### 2. Crie o serviço systemd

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

#### 3. Configure o PM2

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. Configure o Nginx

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

Ative o site:

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Implantação da aplicação web

#### 1. Compile a aplicação web

```bash
cd web
pnpm build
```

#### 2. Faça o deploy na Vercel (recomendado)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Configuração do **vercel.json**:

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

#### Alternativa: auto-hospedar com Nginx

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

## Migrações do banco de dados

### Executar migrações

```bash
cd packages/api
pnpm db:migrate
```

### Arquivos de migração

Localizados em: `packages/api/src/db/migrations/`

| Arquivo | Descrição |
|------|-------------|
| 001_encrypted_profiles.sql | Adiciona colunas de perfil criptografadas com AES-256-GCM |

### Rollback

```bash
cd packages/api
pnpm db:rollback
```

---

## Configuração de SSL/TLS

### Let's Encrypt (recomendado)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### SSL manual (autoassinado ou corporativo)

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## Monitoramento e logs

### Logs da aplicação

```javascript
// Use structured logging (JSON)
fastify.log.info({
  event: 'user_signup',
  userId: user.id,
  ip: request.ip,
  userAgent: request.headers['user-agent'],
})
```

### Métricas (formato Prometheus)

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

**Saúde da API:** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**Saúde do banco de dados:**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## Estratégia de backup

### Backups do PostgreSQL

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Persistência do Redis

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## Endurecimento de segurança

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

### fail2ban (proteção contra força bruta)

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

### Cabeçalhos de segurança (Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## Recuperação de desastres

### Recuperação do banco de dados

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Recuperação do Redis

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Recuperação via Git

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## Solução de problemas

### Problemas comuns

**Problema:** a API não inicia
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**Problema:** falha na conexão com o banco de dados
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**Problema:** timeout de conexão com o Redis
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**Problema:** rate limiting não funciona
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### Modo de depuração

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## Planejamento de escalabilidade

### Escalonamento vertical (scale up)

| Usuários | CPU | RAM | Banco de dados |
|--------|-----|-----|----------|
| 1.000 | 2 núcleos | 4 GB | Compartilhado |
| 10.000 | 4 núcleos | 8 GB | Gerenciado pequeno |
| 50.000 | 8 núcleos | 16 GB | Gerenciado médio |

### Escalonamento horizontal (scale out)

| Usuários | Instâncias da API | Instâncias web | Banco de dados |
|--------|--------------|--------------|----------|
| 10.000 | 4 | 2 | Gerenciado pequeno |
| 50.000 | 8 | 4 | Gerenciado médio + réplica de leitura |
| 100.000+ | 16+ | 8+ | Gerenciado grande + connection pooler |

---

## Checklist de produção

### Antes do lançamento

- [ ] Variáveis de ambiente configuradas
- [ ] Certificados SSL/TLS instalados
- [ ] Banco de dados migrado e com seed executado
- [ ] Persistência do Redis ativada
- [ ] fail2ban configurado
- [ ] Regras de firewall aplicadas
- [ ] Monitoramento integrado (Datadog/NewRelic)
- [ ] Tarefas de backup agendadas
- [ ] Endpoint de health check verificado
- [ ] Rate limiting testado
- [ ] Fluxo de MFA testado

### Depois do lançamento

- [ ] Monitorar taxas de erro (menor que 0,1%)
- [ ] Monitorar tempos de resposta (p50 menor que 200ms)
- [ ] Monitorar conexões do banco de dados
- [ ] Revisar logs de segurança diariamente
- [ ] Testar restauração de backup semanalmente
- [ ] Atualizar dependências mensalmente
- [ ] Auditoria de segurança trimestral

---

## Documentação relacionada

- [Arquitetura](./architecture) - Visão geral do design do sistema
- **Referência da API** - Documentação dos endpoints
- [Segurança](/SECURITY) - Análise de segurança
- [Guia do desenvolvedor](./developer) - Guia de contribuição

---

## Suporte

Para problemas de implantação:
- 📧 Crie uma issue no GitHub com os logs
- 💬 Participe do `#idiomark` no Discord
- 📧 E-mail: info@idiomark.org (apenas emergências de produção)

---

## Changelog

| Versão | Data | Alterações |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guia de implantação inicial |
