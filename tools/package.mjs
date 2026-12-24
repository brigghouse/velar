// Empaqueta cada variante en un zip reproducible y escribe dist/SHA256SUMS.
// Mismo código y misma versión de Node dan exactamente los mismos bytes: los archivos van
// ordenados, con fecha fija y sin datos del sistema. Así cualquiera puede comprobar que el
// paquete publicado sale de este repositorio.
//   node tools/package.mjs
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';
import { buildAll, TARGETS } from './build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// 1 de enero de 1980, la fecha más antigua que admite el formato zip.
const DOS_TIME = 0;
const DOS_DATE = (0 << 9) | (1 << 5) | 1;

function listFiles(dir, prefix = '') {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const relative = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) out.push(...listFiles(full, relative));
    else out.push({ name: relative, full });
  }
  return out;
}

export function zipDirectory(dir) {
  const files = listFiles(dir).sort((left, right) => (left.name < right.name ? -1 : left.name > right.name ? 1 : 0));
  const locals = [];
  const central = [];
  let offset = 0;
  for (const file of files) {
    const data = readFileSync(file.full);
    const name = Buffer.from(file.name, 'utf8');
    const packed = deflateRawSync(data, { level: 9 });
    const stored = packed.length >= data.length;
    const body = stored ? data : packed;
    const sum = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(stored ? 0 : 8, 8);
    local.writeUInt16LE(DOS_TIME, 10);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(sum, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    locals.push(local, name, body);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(stored ? 0 : 8, 10);
    entry.writeUInt16LE(DOS_TIME, 12);
    entry.writeUInt16LE(DOS_DATE, 14);
    entry.writeUInt32LE(sum, 16);
    entry.writeUInt32LE(body.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, name);
    offset += local.length + name.length + body.length;
  }
  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
}

export function packageAll(distDir = join(root, 'dist')) {
  const lines = [];
  for (const target of TARGETS) {
    const zip = zipDirectory(join(distDir, target));
    const name = `velar-${target}.zip`;
    writeFileSync(join(distDir, name), zip);
    lines.push(`${createHash('sha256').update(zip).digest('hex')}  ${name}`);
  }
  writeFileSync(join(distDir, 'SHA256SUMS'), `${lines.join('\n')}\n`);
  return lines;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildAll();
  for (const line of packageAll()) console.log(line);
}
