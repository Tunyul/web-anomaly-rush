#!/usr/bin/env node

require('../src/instrument');

const { sequelize } = require('../src/config/database');
const {
  adoptExistingSchemaAsBaseline,
  getMigrationStatus,
  runMigrations,
  revertMigrations,
} = require('../src/db/migrator');

const action = String(process.argv[2] || 'status')
  .trim()
  .toLowerCase();

const getOptionValue = (name) => {
  const optionIndex = process.argv.indexOf(name);
  return optionIndex >= 0 ? process.argv[optionIndex + 1] : undefined;
};

const parseNumberOption = (name) => {
  const value = getOptionValue(name);
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const formatMigrationNames = (migrations) =>
  migrations.length ? migrations.map((migration) => `- ${migration.name}`).join('\n') : '(none)';

const buildMigrationOptions = () => {
  const options = {};
  const to = getOptionValue('--to');
  const step = parseNumberOption('--step');

  if (to) {
    options.to = to === '0' ? 0 : to;
  }

  if (step) {
    options.step = step;
  }

  return options;
};

const printStatus = async () => {
  const { executed, pending } = await getMigrationStatus();

  console.log('Executed migrations:');
  console.log(formatMigrationNames(executed));
  console.log('\nPending migrations:');
  console.log(formatMigrationNames(pending));
};

async function main() {
  try {
    await sequelize.authenticate();

    switch (action) {
      case 'up': {
        const executed = await runMigrations({
          ...buildMigrationOptions(),
          allowLegacyBaselineAdoption: true,
        });
        console.log(
          executed.length
            ? `Applied migrations:\n${formatMigrationNames(executed)}`
            : 'No pending migrations.',
        );
        break;
      }
      case 'down': {
        const reverted = await revertMigrations(buildMigrationOptions());
        const revertedList = Array.isArray(reverted) ? reverted : reverted ? [reverted] : [];
        console.log(
          revertedList.length
            ? `Reverted migrations:\n${formatMigrationNames(revertedList)}`
            : 'No migrations were reverted.',
        );
        break;
      }
      case 'status':
        await printStatus();
        break;
      case 'adopt-baseline': {
        const adopted = await adoptExistingSchemaAsBaseline();
        console.log(
          adopted
            ? 'Existing schema recorded as migration baseline.'
            : 'No baseline adoption was needed.',
        );
        break;
      }
      default:
        console.error(
          'Usage: node scripts/db-migrate.js <up|down|status|adopt-baseline> [--to <name|0>] [--step <n>]',
        );
        process.exitCode = 1;
        break;
    }
  } finally {
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
