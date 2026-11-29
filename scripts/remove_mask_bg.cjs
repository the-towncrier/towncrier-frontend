const sharp = require('sharp');
const fs = require('fs');

async function removeBackground() {
  const inputPath = 'public/images/festac/queen-idia-mask.jpg';
  const outputPath = 'public/images/festac/queen-idia-mask.png';

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  // channels = 4 (R, G, B, A)

  // Use flood fill from all 4 borders for pixels that are dark background
  const visited = new Uint8Array(width * height);
  const queue = [];

  function isBackground(x, y) {
    const idx = (y * width + x) * channels;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    // Background is very dark (r < 25, g < 25, b < 25)
    return r < 28 && g < 28 && b < 28;
  }

  // Seed all borders
  for (let x = 0; x < width; x++) {
    if (isBackground(x, 0)) {
      queue.push(x, 0);
      visited[0 * width + x] = 1;
    }
    if (isBackground(x, height - 1)) {
      queue.push(x, height - 1);
      visited[(height - 1) * width + x] = 1;
    }
  }

  for (let y = 0; y < height; y++) {
    if (isBackground(0, y) && !visited[y * width + 0]) {
      queue.push(0, y);
      visited[y * width + 0] = 1;
    }
    if (isBackground(width - 1, y) && !visited[y * width + (width - 1)]) {
      queue.push(width - 1, y);
      visited[y * width + (width - 1)] = 1;
    }
  }

  let head = 0;
  while (head < queue.length) {
    const x = queue[head++];
    const y = queue[head++];

    const neighbors = [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ];

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nPos = ny * width + nx;
        if (!visited[nPos] && isBackground(nx, ny)) {
          visited[nPos] = 1;
          queue.push(nx, ny);
        }
      }
    }
  }

  // Set alpha for all visited background pixels to 0, with subtle feathering
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pos = y * width + x;
      const idx = pos * channels;
      if (visited[pos]) {
        data[idx + 3] = 0; // completely transparent
      } else {
        // Soft edge check: if near background and dark, smooth the edge
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const maxVal = Math.max(r, g, b);
        if (maxVal < 38) {
          // Semi-transparent edge feathering
          const alphaFactor = Math.max(0, (maxVal - 15) / 23);
          data[idx + 3] = Math.round(255 * alphaFactor);
        }
      }
    }
  }

  await sharp(data, {
    raw: {
      width,
      height,
      channels: 4,
    },
  })
    .png()
    .toFile(outputPath);

  console.log('Successfully saved transparent PNG:', outputPath);
}

removeBackground().catch(console.error);
