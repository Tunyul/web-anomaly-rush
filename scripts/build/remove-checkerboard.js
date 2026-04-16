const sharp = require('sharp');
const fs = require('fs');

async function removeCheckerboard() {
  const inputFile = 'public/assets/ui/izan-hero.png';
  const outputFile = 'public/assets/ui/izan-hero-transparent.png';

  try {
    // Get image metadata
    const metadata = await sharp(inputFile).metadata();
    console.log('Processing image:', metadata.width, 'x', metadata.height);

    // Get raw pixel data
    const { data, info } = await sharp(inputFile).raw().toBuffer({ resolveWithObject: true });

    // Process pixels - replace white/light gray with transparent
    const output = Buffer.alloc(data.length);
    const channels = info.channels;

    for (let i = 0; i < data.length; i += channels) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = channels === 4 ? data[i + 3] : 255;

      // If pixel is very light (close to white/light gray checkerboard)
      if (r > 235 && g > 235 && b > 235) {
        output[i] = 0; // R
        output[i + 1] = 0; // G
        output[i + 2] = 0; // B
        output[i + 3] = 0; // Alpha (transparent)
      } else {
        output[i] = r;
        output[i + 1] = g;
        output[i + 2] = b;
        output[i + 3] = a;
      }
    }

    // Save with transparency
    await sharp(output, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4,
      },
    })
      .png()
      .toFile(outputFile);

    console.log('✅ Background removed! Saved to:', outputFile);

    // Replace original file
    fs.renameSync(outputFile, inputFile);
    console.log('✅ Original file replaced!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

removeCheckerboard();
