const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '../public/assets');

if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

const writeAsset = (filename, content) => {
    fs.writeFileSync(path.join(assetsDir, filename), content.trim());
    console.log(`Generated public/assets/${filename}`);
};

const generateLogo = () => {
    const svgContent = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shield" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8EE46E"/>
      <stop offset="100%" stop-color="#4EA40F"/>
    </linearGradient>
    <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7FD3FF"/>
      <stop offset="100%" stop-color="#2D83D5"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFE082"/>
      <stop offset="100%" stop-color="#F5A600"/>
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="42" fill="#13351A"/>
  <path d="M100 18 L164 46 L152 126 C149 150 129 171 100 182 C71 171 51 150 48 126 L36 46 Z" fill="url(#shield)" stroke="#0E170C" stroke-width="8"/>
  <circle cx="100" cy="72" r="26" fill="url(#sun)" stroke="#0E170C" stroke-width="6"/>
  <path d="M100 70 L126 92 L112 132 H88 L74 92 Z" fill="url(#gem)" stroke="#0E170C" stroke-width="6" stroke-linejoin="round"/>
  <path d="M87 92 L100 108 L113 92" stroke="#DDF3FF" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M64 148 C77 134 123 134 136 148" stroke="#0E170C" stroke-width="8" stroke-linecap="round"/>
</svg>`;

    writeAsset('logo.svg', svgContent);
};

const generateBackground = () => {
    const svgContent = `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8ED9FF"/>
      <stop offset="100%" stop-color="#DBF6FF"/>
    </linearGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8ADF5C"/>
      <stop offset="100%" stop-color="#4EA40F"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#sky)"/>
  <circle cx="640" cy="110" r="56" fill="#FFE082" opacity="0.95"/>
  <path d="M0 380 C120 300 220 320 320 390 C440 470 610 470 800 350 L800 600 L0 600 Z" fill="#72C9F5"/>
  <path d="M0 430 C130 340 250 350 360 420 C470 490 630 500 800 400 L800 600 L0 600 Z" fill="url(#hill)"/>
  <path d="M0 500 C170 430 310 440 430 500 C560 560 650 560 800 500 L800 600 L0 600 Z" fill="#386C1F"/>
  <path d="M88 150 C112 128 140 128 164 150" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity="0.85"/>
  <path d="M182 124 C208 100 238 100 264 124" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" opacity="0.82"/>
  <path d="M548 188 C576 162 608 162 636 188" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity="0.8"/>
</svg>`;

    writeAsset('bg-pattern.svg', svgContent);
};

const generatePlaceholder = () => {
    const svgContent = `
<svg width="300" height="200" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="300" height="200" rx="24" fill="#13351A"/>
  <rect x="14" y="14" width="272" height="172" rx="18" fill="#204B2A" stroke="#8EE46E" stroke-width="4" stroke-dasharray="10 8"/>
  <circle cx="150" cy="86" r="34" fill="#7FD3FF" opacity="0.25"/>
  <path d="M112 140 C128 118 172 118 188 140" stroke="#FFE082" stroke-width="10" stroke-linecap="round"/>
  <text x="150" y="104" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" fill="#FFE082" font-weight="700">ANOMALY</text>
</svg>`;

    writeAsset('placeholder.svg', svgContent);
};

generateLogo();
generateBackground();
generatePlaceholder();
