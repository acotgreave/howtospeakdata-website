// Turns a preview build (BASE_PATH=/__B__/) into one that works from any folder:
// every "/__B__/" becomes a path relative to the file it appears in.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const root = process.argv[2];
if (!root) throw new Error('usage: node scripts/relativise.mjs <build folder>');
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
for (const file of walk(root)) {
  if (!/\.(html|css|js|xml|txt|svg)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (!text.includes('/__B__/')) continue;
  const up = relative(dirname(file), root);
  writeFileSync(file, text.replaceAll('/__B__/', up ? up + '/' : './'));
}
