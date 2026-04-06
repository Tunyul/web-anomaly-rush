const fs = require('node:fs/promises');
const path = require('node:path');
const { getOpenApiSpec } = require('../src/config/openapi');

const outputDir = path.join(process.cwd(), '.tmp');
const outputPath = path.join(outputDir, 'openapi.json');

const run = async () => {
  const spec = getOpenApiSpec();
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(outputPath, JSON.stringify(spec, null, 2), 'utf8');
  process.stdout.write(`${outputPath}\n`);
};

run().catch((error) => {
  process.stderr.write(`${error?.stack || error}\n`);
  process.exitCode = 1;
});
