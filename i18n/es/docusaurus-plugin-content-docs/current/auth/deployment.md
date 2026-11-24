# Guía de despliegue de autenticación y cifrado

**Versión:** 1.0.0
**Última actualización:** 2025-02-13
**Audiencia objetivo:** Ingenieros DevOps, Administradores de sistemas

---

## Requisitos previos

### Software requerido

| Software | Versión | Propósito |
|----------|---------|---------|
| Node.js | 20+ LTS | Runtime |
| pnpm | 8+ | Gestor de paquetes |
| PostgreSQL | 16+ | Base de datos principal |
| Redis | 7+ | Caché de sesiones y limitación de tasa |
| git | Última | Control de versiones |

### Hardware requerido

**Mínimo para desarrollo:**
- 2 núcleos de CPU
- 4 GB de RAM
- 20 GB de almacenamiento

**Recomendado para producción:**
- 4+ núcleos de CPU
- 8+ GB de RAM
- 50+ GB de almacenamiento SSD
- Servidor de base de datos separado (RDS)

---

## Variables de entorno

### Variables requeridas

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

### Generar secretos seguros

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database Password (24+ bytes)
openssl rand -base64 24

# Redis Password (24+ bytes)
openssl rand -base64 24
```

---

## Configuración de desarrollo local

### 1. Clonar el repositorio

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Iniciar los servicios (Docker)

Crea `docker-compose.yml`:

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

Inicia los servicios:

```bash
docker-compose up -d
```

### 4. Inicializar la base de datos

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 5. Iniciar los servidores de desarrollo

```bash
# Terminal 1: API server
cd packages/api
pnpm dev

# Terminal 2: Web app
cd web
pnpm dev
```

### 6. Verificar la configuración

```bash
# Check API health
curl http://localhost:3000/api/health

# Check web app
open http://localhost:3001
```

---

## Despliegue en producción

### Opciones de arquitectura

#### Opción A: Servidor único (producción pequeña)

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

**Ventajas:** simple, rentable
**Desventajas:** punto único de fallo, escalabilidad limitada
**Adecuado para:** menos de 10,000 usuarios

---

#### Opción B: Microservicios (producción escalable)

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

**Ventajas:** alta disponibilidad, escalable
**Desventajas:** complejo, mayor coste
**Adecuado para:** más de 10,000 usuarios

---

### Configuración de la base de datos

#### PostgreSQL (gestionado o autoalojado)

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

#### Redis (gestionado o autoalojado)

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

### Despliegue del servidor de la API

#### 1. Compilar el paquete de la API

```bash
cd packages/api
pnpm build
```

#### 2. Crear el servicio de systemd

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

#### 3. Configurar PM2

```bash
# Start 4 API instances
pm2 start server.js -i 4 --name idiomark-api

# Save PM2 config
pm2 save
pm2 startup
```

#### 4. Configurar Nginx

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

Habilita el sitio:

```bash
sudo ln -s /etc/nginx/sites-available/idiomark-api.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Despliegue de la aplicación web

#### 1. Compilar la aplicación web

```bash
cd web
pnpm build
```

#### 2. Desplegar en Vercel (recomendado)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Configuración de **vercel.json**:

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

#### Alternativa: autoalojamiento con Nginx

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

## Migraciones de la base de datos

### Ejecutar migraciones

```bash
cd packages/api
pnpm db:migrate
```

### Archivos de migración

Ubicados en: `packages/api/src/db/migrations/`

| Archivo | Descripción |
|------|-------------|
| 001_encrypted_profiles.sql | Añade columnas de perfil cifradas con AES-256-GCM |

### Reversión

```bash
cd packages/api
pnpm db:rollback
```

---

## Configuración de SSL/TLS

### Let's Encrypt (recomendado)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d idiomark.org -d api.idiomark.org

# Auto-renewal (configured automatically)
sudo certbot renew --dry-run
```

### SSL manual (autofirmado o corporativo)

```bash
# Generate self-signed certificate (development only)
openssl req -x509 -nodes -days 365 -newkey rsa:4086 \
  -keyout /etc/ssl/private/idiomark.key \
  -out /etc/ssl/certs/idiomark.crt
```

---

## Monitoreo y registro

### Registro de la aplicación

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

### Comprobaciones de salud

**Salud de la API:** `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2025-02-13T10:00:00.000Z",
  "database": "connected",
  "redis": "connected",
  "version": "1.0.0"
}
```

**Salud de la base de datos:**

```bash
curl -f http://localhost:3000/api/health || exit 1
```

---

## Estrategia de copias de seguridad

### Copias de seguridad de PostgreSQL

```bash
# Daily backup (cronjob)
0 2 * * * * pg_dump -Fc -U idiomark_user idiomark_protocol | gzip > /backups/idiomark_$(date +\%Y\%m\%d).sql.gz

# Keep 30 days
find /backups -name "idiomark_*.sql.gz" -mtime +30 -delete
```

### Persistencia de Redis

```bash
# RDB snapshot every hour
redis-cli BGSAVE /backups/idiomark_redis_snapshot.rdb 3600 1
```

---

## Endurecimiento de seguridad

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

### fail2ban (protección contra fuerza bruta)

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

### Cabeceras de seguridad (Nginx)

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'" always;
```

---

## Recuperación ante desastres

### Recuperación de la base de datos

```bash
# Restore from backup
gunzip < /backups/idiomark_2025_02_13.sql.gz | psql -U idiomark_user idiomark_protocol
```

### Recuperación de Redis

```bash
# Restore from RDB snapshot
redis-cli --rdb /backups/idiomark_redis_snapshot.rdb
```

### Recuperación con Git

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release 1.0.0"
git push origin v1.0.0

# Rollback if needed
git checkout v0.9.9
```

---

## Solución de problemas

### Problemas habituales

**Problema:** la API no arranca
```
Solution: Check environment variables are set
env | grep POSTGRES
```

**Problema:** falló la conexión a la base de datos
```
Solution: Verify PostgreSQL is running
sudo systemctl status postgresql
```

**Problema:** timeout de conexión a Redis
```
Solution: Check Redis is accessible
redis-cli -h localhost -p your_redis_password ping
```

**Problema:** la limitación de tasa no funciona
```
Solution: Verify Redis INCR is working
redis-cli INCR test:counter
```

### Modo depuración

```bash
# Enable debug logging
DEBUG=* pnpm dev
```

---

## Planificación de la escalabilidad

### Escalado vertical (scale up)

| Usuarios | CPU | RAM | Base de datos |
|--------|-----|-----|----------|
| 1,000 | 2 núcleos | 4 GB | Compartida |
| 10,000 | 4 núcleos | 8 GB | Gestionada pequeña |
| 50,000 | 8 núcleos | 16 GB | Gestionada mediana |

### Escalado horizontal (scale out)

| Usuarios | Instancias de API | Instancias web | Base de datos |
|--------|--------------|--------------|----------|
| 10,000 | 4 | 2 | Gestionada pequeña |
| 50,000 | 8 | 4 | Gestionada mediana + réplica de lectura |
| 100,000+ | 16+ | 8+ | Gestionada grande + pooler de conexiones |

---

## Lista de verificación de producción

### Antes del lanzamiento

- [ ] Variables de entorno configuradas
- [ ] Certificados SSL/TLS instalados
- [ ] Base de datos migrada y con datos semilla
- [ ] Persistencia de Redis activada
- [ ] fail2ban configurado
- [ ] Reglas de firewall aplicadas
- [ ] Monitoreo integrado (Datadog/NewRelic)
- [ ] Tareas de copia de seguridad programadas
- [ ] Endpoint de health check verificado
- [ ] Limitación de tasa probada
- [ ] Flujo de MFA probado

### Después del lanzamiento

- [ ] Monitorear la tasa de errores (menos del 0.1%)
- [ ] Monitorear los tiempos de respuesta (p50 < 200ms)
- [ ] Monitorear las conexiones de la base de datos
- [ ] Revisar los registros de seguridad a diario
- [ ] Probar la restauración de copias de seguridad semanalmente
- [ ] Actualizar dependencias mensualmente
- [ ] Auditoría de seguridad trimestral

---

## Documentación relacionada

- [Arquitectura](./architecture) - Visión general del diseño del sistema
- **Referencia de la API** - Documentación de endpoints
- [Seguridad](/SECURITY) - Análisis de seguridad
- [Guía para desarrolladores](./developer) - Guía de contribución

---

## Soporte

Para problemas de despliegue:
- 📧 Crea un issue en GitHub con los registros
- 💬 Únete a `#idiomark` en Discord
- 📧 Email: info@idiomark.org (solo emergencias de producción)

---

## Registro de cambios

| Versión | Fecha | Cambios |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guía de despliegue inicial |
