#!/usr/bin/env node

/**
 * Social preview generator: renders assets/og-template.svg (the RL monogram)
 * to a 1200x630 PNG. og-image.jpg carries the same artwork so that previews
 * already cached against the old URL update too.
 */

import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const template = join(ROOT, 'assets/og-template.svg');
const output = (name) => join(ROOT, 'public', name);

const image = sharp(template, { density: 144 }).resize(1200, 630);

await image.clone().png({ compressionLevel: 9 }).toFile(output('riku-lauttia-monogram.png'));
await image.clone().jpeg({ quality: 92, mozjpeg: true }).toFile(output('og-image.jpg'));

console.log('Generated riku-lauttia-monogram.png and og-image.jpg');
