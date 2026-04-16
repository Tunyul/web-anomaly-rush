#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const args = process.argv.slice(2);
const asJson = args.includes('--json');

const BIN_SUFFIX = process.platform === 'win32' ? '.cmd' : '';

const SYSTEM_TOOLS = [
  {
    key: 'identify',
    label: 'ImageMagick identify',
    versionArgs: ['-version'],
    versionLine: ({ stdout, stderr }) => (stdout || stderr).split('\n')[0].trim(),
  },
  {
    key: 'exiftool',
    label: 'ExifTool',
    versionArgs: ['-ver'],
    versionLine: ({ stdout }) => `ExifTool ${stdout.trim()}`,
  },
  {
    key: 'ffprobe',
    label: 'FFprobe',
    versionArgs: ['-version'],
    versionLine: ({ stdout, stderr }) => (stdout || stderr).split('\n')[0].trim(),
  },
  {
    key: 'tesseract',
    label: 'Tesseract OCR',
    versionArgs: ['--version'],
    versionLine: ({ stdout, stderr }) => (stdout || stderr).split('\n')[0].trim(),
  },
];

const NODE_TOOLS = [
  {
    key: 'playwright-mcp',
    label: 'Playwright MCP',
    binaryPath: path.join(__dirname, `../node_modules/.bin/playwright-mcp${BIN_SUFFIX}`),
  },
  {
    key: 'chrome-devtools-mcp',
    label: 'Chrome DevTools MCP',
    binaryPath: path.join(__dirname, `../node_modules/.bin/chrome-devtools-mcp${BIN_SUFFIX}`),
  },
];

const run = (command, commandArgs) =>
  spawnSync(command, commandArgs, {
    encoding: 'utf8',
    timeout: 15000,
  });

const trim = (value) => (value || '').trim();
const firstNonEmptyLine = (value) =>
  (value || '')
    .split('\n')
    .map((line) => line.trim())
    .find(Boolean) || '';

const inspectSystemTool = (tool) => {
  const whichResult = run('which', [tool.key]);
  const binaryPath = trim(whichResult.stdout);

  if (whichResult.status !== 0 || !binaryPath) {
    return {
      type: 'system',
      key: tool.key,
      label: tool.label,
      ok: false,
      error: 'missing from PATH',
    };
  }

  const versionResult = run(tool.key, tool.versionArgs);

  return {
    type: 'system',
    key: tool.key,
    label: tool.label,
    ok: versionResult.status === 0,
    path: binaryPath,
    version: tool.versionLine(versionResult),
    error: versionResult.status === 0 ? null : trim(versionResult.stderr) || 'version check failed',
  };
};

const inspectNodeTool = (tool) => {
  if (!fs.existsSync(tool.binaryPath)) {
    return {
      type: 'node',
      key: tool.key,
      label: tool.label,
      ok: false,
      error: 'node_modules binary missing',
    };
  }

  const helpResult = run(tool.binaryPath, ['--help']);
  const combinedOutput = trim(helpResult.stdout) || trim(helpResult.stderr);
  const preview = firstNonEmptyLine(combinedOutput);

  return {
    type: 'node',
    key: tool.key,
    label: tool.label,
    ok: helpResult.status === 0,
    path: tool.binaryPath,
    preview: preview || 'help check passed',
    error: helpResult.status === 0 ? null : trim(helpResult.stderr) || 'help check failed',
  };
};

const listTesseractLanguages = () => {
  const result = run('tesseract', ['--list-langs']);

  if (result.status !== 0) {
    return {
      ok: false,
      items: [],
      error: trim(result.stderr) || 'failed to list languages',
    };
  }

  const items = result.stdout
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('List of available languages'));

  return {
    ok: true,
    items,
    error: null,
  };
};

const systemResults = SYSTEM_TOOLS.map(inspectSystemTool);
const nodeResults = NODE_TOOLS.map(inspectNodeTool);
const tesseractLanguages = listTesseractLanguages();

const report = {
  generatedAt: new Date().toISOString(),
  systemTools: systemResults,
  nodeTools: nodeResults,
  tesseractLanguages,
  recommendedCommands: [
    'npm run doctor:media',
    'npm run audit:media -- docs/assets/game-screenshots',
    'npm run audit:media -- docs/assets/game-screenshots --ocr',
    'npm run mcp:playwright -- --help',
    'npm run mcp:chrome-devtools -- --help',
  ],
};

const allGood =
  systemResults.every((tool) => tool.ok) &&
  nodeResults.every((tool) => tool.ok) &&
  tesseractLanguages.ok;

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(allGood ? 0 : 1);
}

console.log('Media Tooling Doctor');
console.log('');
console.log('System tools:');
systemResults.forEach((tool) => {
  if (tool.ok) {
    console.log(`OK  ${tool.label}`);
    console.log(`    path: ${tool.path}`);
    console.log(`    version: ${tool.version}`);
    return;
  }

  console.log(`FAIL ${tool.label}`);
  console.log(`    error: ${tool.error}`);
});

console.log('');
console.log('Node MCP tools:');
nodeResults.forEach((tool) => {
  if (tool.ok) {
    console.log(`OK  ${tool.label}`);
    console.log(`    path: ${tool.path}`);
    console.log(`    preview: ${tool.preview}`);
    return;
  }

  console.log(`FAIL ${tool.label}`);
  console.log(`    error: ${tool.error}`);
});

console.log('');
if (tesseractLanguages.ok) {
  console.log(`Tesseract languages: ${tesseractLanguages.items.join(', ')}`);
} else {
  console.log(`Tesseract languages: FAIL (${tesseractLanguages.error})`);
}

console.log('');
console.log('Recommended commands:');
report.recommendedCommands.forEach((command) => {
  console.log(`- ${command}`);
});

process.exit(allGood ? 0 : 1);
