#!/usr/bin/env node

/**
 * MCP Helper: Git Info
 * Shows recent commits, branches, and status
 */

const { execSync } = require('child_process');

console.log('\n📊 Git Repository Info\n');

try {
  // Current branch
  const branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
  console.log(`📍 Current Branch: ${branch}`);

  // Recent commits
  console.log('\n📅 Recent Commits (last 5):');
  const commits = execSync('git log --oneline -5', { encoding: 'utf-8' });
  console.log(commits);

  // Status
  console.log('\n🔄 Git Status:');
  const status = execSync('git status --short', { encoding: 'utf-8' });
  if (status.trim()) {
    console.log(status);
  } else {
    console.log('✅ Working directory clean');
  }

  // Tags
  console.log('\n🏷️  Recent Tags:');
  const tags = execSync('git tag --sort=-version:refname --list | head -5', {
    encoding: 'utf-8',
  }).trim();
  if (tags) {
    console.log(tags);
  } else {
    console.log('ℹ️  No tags yet');
  }

  // Remote
  console.log('\n🌐 Remote:');
  const remote = execSync('git remote -v', { encoding: 'utf-8' });
  console.log(remote);
} catch (error) {
  console.error('❌ Git command failed:', error.message);
  process.exit(1);
}
