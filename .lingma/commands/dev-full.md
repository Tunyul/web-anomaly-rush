---
name: dev-full
description: Start full development environment with backend server, frontend watcher, and database migration. Use when starting work on the project.
---

# Full Development Environment Setup

## Workflow

1. **Check environment**: Verify `.env` file exists and is configured
2. **Install dependencies**: Run `npm install` if needed
3. **Run migrations**: Ensure database schema is up to date
4. **Start dev server**: Launch nodemon with LiveReload
5. **Verify startup**: Check server is running on port 3000

## Commands

```bash
# Step 1: Install dependencies (if needed)
npm install

# Step 2: Run database migrations
npm run migrate:up

# Step 3: Start development server
npm run dev
```

## Expected Output

```
[nodemon] starting `node src/server.js`
Server running on http://localhost:3000
Database connected successfully
Migrations applied: 0 pending
LiveReload enabled on port 35729
```

## Verification

Open browser and check:

- Landing page: http://localhost:3000/
- Top-up portal: http://localhost:3000/topup
- Login page: http://localhost:3000/login
- API health: http://localhost:3000/health

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Database Migration Failed

```bash
# Check migration status
npm run migrate:status

# Reset database (WARNING: deletes all data)
rm database.sqlite
npm run migrate:up
npm run seed
```

### Missing Environment Variables

```bash
# Copy example env file
cp .env.example .env

# Edit with your values
nano .env
```

### LiveReload Not Working

```bash
# Check if LiveReload script is injected
curl http://localhost:3000/ | grep livereload

# Restart with explicit LiveReload
LIVERELOAD=true npm run dev
```

## Stop Development

Press `Ctrl+C` in terminal to stop the server.

---

**Note**: This command starts the FULL dev environment. For quick API testing only, use `node src/server.js` directly.
