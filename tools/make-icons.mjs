// Genera los iconos PNG a partir de tools/icon.svg.
// Solo hace falta ejecutarlo si cambia el icono: los PNG ya están en el repositorio.
// Requiere `sharp` (npm install --no-save sharp).
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'tools', 'icon.svg'));

for (const size of [16, 32, 48, 128]) {
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(join(root, 'extension', 'icons', `icon-${size}.png`));
}

// Icono de la app de iOS: 1024 px, cuadrado y sin transparencia.
const iosDir = join(root, 'ios', 'Velar', 'Assets.xcassets', 'AppIcon.appiconset');
mkdirSync(iosDir, { recursive: true });
const square = Buffer.from(svg.toString().replace('rx="14"', 'rx="0"'));
await sharp(square, { density: 768 }).resize(1024, 1024).flatten({ background: '#131f45' }).png().toFile(join(iosDir, 'icon-1024.png'));
console.log('Iconos generados.');
