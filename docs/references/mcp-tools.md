# MCP Tools Reference

Dokumen ini mendokumentasikan semua Model Context Protocol (MCP) tools yang tersedia dan berfungsi di project web-anomaly-rush.

## Overview

MCP tools adalah helper scripts yang menyediakan interface command-line untuk berbagai tugas development, debugging, dan operations. Semua scripts terletak di folder `scripts/` dengan prefix `mcp-`.

## Available MCP Tools

### 1. mcp-env-check.js

**Purpose**: Memvalidasi environment variables dan konfigurasi .env file.

**Command**:

```bash
npm run mcp:env-check
# atau
node scripts/mcp-env-check.js
```

**Output**:

- Status .env file existence
- Required variables validation (NODE_ENV, PORT, JWT_SECRET, JWT_REFRESH_SECRET)
- Optional variables status (Airwallex, Database, CORS, etc.)
- JWT secret length validation
- Overall pass/fail status

**Use Case**:

- Pre-deployment environment validation
- Debugging configuration issues
- Onboarding new developers

---

### 2. mcp-git-info.js

**Purpose**: Menampilkan informasi Git repository termasuk branch, commits, tags, dan remote.

**Command**:

```bash
npm run mcp:git-info
# atau
node scripts/mcp-git-info.js
```

**Output**:

- Current branch name
- Last 5 commits (hash + message)
- Git status (modified/untracked files)
- Recent tags
- Remote repository URL

**Use Case**:

- Quick repo status check
- Release preparation
- Debugging deployment issues

---

### 3. mcp-api-list.js

**Purpose**: Menampilkan daftar lengkap API endpoints yang tersedia.

**Command**:

```bash
npm run mcp:api-list
# atau
node scripts/mcp-api-list.js
```

**Output**:
Endpoints grouped by module:

- **Auth**: register, login, refresh, logout
- **Topup**: create-order, webhook, order detail, simulate-success (dev only)
- **User**: check, game-uid, wallet, transactions, link/verify UID
- **Product**: product catalog
- **Public**: launch-scope config
- **Admin**: overview, transactions, audit-logs, user management, simulate settlement

**Use Case**:

- API documentation reference
- Quick endpoint lookup during development
- Integration testing preparation

---

### 4. mcp-db-reset.js

**Purpose**: Reset database dengan menghapus SQLite file (development only).

**Command**:

```bash
npm run mcp:db-reset
# atau
node scripts/mcp-db-reset.js
```

**Output**:

- Confirmation of database deletion
- Next steps instructions

**Warning**:

- HAPUS database.sqlite secara permanen
- Hanya gunakan di development environment
- Production menggunakan PostgreSQL dengan migration system

**Use Case**:

- Fresh database setup
- Testing migration from scratch
- Clearing corrupted test data

---

### 5. mcp-logs-tail.js

**Purpose**: Tail application logs dari file logs/.

**Command**:

```bash
npm run mcp:logs
# atau
node scripts/mcp-logs-tail.js
```

**Output**:

- Real-time log streaming
- Filtered by error/warning/info levels

**Use Case**:

- Debugging runtime errors
- Monitoring application behavior
- Investigating payment webhook issues

---

### 6. mcp-eslint.js

**Purpose**: Helper untuk ESLint code quality checking dengan MCP integration.

**Command**:

```bash
npm run mcp:eslint
# atau
node scripts/mcp-eslint.js
```

**Available Actions**:

- `lint` - Check code quality and style
- `fix` - Auto-fix linting issues
- `analyze` - Deep code analysis for algorithms
- `rules` - Show active ESLint rules

**Usage Examples**:

```bash
# Lint specific file
eslint src/services/airwallexService.js

# Auto-fix controllers
eslint src/controllers/*.js --fix

# Analyze settlement algorithm
eslint src/services/topupSettlementService.js
```

**Use Case**:

- Code quality enforcement
- Pre-commit checks
- Algorithm review before deployment

---

### 7. mcp-chrome-devtools.js

**Purpose**: Helper untuk Chrome DevTools MCP integration.

**Command**:

```bash
npm run mcp:chrome-devtools
# atau
node scripts/mcp-chrome-devtools.js
```

**Available Actions**:

- `inspect` - Inspect DOM elements and styles
- `network` - Monitor network requests (payment APIs)
- `console` - View console logs and errors
- `performance` - Profile page load and script performance
- `security` - Check security headers and certificates

**Prerequisites**:

- Chrome DevTools MCP must be installed globally
- Dev server running (`npm run dev`)

**Use Case**:

- Debugging UI rendering issues
- Monitoring Airwallex API calls
- Performance profiling
- Security header verification

---

### 8. mcp-game-backend.js

**Purpose**: Simulator untuk game backend service (UID verification & item grants).

**Command**:

```bash
npm run mcp:game-backend -- [action] [options]
# atau
node scripts/mcp-game-backend.js [action] [options]
```

**Available Actions**:

- `ping` - Ping the game backend server
- `verify_uid` - Simulate verifying a game UID
- `grant` - Simulate item grant to UID

**Options**:

- `--latency <ms>` - Simulate processing delay (e.g., 2000)
- `--fail-rate <0.0-1.0>` - Simulate random failure rate (e.g., 0.3)
- `--uid <uid>` - Target Game UID for verify or grant

**Usage Examples**:

```bash
# Test UID verification
npm run mcp:game-backend -- verify_uid --uid PLAYER123

# Test grant with 2s latency
npm run mcp:game-backend -- grant --uid PLAYER123 --latency 2000

# Test with 30% failure rate
npm run mcp:game-backend -- grant --uid PLAYER123 --fail-rate 0.3
```

**Use Case**:

- Testing settlement flow without real game server
- Simulating network delays and failures
- Development and integration testing

---

## External MCP Dependencies

Project ini juga menggunakan external MCP packages yang harus diinstall:

### Installed via npm (devDependencies):

- `@eslint/mcp` - ESLint MCP server
- `@playwright/mcp` - Playwright browser automation MCP
- `chrome-devtools-mcp` - Chrome DevTools integration

### Installation Check:

```bash
npm list @eslint/mcp @playwright/mcp chrome-devtools-mcp
```

---

## NPM Script Aliases

Semua MCP tools memiliki npm script aliases di `package.json`:

```json
{
  "scripts": {
    "mcp:env-check": "node scripts/mcp-env-check.js",
    "mcp:git-info": "node scripts/mcp-git-info.js",
    "mcp:api-list": "node scripts/mcp-api-list.js",
    "mcp:db-reset": "node scripts/mcp-db-reset.js",
    "mcp:logs": "node scripts/mcp-logs-tail.js",
    "mcp:eslint": "node scripts/mcp-eslint.js",
    "mcp:chrome-devtools": "node scripts/mcp-chrome-devtools.js",
    "mcp:game-backend": "node scripts/mcp-game-backend.js"
  }
}
```

---

## Best Practices

1. **Pre-deployment Checklist**:

   ```bash
   npm run mcp:env-check    # Validate environment
   npm run mcp:git-info     # Check branch/commits
   npm run lint             # Code quality
   npm run test             # Run tests
   ```

2. **Debugging Payment Issues**:

   ```bash
   npm run mcp:logs         # Check settlement logs
   npm run mcp:api-list     # Verify webhook endpoint
   npm run mcp:game-backend -- ping  # Test game backend
   ```

3. **Development Workflow**:
   ```bash
   npm run dev              # Start dev server
   npm run mcp:chrome-devtools  # Open debugging tools
   npm run mcp:eslint -- lint src/  # Check code quality
   ```

---

## Troubleshooting

### Script not found

```bash
npm install  # Reinstall dependencies
```

### Permission denied

```bash
chmod +x scripts/mcp-*.js
```

### MCP package missing

```bash
npm install @eslint/mcp @playwright/mcp chrome-devtools-mcp --save-dev
```

---

Last updated: 2026-04-11
