---
name: migrate-fresh
description: Reset database completely and reapply all migrations from scratch. Use when schema changes break existing database or for clean testing environment. WARNING: Deletes all data!
---

# Fresh Database Migration

## ⚠️ WARNING

**THIS COMMAND DELETES ALL DATA IN THE DATABASE!**

Only use in:

- Development environment
- Testing environment
- When explicitly requested by user

NEVER use in production without explicit approval and backup.

## Workflow

1. **Backup current database** (if needed)
2. **Stop dev server** (to release database lock)
3. **Delete database file**
4. **Run fresh migrations**
5. **Seed initial data**
6. **Verify schema**
7. **Restart dev server**

## Commands

```bash
# Step 1: Backup (optional but recommended)
cp database.sqlite database.sqlite.backup.$(date +%Y%m%d_%H%M%S)

# Step 2: Stop dev server if running
# Press Ctrl+C in terminal where npm run dev is running

# Step 3: Delete database
rm -f database.sqlite

# Step 4: Run migrations from scratch
npm run migrate:up

# Step 5: Seed initial data
npm run seed
npm run seed_admin

# Step 6: Verify migration status
npm run migrate:status

# Step 7: Restart dev server
npm run dev
```

## Expected Output

### Migration

```
Executing (default): CREATE TABLE IF NOT EXISTS `users` (...)
Executing (default): CREATE TABLE IF NOT EXISTS `wallets` (...)
Executing (default): CREATE TABLE IF NOT EXISTS `topup_transactions` (...)
Executing (default): CREATE TABLE IF NOT EXISTS `grant_ledger` (...)
Executing (default): CREATE TABLE IF NOT EXISTS `audit_logs` (...)

Migrations completed successfully
```

### Seeding

```
Admin user created: admin@anomalyrush.com
Test user created: testuser@example.com
Sample products loaded: 7 items
```

### Status Check

```
Migration Status:
✓ 001-create-users.js - executed
✓ 002-create-wallets.js - executed
✓ 003-create-transactions.js - executed
✓ 004-create-grant-ledger.js - executed
✓ 005-create-audit-logs.js - executed

All migrations up to date
```

## Verify Database Schema

```bash
# Check tables exist
sqlite3 database.sqlite ".tables"

# Expected output:
# users              wallets            topup_transactions
# grant_ledger       audit_logs         sequelize_meta

# Check table structure
sqlite3 database.sqlite ".schema users"
sqlite3 database.sqlite ".schema wallets"

# Check seeded data
sqlite3 database.sqlite "SELECT COUNT(*) FROM users;"
sqlite3 database.sqlite "SELECT * FROM users;"
```

## Common Issues

### Database Locked

```bash
# Error: SQLITE_BUSY: database is locked

# Solution: Find and kill process using database
lsof database.sqlite
kill -9 <PID>

# Or wait for dev server to fully stop
sleep 2
rm -f database.sqlite
```

### Migration Failed

```bash
# Error: Migration failed at step X

# Solution: Check migration logs
cat logs/error.log | grep -i migration

# Fix the migration file, then retry
npm run migrate:up
```

### Foreign Key Constraint Failed

```bash
# Error: FOREIGN KEY constraint failed

# Solution: Ensure migrations run in correct order
# Check migration file naming (001-, 002-, etc.)
ls -la src/db/migrations/

# Re-run migrations
rm -f database.sqlite
npm run migrate:up
```

### Seed Data Duplicate

```bash
# Error: UNIQUE constraint failed

# Solution: Seeds already ran, skip this step
# Or delete and reseed
rm -f database.sqlite
npm run migrate:up
npm run seed
```

## Alternative: Keep Data, Reset Schema

If you want to reset schema but keep some data:

```bash
# Export important data first
sqlite3 database.sqlite ".dump users" > users_backup.sql

# Reset database
rm -f database.sqlite
npm run migrate:up

# Import data back
sqlite3 database.sqlite < users_backup.sql
```

## Production Warning

For production database resets:

1. **ALWAYS create full backup first**:

   ```bash
   pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql
   ```

2. **Notify team** before resetting

3. **Schedule maintenance window**

4. **Have rollback plan**:

   ```bash
   # If something goes wrong, restore backup
   psql $DATABASE_URL < backup_YYYYMMDD_HHMMSS.sql
   ```

5. **Verify after reset**:
   ```bash
   # Check critical data exists
   curl http://your-domain.com/health
   curl http://your-domain.com/api/v1/products
   ```

## Files Reference

- Migration runner: `scripts/db-migrate.js`
- Migration files: `src/db/migrations/`
- Seed script: `src/seed.js`, `src/seed_admin.js`
- Database config: `src/config/database.js`
- Models: `src/models/*.js`

## Quick One-Liner (Dev Only)

```bash
rm -f database.sqlite && npm run migrate:up && npm run seed && npm run seed_admin && echo "Database reset complete!"
```

---

**Remember**: This is a DESTRUCTIVE operation. Always confirm with user before proceeding unless in development environment with explicit instruction.
