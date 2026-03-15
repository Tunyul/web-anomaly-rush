#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '../.env')
});

const DEFAULT_CSV_PATH = path.join(__dirname, '../docs/global-topup-project-timeline-2026.csv');
const REQUIRED_HEADERS = ['Tanggal', 'Tugas Utama', 'Detail Aktivitas', 'Jenis Pekerjaan', 'Status'];

function printHelp() {
    console.log(`Usage:
  node scripts/push-timeline-to-sheet.js [options]

Options:
  --endpoint <url>   Apps Script web app URL
  --csv <path>       CSV file to import
  --limit <n>        Only send the first N rows
  --delay-ms <n>     Delay between requests in milliseconds
  --dry-run          Print payloads without sending requests
  --help             Show this help

Environment:
  TIMELINE_SHEET_WEBHOOK_URL

Expected Apps Script payload:
  {
    "task": "Tugas Utama",
    "message": "Detail Aktivitas",
    "jenis": "Jenis Pekerjaan",
    "status": "Status",
    "date_override": "Tanggal"
  }`);
}

function parseArgs(argv) {
    const options = {
        csvPath: DEFAULT_CSV_PATH,
        endpoint: process.env.TIMELINE_SHEET_WEBHOOK_URL || '',
        limit: null,
        delayMs: 0,
        dryRun: false,
        help: false
    };

    for (let i = 0; i < argv.length; i += 1) {
        const arg = argv[i];

        if (arg === '--dry-run') {
            options.dryRun = true;
            continue;
        }

        if (arg === '--help' || arg === '-h') {
            options.help = true;
            continue;
        }

        if (arg === '--endpoint') {
            options.endpoint = argv[i + 1] || '';
            i += 1;
            continue;
        }

        if (arg.startsWith('--endpoint=')) {
            options.endpoint = arg.slice('--endpoint='.length);
            continue;
        }

        if (arg === '--csv') {
            options.csvPath = argv[i + 1] || DEFAULT_CSV_PATH;
            i += 1;
            continue;
        }

        if (arg.startsWith('--csv=')) {
            options.csvPath = arg.slice('--csv='.length);
            continue;
        }

        if (arg === '--limit') {
            options.limit = Number.parseInt(argv[i + 1], 10);
            i += 1;
            continue;
        }

        if (arg.startsWith('--limit=')) {
            options.limit = Number.parseInt(arg.slice('--limit='.length), 10);
            continue;
        }

        if (arg === '--delay-ms') {
            options.delayMs = Number.parseInt(argv[i + 1], 10);
            i += 1;
            continue;
        }

        if (arg.startsWith('--delay-ms=')) {
            options.delayMs = Number.parseInt(arg.slice('--delay-ms='.length), 10);
            continue;
        }

        throw new Error(`Unknown argument: ${arg}`);
    }

    if (options.limit !== null && (!Number.isInteger(options.limit) || options.limit <= 0)) {
        throw new Error('--limit must be a positive integer');
    }

    if (!Number.isInteger(options.delayMs) || options.delayMs < 0) {
        throw new Error('--delay-ms must be zero or a positive integer');
    }

    return options;
}

function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
        const char = text[i];
        const next = text[i + 1];

        if (inQuotes) {
            if (char === '"' && next === '"') {
                field += '"';
                i += 1;
                continue;
            }

            if (char === '"') {
                inQuotes = false;
                continue;
            }

            field += char;
            continue;
        }

        if (char === '"') {
            inQuotes = true;
            continue;
        }

        if (char === ',') {
            row.push(field);
            field = '';
            continue;
        }

        if (char === '\n') {
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
            continue;
        }

        if (char === '\r') {
            continue;
        }

        field += char;
    }

    if (field.length > 0 || row.length > 0) {
        row.push(field);
        rows.push(row);
    }

    return rows.filter((currentRow) => currentRow.some((value) => String(value).trim() !== ''));
}

function loadTimelineRows(csvPath) {
    const absolutePath = path.resolve(csvPath);

    if (!fs.existsSync(absolutePath)) {
        throw new Error(`CSV file not found: ${absolutePath}`);
    }

    const csvText = fs.readFileSync(absolutePath, 'utf8');
    const [headerRow, ...dataRows] = parseCsv(csvText);

    if (!headerRow) {
        throw new Error(`CSV file is empty: ${absolutePath}`);
    }

    for (const header of REQUIRED_HEADERS) {
        if (!headerRow.includes(header)) {
            throw new Error(`Missing required CSV header: ${header}`);
        }
    }

    const headerIndex = Object.fromEntries(headerRow.map((header, index) => [header, index]));

    return dataRows.map((dataRow, index) => {
        const entry = {};

        for (const header of REQUIRED_HEADERS) {
            entry[header] = String(dataRow[headerIndex[header]] || '').trim();
        }

        if (REQUIRED_HEADERS.some((header) => !entry[header])) {
            throw new Error(`Row ${index + 2} has empty required fields`);
        }

        return entry;
    });
}

function buildPayload(entry) {
    return {
        task: entry['Tugas Utama'],
        message: entry['Detail Aktivitas'],
        jenis: entry['Jenis Pekerjaan'],
        status: entry['Status'],
        date_override: entry['Tanggal']
    };
}

function sleep(ms) {
    if (!ms) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function postEntry(endpoint, payload) {
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    const body = (await response.text()).trim();

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${body || 'Empty response'}`);
    }

    if (!/success/i.test(body)) {
        throw new Error(`Unexpected response body: ${body || 'Empty response'}`);
    }

    return body;
}

async function main() {
    const options = parseArgs(process.argv.slice(2));

    if (options.help) {
        printHelp();
        return;
    }

    const rows = loadTimelineRows(options.csvPath);
    const selectedRows = options.limit ? rows.slice(0, options.limit) : rows;

    if (!selectedRows.length) {
        console.log('No rows to process.');
        return;
    }

    console.log(`Loaded ${rows.length} timeline rows from ${path.resolve(options.csvPath)}`);
    console.log(`Processing ${selectedRows.length} row(s)${options.dryRun ? ' in dry-run mode' : ''}`);

    if (!options.dryRun && !options.endpoint) {
        throw new Error('Missing endpoint. Use --endpoint or TIMELINE_SHEET_WEBHOOK_URL.');
    }

    for (let index = 0; index < selectedRows.length; index += 1) {
        const entry = selectedRows[index];
        const payload = buildPayload(entry);
        const prefix = `[${index + 1}/${selectedRows.length}] ${entry['Tanggal']} - ${entry['Tugas Utama']}`;

        if (options.dryRun) {
            console.log(`${prefix}`);
            console.log(JSON.stringify(payload));
            continue;
        }

        const responseText = await postEntry(options.endpoint, payload);
        console.log(`${prefix} -> ${responseText}`);

        if (options.delayMs > 0 && index < selectedRows.length - 1) {
            await sleep(options.delayMs);
        }
    }

    console.log(`Finished processing ${selectedRows.length} row(s).`);
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
