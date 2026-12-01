import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const skipped = new Set(['.git', 'node_modules', 'out']);
const files = [];

function collect(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skipped.has(entry.name)) collect(join(directory, entry.name));
    } else if (/\.(?:html|css)$/i.test(entry.name)) {
      files.push(join(directory, entry.name));
    }
  }
}

collect(root);
const retired = /#(?:17201c|14201c|f3f0e8|e8e3d8|df6b4f|c9a850|a97530|f5e5bd|f5ead2|d9c7a5|c8914c|d6ad65|704c13|856500|725800)\b|--(?:gold|yellow-soft)\b/i;
for (const file of files) {
  const name = relative(root, file).replaceAll('\\', '/');
  const source = readFileSync(file, 'utf8');
  assert.doesNotMatch(source, retired, `${name} contains a retired warm color`);
  if (name.endsWith('.html')) {
    const linkedStylesheets = [...source.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/gi)]
      .map((match) => resolve(dirname(file), match[1]));
    assert.ok(linkedStylesheets.includes(join(root, 'assets/styles.css')), `${name} must load the shared stylesheet`);
  }
}
assert.match(readFileSync(join(root, 'assets/styles.css'), 'utf8'), /^@import url\("\.\/theme\.css"\);/, 'styles.css must load the shared tokens first');
console.log(`Visual system check passed for ${files.length} HTML/CSS files.`);
