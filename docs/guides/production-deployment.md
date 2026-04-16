# Production Deployment Guide

Panduan lengkap untuk deploy web-anomaly-rush ke production server.

## Prerequisites

### System Requirements

- **Node.js**: v24.x (current LTS)
- **Database**: PostgreSQL 14+ (recommended) atau SQLite (single-instance only)
- **Memory**: Minimum 512MB RAM, recommended 1GB+
- **Storage**: 2GB+ free space
- **Network**: HTTPS required (reverse proxy recommended)

### Required Services

- PostgreSQL database (or SQLite for small deployments)
- Redis (optional but recommended for rate limiting in multi-instance setups)
- Reverse proxy (Nginx/Apache) for HTTPS termination
- Process manager (PM2 or systemd)

---

## Step 1: Environment Setup

### 1.1 Clone Repository

```bash
git clone https://git.rakhasa.com/android-mini-game/web-anomaly-rush.git
cd web-anomaly-rush
git checkout main  # atau branch production Anda
```

### 1.2 Install Dependencies

```bash
npm ci --only=production
```

### 1.3 Configure Environment Variables

```bash
cp .env.production.example .env
```

Edit `.env` dan isi nilai production yang sesuai. **Yang WAJIB diubah:**

```bash
# Generate secure JWT secrets
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
# Copy output ke JWT_SECRET dan JWT_REFRESH_SECRET

# Database configuration
DB_DIALECT=postgres
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Airwallex production credentials
AIRWALLEX_MODE=production
AIRWALLEX_BASE_URL=https://api.airwallex.com
AIRWALLEX_CLIENT_ID=<your-production-client-id>
AIRWALLEX_API_KEY=<your-production-api-key>
AIRWALLEX_WEBHOOK_SECRET=<your-production-webhook-secret>
AIRWALLEX_MOCK_MODE=false

# App URL
APP_BASE_URL=https://your-domain.com
CORS_ORIGINS=https://your-domain.com

# Cookie security
AUTH_REFRESH_COOKIE_SECURE=true
```

**Security Checklist:**

- [ ] JWT secrets minimal 64 karakter hex
- [ ] Airwallex menggunakan production credentials (bukan demo)
- [ ] `AIRWALLEX_MOCK_MODE=false`
- [ ] `AUTH_REFRESH_COOKIE_SECURE=true`
- [ ] Database password kuat
- [ ] Tidak ada credentials di version control

---

## Step 2: Database Setup

### 2.1 Create Database (PostgreSQL)

```sql
CREATE DATABASE anomaly_rush_prod;
CREATE USER anomaly_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE anomaly_rush_prod TO anomaly_user;
```

### 2.2 Run Migrations

```bash
npm run migrate:up
```

Verify migrations:

```bash
npm run migrate:status
```

### 2.3 Seed Initial Data (Optional)

```bash
node src/seed.js        # Basic seed data
node src/seed_admin.js  # Admin user (if needed)
```

---

## Step 3: Build UI Assets

```bash
npm run build:ui
```

This compiles Vue components and outputs to `public/ui/`.

Verify build output:

```bash
ls -la public/ui/
# Should contain: portal-ui.js, portal-ui.css
```

---

## Step 4: Security Hardening

### 4.1 File Permissions

```bash
# Application files owned by non-root user
chown -R nodejs:nodejs /path/to/web-anomaly-rush

# Restrict .env file
chmod 600 .env

# Logs directory writable
chmod 755 logs/
```

### 4.2 HTTPS Configuration

Setup reverse proxy (Nginx example):

```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Webhook endpoint - allow Airwallex IPs
    location /api/v1/topup/webhook {
        proxy_pass http://localhost:3000;
        # Add IP whitelist if needed
    }
}
```

### 4.3 Firewall Rules

```bash
# Allow only necessary ports
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP (for Let's Encrypt)
ufw allow 443/tcp   # HTTPS
ufw enable
```

---

## Step 5: Process Management

### Option A: PM2 (Recommended)

Install PM2:

```bash
npm install -g pm2
```

Start application:

```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

Monitor:

```bash
pm2 status
pm2 logs web-anomaly-rush
pm2 monit
```

### Option B: Systemd Service

Create service file `/etc/systemd/system/web-anomaly-rush.service`:

```ini
[Unit]
Description=Web Anomaly Rush Top-up Portal
After=network.target postgresql.service

[Service]
Type=simple
User=nodejs
WorkingDirectory=/path/to/web-anomaly-rush
ExecStart=/usr/bin/node src/server.js
Restart=on-failure
RestartSec=10
Environment=NODE_ENV=production
EnvironmentFile=/path/to/web-anomaly-rush/.env

# Security
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/path/to/web-anomaly-rush/logs

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
systemctl daemon-reload
systemctl enable web-anomaly-rush
systemctl start web-anomaly-rush
systemctl status web-anomaly-rush
```

---

## Step 6: Docker Deployment (Alternative)

### 6.1 Build Image

```bash
docker build -t web-anomaly-rush:latest .
```

### 6.2 Run Container

```bash
docker run -d \
  --name anomaly-rush \
  -p 3000:3000 \
  --env-file .env \
  -v $(pwd)/logs:/app/logs \
  --restart unless-stopped \
  web-anomaly-rush:latest
```

### 6.3 Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - '3000:3000'
    env_file:
      - .env
    volumes:
      - ./logs:/app/logs
    depends_on:
      - db
      - redis
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: anomaly_rush_prod
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redisdata:/data
    restart: unless-stopped

volumes:
  pgdata:
  redisdata:
```

Run:

```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## Step 7: Post-Deployment Verification

### 7.1 Health Checks

```bash
# Basic health
curl https://your-domain.com/health

# Readiness check
curl https://your-domain.com/ready

# API test (requires auth token)
curl -X POST https://your-domain.com/api/v1/topup/create-order \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small","payment_method":"card"}'
```

### 7.2 Verify Critical Features

- [ ] User registration works
- [ ] Login/logout works
- [ ] JWT tokens issued correctly
- [ ] Product catalog loads
- [ ] Order creation succeeds
- [ ] Payment redirect works
- [ ] Webhook endpoint accessible
- [ ] Settlement processes correctly
- [ ] Email notifications (if configured)
- [ ] Rate limiting active

### 7.3 Monitor Logs

```bash
# PM2
pm2 logs web-anomaly-rush --lines 100

# Systemd
journalctl -u web-anomaly-rush -f

# Docker
docker logs -f anomaly-rush

# File logs
tail -f logs/combined.log
tail -f logs/error.log
```

---

## Step 8: Monitoring & Alerting

### 8.1 Sentry Error Tracking

Verify Sentry integration:

```bash
# Trigger test error
curl https://your-domain.com/api/v1/test-error
```

Check Sentry dashboard for incoming events.

### 8.2 Uptime Monitoring

Setup external monitoring:

- UptimeRobot (free tier available)
- Pingdom
- Better Stack

Monitor endpoints:

- `https://your-domain.com/health`
- `https://your-domain.com/ready`

### 8.3 Performance Monitoring

If OpenTelemetry enabled:

```bash
# Check trace export
OTEL_ENABLED=true npm start
```

Configure OTLP exporter to send traces to:

- Jaeger
- Zipkin
- Honeycomb
- Grafana Tempo

---

## Rollback Procedure

If deployment fails:

### 1. Stop Current Version

```bash
# PM2
pm2 stop web-anomaly-rush

# Systemd
systemctl stop web-anomaly-rush

# Docker
docker stop anomaly-rush
```

### 2. Revert Code

```bash
git checkout <previous-commit-hash>
npm ci --only=production
npm run build:ui
npm run migrate:down  # If schema changed
```

### 3. Restart

```bash
# PM2
pm2 start ecosystem.config.js --env production

# Systemd
systemctl start web-anomaly-rush

# Docker
docker start anomaly-rush
```

---

## Troubleshooting

### Issue: Application won't start

```bash
# Check logs
pm2 logs web-anomaly-rush
# or
journalctl -u web-anomaly-rush -n 50

# Common causes:
# 1. Missing environment variables
npm run mcp:env-check

# 2. Database connection failed
# Check DATABASE_URL and DB credentials

# 3. Port already in use
lsof -i :3000
```

### Issue: Webhooks not received

```bash
# Verify webhook URL is accessible from internet
curl -X POST https://your-domain.com/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -d '{}'

# Check Airwallex dashboard for webhook delivery status
# Verify webhook signature secret matches

# Check firewall allows inbound traffic on port 443
```

### Issue: High memory usage

```bash
# Check memory
pm2 monit

# Restart if needed
pm2 restart web-anomaly-rush

# Consider adding swap
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
```

### Issue: Database connection errors

```bash
# Test connection
psql -h db_host -U db_user -d db_name

# Check PostgreSQL is running
systemctl status postgresql

# Verify connection string
echo $DATABASE_URL
```

---

## Maintenance Tasks

### Regular Backups

```bash
# PostgreSQL backup
pg_dump -h db_host -U db_user anomaly_rush_prod > backup_$(date +%Y%m%d).sql

# Restore
psql -h db_host -U db_user anomaly_rush_prod < backup_20260411.sql
```

### Log Rotation

Setup logrotate `/etc/logrotate.d/web-anomaly-rush`:

```
/path/to/web-anomaly-rush/logs/*.log {
    daily
    rotate 14
    compress
    delaycompress
    missingok
    notifempty
    create 0644 nodejs nodejs
}
```

### Dependency Updates

```bash
# Check for updates
npm outdated

# Update safely
npm update

# Test after update
npm run lint
npm run test
npm run build:ui
```

---

## Contact & Support

- **Technical Issues**: Check logs first, then contact dev team
- **Payment Issues**: Verify Airwallex dashboard, check webhook logs
- **Emergency**: Rollback to previous version immediately

---

Last updated: 2026-04-11
Version: 1.6.0-beta.5
