import sharp from 'sharp';
import { readdir } from 'node:fs/promises';

// Keep JPEG fallbacks and generate modern formats from the same local originals.
const directory = 'assets/images';
for (const file of await readdir(directory)) {
    if (!file.endsWith('.jpg')) continue;
    const input = `${directory}/${file}`;
    const { width } = await sharp(input).metadata();
    const widths = width > 400 ? [400, 800, width] : [200, width];
    for (const size of widths) {
        const output = `${directory}/${file.slice(0, -4)}-${size}`;
        await sharp(input).resize(size).webp({ quality: 75 }).toFile(`${output}.webp`);
        await sharp(input).resize(size).avif({ quality: 45, effort: 4 }).toFile(`${output}.avif`);
    }
}
console.log('Responsive WebP and AVIF images generated.');
