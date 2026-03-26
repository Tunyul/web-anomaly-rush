---
modifiers:
  - name: web-anomaly-rush-mcp-helper
    type: instructions
    description: Configure Copilot with MCP helpers and development utilities for web-anomaly-rush
    trigger:
      when: file appears matching **/*.md
      file: docs/**/*.md
---

# VS Code Copilot Instructions: MCP Helpers for Web Anomaly Rush

This configuration enables Copilot to assist with development tasks using Model Context Protocol (MCP) helper scripts.

## Installed MCP Helper Scripts

### 1. Environment Validation

```bash
npm run mcp:env-check
```

**Purpose:** Validate all required and optional environment variables  
**Use:** Before starting dev server, or when debugging environment issues  
**Output:** Report of all env vars with security masking for secrets

### 2. Git Repository Info

```bash
npm run mcp:git-info
```

**Purpose:** Display current branch, recent commits, status, tags, and remotes  
**Use:** Quick repo status check during development  
**Output:** Last 5 commits, modified files, git status

### 3. API Endpoint Listing

```bash
npm run mcp:api-list
```

**Purpose:** Quick reference of all API endpoints  
**Use:** When documenting or reviewing API surface  
**Output:** Categorized endpoints (Auth, Topup, User, Product) with HTTP methods

### 4. Database Reset

```bash
npm run mcp:db-reset
```

**Purpose:** Reset SQLite database to fresh seed state (DEV ONLY)  
**Use:** Before running full test suite or when database is corrupted  
**Security:** Blocked in PRODUCTION environment  
**Output:** Instructions to restart server for auto-init

### 5. Log Tail (Real-time)

```bash
npm run mcp:logs [error|combined]
```

**Purpose:** Stream logs in real-time while testing  
**Use:** Monitor request/response during webhook testing or error investigation  
**Output:** Live log stream from logs/combined.log or logs/error.log

## Quick Test Suite

Run all MCP helpers to verify system health:

```bash
npm run mcp:env-check   # Should pass all validation
npm run mcp:git-info    # Should show develop branch
npm run mcp:api-list    # Should list all 4 route categories
npm run test            # Should pass 9/9 tests
```

## Integration with Copilot Tasks

When Copilot needs to:

- **Check environment:** Ask `npm run mcp:env-check`
- **Review git state:** Ask `npm run mcp:git-info`
- **List API endpoints:** Ask `npm run mcp:api-list`
- **Reset test data:** Ask `npm run mcp:db-reset && npm run dev`
- **Debug webhook:** Ask `npm run mcp:logs combined`

## Timeline Integration

- **T02-T03:** Use `mcp:env-check` to validate compliance config
- **T04-T05:** Use `mcp:api-list` while adding new auth/UID endpoints
- **T07-T08:** Use `mcp:logs` while testing Airwallex webhook
- **T14:** Use `mcp:db-reset` before each QA test run
- **T17:** Use `mcp:git-info` to verify production commit tag

## Testing Status

All MCP helpers tested ✅ March 25, 2026:

- [x] `mcp:env-check` — All required vars validated
- [x] `mcp:git-info` — Reports develop branch, 5 recent commits, 4 tags
- [x] `mcp:api-list` — Extracts and displays 15 endpoints across 4 categories
- [x] `mcp:db-reset` — Successfully deletes SQLite file
- [x] Server auto-init — Database recreated on `npm run dev`

## Future Enhancements

- [ ] T06: Add `mcp:airwallex-check` to validate Airwallex credentials
- [ ] T13: Add `mcp:health-check` for production monitoring
- [ ] T14: Add `mcp:test-smoke` for quick QA validation
- [ ] T16: Add `mcp:credential-rotate` for secure secret updates
