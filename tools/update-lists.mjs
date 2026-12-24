// Descarga las listas de EasyList y EasyPrivacy, las guarda en lists/upstream
// y regenera las reglas. Lo ejecuta quien mantiene el proyecto, nunca la extensión.
//   node tools/update-lists.mjs
// Medidas de prudencia:
//  - Solo descarga de raw.githubusercontent.com por HTTPS.
//  - Si una lista cambia de tamaño más de un 25 %, se detiene y no escribe nada.
//  - Deja en lists/SOURCES.json la fecha y la suma SHA-256 de cada archivo.
// Después hay que revisar `git diff --stat`, ejecutar `npm run check` y subir el cambio a mano.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://raw.githubusercontent.com/easylist/easylist/master/';
const FILES = {
  'easylist_adservers.txt': 'easylist/easylist_adservers.txt',
  'easyprivacy_trackingservers.txt': 'easyprivacy/easyprivacy_trackingservers.txt',
  'easyprivacy_trackingservers_general.txt': 'easyprivacy/easyprivacy_trackingservers_general.txt',
  'easyprivacy_trackingservers_international.txt': 'easyprivacy/easyprivacy_trackingservers_international.txt',
  'easyprivacy_trackingservers_mining.txt': 'easyprivacy/easyprivacy_trackingservers_mining.txt',
  'easyprivacy_trackingservers_thirdparty.txt': 'easyprivacy/easyprivacy_trackingservers_thirdparty.txt',
};
const MAX_CHANGE = 0.25;

export function changeTooLarge(oldCount, newCount, limit = MAX_CHANGE) {
  if (oldCount === 0) return newCount === 0;
  return Math.abs(newCount - oldCount) / oldCount > limit;
}

const countRules = (text) => text.split('\n').filter((line) => line.startsWith('||')).length;

async function main() {
  const downloaded = {};
  for (const [name, path] of Object.entries(FILES)) {
    const response = await fetch(BASE + path, { redirect: 'error' });
    if (!response.ok) throw new Error(`${name}: respuesta ${response.status}`);
    const text = await response.text();
    if (!/^[\x09\x0a\x0d\x20-\x7e\u0080-\uffff]*$/.test(text)) throw new Error(`${name}: contenido inesperado`);
    const target = join(root, 'lists', 'upstream', name);
    const previous = existsSync(target) ? countRules(readFileSync(target, 'utf8')) : null;
    const current = countRules(text);
    if (previous !== null && changeTooLarge(previous, current)) {
      throw new Error(`${name}: pasa de ${previous} a ${current} reglas. Cambio demasiado grande, revísalo a mano.`);
    }
    downloaded[name] = { text, previous, current };
  }
  const sources = { updated: new Date().toISOString().slice(0, 10), origin: BASE, files: {} };
  for (const [name, { text, previous, current }] of Object.entries(downloaded)) {
    writeFileSync(join(root, 'lists', 'upstream', name), text);
    sources.files[name] = { rules: current, sha256: createHash('sha256').update(text).digest('hex') };
    console.log(`${name}: ${previous ?? 'nuevo'} -> ${current} reglas`);
  }
  writeFileSync(join(root, 'lists', 'SOURCES.json'), `${JSON.stringify(sources, null, 2)}\n`);
  execFileSync(process.execPath, [join(root, 'tools', 'build-rules.mjs')], { stdio: 'inherit' });
  console.log('Listo. Revisa los cambios y ejecuta `npm run check` antes de subirlos.');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`No se han actualizado las listas: ${error.message}`);
    process.exit(1);
  });
}
