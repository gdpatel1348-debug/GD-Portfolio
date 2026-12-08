import { cp, mkdir, readFile, rm, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);

// This repository already contains the compiled app. Publish only its runtime files.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const name of [
  'index.html', 'assets', 'fonts', 'images', 'sounds', 'textures',
  'favico.png', 'og-image.webp', 'screen-capture.webm',
]) {
  await cp(new URL(name, root), new URL(name, output), { recursive: true });
}

// Fail the deployment if the entry page ever references a missing local bundle.
const html = await readFile(new URL('index.html', output), 'utf8');
const bundles = [...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)];
if (!bundles.length) throw new Error('No application bundles found in index.html');
for (const [, asset] of bundles) {
  const file = new URL(`.${asset}`, output);
  if (!(await stat(file)).isFile()) throw new Error(`Missing bundle: ${asset}`);
}
console.log(`Static site built at ${fileURLToPath(output)} (${bundles.length} entry bundles verified)`);
