#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.bmp',
  '.tif',
  '.tiff',
  '.avif',
]);

const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.webm', '.mkv', '.avi', '.m4v']);
const OCR_SAFE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.bmp', '.tif', '.tiff']);

const rawArgs = process.argv.slice(2);

const options = {
  target: 'docs/assets/game-screenshots',
  json: false,
  ocr: false,
  ocrLimit: 5,
};

for (let index = 0; index < rawArgs.length; index += 1) {
  const value = rawArgs[index];

  if (value === '--json') {
    options.json = true;
    continue;
  }

  if (value === '--ocr') {
    options.ocr = true;
    continue;
  }

  if (value === '--ocr-limit') {
    const nextValue = rawArgs[index + 1];
    const parsed = Number.parseInt(nextValue || '', 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
      console.error('Invalid value for --ocr-limit');
      process.exit(1);
    }
    options.ocrLimit = parsed;
    index += 1;
    continue;
  }

  if (value === '--help' || value === '-h') {
    console.log('Usage: npm run audit:media -- [path] [--ocr] [--ocr-limit N] [--json]');
    process.exit(0);
  }

  if (!value.startsWith('--')) {
    options.target = value;
    continue;
  }

  console.error(`Unknown flag: ${value}`);
  process.exit(1);
}

const cwd = process.cwd();
const targetPath = path.resolve(cwd, options.target);

if (!fs.existsSync(targetPath)) {
  console.error(`Target path not found: ${targetPath}`);
  process.exit(1);
}

const run = (command, commandArgs) =>
  spawnSync(command, commandArgs, {
    encoding: 'utf8',
    timeout: 30000,
  });

const walkFiles = (currentPath) => {
  const stat = fs.statSync(currentPath);
  if (stat.isFile()) {
    return [currentPath];
  }

  const items = fs.readdirSync(currentPath, { withFileTypes: true });
  return items
    .sort((left, right) => left.name.localeCompare(right.name))
    .flatMap((entry) => walkFiles(path.join(currentPath, entry.name)));
};

const classifyFile = (filePath) => {
  const extension = path.extname(filePath).toLowerCase();

  if (IMAGE_EXTENSIONS.has(extension)) {
    return 'image';
  }

  if (VIDEO_EXTENSIONS.has(extension)) {
    return 'video';
  }

  return 'other';
};

const parseNumber = (value) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const inspectImage = (filePath) => {
  const identifyResult = run('identify', [
    '-ping',
    '-format',
    '%m\t%w\t%h\t%[colorspace]\t%[type]',
    filePath,
  ]);

  if (identifyResult.status !== 0) {
    return {
      ok: false,
      error: (identifyResult.stderr || identifyResult.stdout).trim() || 'identify failed',
    };
  }

  const [format, width, height, colorSpace, imageType] = identifyResult.stdout.trim().split('\t');
  const exifResult = run('exiftool', [
    '-json',
    '-FileType',
    '-MIMEType',
    '-Software',
    '-CreateDate',
    '-ModifyDate',
    filePath,
  ]);

  let metadata = {};
  if (exifResult.status === 0) {
    try {
      metadata = JSON.parse(exifResult.stdout)[0] || {};
    } catch {
      metadata = {};
    }
  }

  return {
    ok: true,
    format,
    width: parseNumber(width),
    height: parseNumber(height),
    colorSpace,
    imageType,
    mimeType: metadata.MIMEType || null,
    software: metadata.Software || null,
    createdAt: metadata.CreateDate || null,
    modifiedAt: metadata.ModifyDate || null,
  };
};

const inspectVideo = (filePath) => {
  const probeResult = run('ffprobe', [
    '-v',
    'error',
    '-print_format',
    'json',
    '-show_entries',
    'format=format_name,duration,size:stream=codec_type,width,height,codec_name',
    filePath,
  ]);

  if (probeResult.status !== 0) {
    return {
      ok: false,
      error: (probeResult.stderr || probeResult.stdout).trim() || 'ffprobe failed',
    };
  }

  try {
    const parsed = JSON.parse(probeResult.stdout);
    const videoStream =
      (parsed.streams || []).find((stream) => stream.codec_type === 'video') || null;

    return {
      ok: true,
      format: parsed.format?.format_name || null,
      durationSeconds: parseNumber(parsed.format?.duration),
      width: videoStream?.width || null,
      height: videoStream?.height || null,
      codec: videoStream?.codec_name || null,
    };
  } catch {
    return {
      ok: false,
      error: 'invalid ffprobe JSON output',
    };
  }
};

const extractOcrPreview = (filePath) => {
  const ocrResult = run('tesseract', [filePath, 'stdout', '-l', 'eng+ind', 'quiet']);

  if (ocrResult.status !== 0) {
    return {
      ok: false,
      text: null,
      error: (ocrResult.stderr || ocrResult.stdout).trim() || 'tesseract failed',
    };
  }

  const normalized = ocrResult.stdout.replace(/\s+/g, ' ').trim();

  return {
    ok: true,
    text: normalized || null,
    error: null,
  };
};

const humanBytes = (bytes) => {
  if (!Number.isFinite(bytes) || bytes < 1024) {
    return `${bytes || 0} B`;
  }

  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(value >= 100 ? 0 : 1)} ${units[unitIndex]}`;
};

const truncate = (value, maxLength = 96) => {
  if (!value || value.length <= maxLength) {
    return value || null;
  }

  return `${value.slice(0, maxLength - 3)}...`;
};

const files = walkFiles(targetPath);
const report = {
  generatedAt: new Date().toISOString(),
  targetPath,
  targetInput: options.target,
  options,
  totals: {
    filesScanned: files.length,
    images: 0,
    videos: 0,
    others: 0,
    totalBytes: 0,
  },
  summary: {
    imageDimensions: {},
    videoDimensions: {},
  },
  files: [],
};

let ocrCount = 0;

files.forEach((filePath) => {
  const relativePath = path.relative(cwd, filePath);
  const stat = fs.statSync(filePath);
  const kind = classifyFile(filePath);

  report.totals.totalBytes += stat.size;

  if (kind === 'image') {
    report.totals.images += 1;
  } else if (kind === 'video') {
    report.totals.videos += 1;
  } else {
    report.totals.others += 1;
  }

  const entry = {
    path: relativePath,
    kind,
    extension: path.extname(filePath).toLowerCase(),
    sizeBytes: stat.size,
    sizeHuman: humanBytes(stat.size),
  };

  if (kind === 'image') {
    const image = inspectImage(filePath);
    entry.media = image;

    if (image.ok && image.width && image.height) {
      const key = `${image.width}x${image.height}`;
      report.summary.imageDimensions[key] = (report.summary.imageDimensions[key] || 0) + 1;
    }

    if (options.ocr && OCR_SAFE_EXTENSIONS.has(entry.extension) && ocrCount < options.ocrLimit) {
      const ocr = extractOcrPreview(filePath);
      entry.ocr = {
        ok: ocr.ok,
        preview: truncate(ocr.text),
        error: ocr.error,
      };
      ocrCount += 1;
    }
  }

  if (kind === 'video') {
    const video = inspectVideo(filePath);
    entry.media = video;

    if (video.ok && video.width && video.height) {
      const key = `${video.width}x${video.height}`;
      report.summary.videoDimensions[key] = (report.summary.videoDimensions[key] || 0) + 1;
    }
  }

  report.files.push(entry);
});

report.totals.totalBytesHuman = humanBytes(report.totals.totalBytes);

if (options.json) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

console.log('Media Audit');
console.log('');
console.log(`Target: ${report.targetPath}`);
console.log(`Files scanned: ${report.totals.filesScanned}`);
console.log(`Images: ${report.totals.images}`);
console.log(`Videos: ${report.totals.videos}`);
console.log(`Others: ${report.totals.others}`);
console.log(`Total size: ${report.totals.totalBytesHuman}`);

const formatSummary = (items) =>
  Object.entries(items)
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .slice(0, 5)
    .map(([label, count]) => `${label} x${count}`);

const imageSummary = formatSummary(report.summary.imageDimensions);
const videoSummary = formatSummary(report.summary.videoDimensions);

if (imageSummary.length > 0) {
  console.log('');
  console.log('Top image dimensions:');
  imageSummary.forEach((line) => console.log(`- ${line}`));
}

if (videoSummary.length > 0) {
  console.log('');
  console.log('Top video dimensions:');
  videoSummary.forEach((line) => console.log(`- ${line}`));
}

console.log('');
console.log('Files:');
report.files.forEach((entry) => {
  if (entry.kind === 'image' && entry.media?.ok) {
    console.log(
      `- ${entry.path} | image | ${entry.media.format} | ${entry.media.width}x${entry.media.height} | ${entry.sizeHuman}`,
    );
    if (entry.ocr?.preview) {
      console.log(`  OCR: ${entry.ocr.preview}`);
    }
    return;
  }

  if (entry.kind === 'video' && entry.media?.ok) {
    const durationText =
      typeof entry.media.durationSeconds === 'number'
        ? `${entry.media.durationSeconds.toFixed(2)}s`
        : 'n/a';
    console.log(
      `- ${entry.path} | video | ${entry.media.codec || 'unknown'} | ${entry.media.width || '?'}x${entry.media.height || '?'} | ${durationText} | ${entry.sizeHuman}`,
    );
    return;
  }

  if (entry.media?.ok === false) {
    console.log(`- ${entry.path} | ${entry.kind} | error | ${entry.media.error}`);
    return;
  }

  console.log(`- ${entry.path} | ${entry.kind} | ${entry.sizeHuman}`);
});
