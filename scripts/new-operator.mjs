#!/usr/bin/env node
/**
 * new-operator.mjs
 * Usage:
 *   node scripts/new-operator.mjs <operatorName> [sampleName]
 * Examples:
 *   node scripts/new-operator.mjs of basic
 *   node scripts/new-operator.mjs mergeMap threads
 */
import fs from 'fs';
import path from 'path';
import url from 'url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const templatesDir = path.join(repoRoot, 'templates');
const operatorsDir = path.join(repoRoot, 'operators');

function slugify(s) {
  return String(s).trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9\-]/g, '')
    .toLowerCase();
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function createFromTemplate(opName, sampleName) {
  const slug = slugify(opName);
  const sample = sampleName ? slugify(sampleName) : 'basic';

  const opDir = path.join(operatorsDir, slug);
  const samplesDir = path.join(opDir, 'samples', sample);
  const ballDir = path.join(opDir, 'samples', 'ball-5');
  ensureDir(samplesDir);
  ensureDir(ballDir);

  // README from template
  const tplPath = path.join(templatesDir, 'OPERATOR_README_TEMPLATE.md');
  const outReadme = path.join(opDir, 'README.md');
  const tpl = fs.readFileSync(tplPath, 'utf-8')
    .replace(/<operatorName>/g, opName)
    .replace(/<category>/g, '')
    .replace(/<coldOrHot>/g, 'cold')
    .replace(/<higherOrder>/g, 'no')
    .replace(/<deterministic>/g, 'yes')
    .replace(/<signature>/g, '// TODO: add the official signature for ' + opName);
  fs.writeFileSync(outReadme, tpl, 'utf-8');


// Create 5-ball demo from template
const ballTpl = fs.readFileSync(path.join(templatesDir, 'sample-ball-5.html'), 'utf-8')
  .replace(/<operatorName>/g, opName);
fs.writeFileSync(path.join(ballDir, 'index.html'), ballTpl, 'utf-8');

  // Minimal sample HTML
  const sampleHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>RxJS • ${opName} — ${sample}</title>
</head>
<body>
  <h1>${opName} — ${sample}</h1>
  <pre id="out"></pre>
  <script type="module">
    import { ${opName} } from 'https://cdn.jsdelivr.net/npm/rxjs@7.8.1/+esm';
    // TODO: add a demo
    document.getElementById('out').textContent = 'Hello from ${opName}!';
  </script>
</body>
</html>`;
  const samplePath = path.join(samplesDir, 'index.html');
  fs.writeFileSync(samplePath, sampleHtml, 'utf-8');

  console.log(`Created operator scaffold at: ${path.relative(repoRoot, opDir)}`);
}

function main() {
  const [ , , opName, sampleName ] = process.argv;
  if (!opName) {
    console.error('Usage: node scripts/new-operator.mjs <operatorName> [sampleName]');
    process.exit(1);
  }
  createFromTemplate(opName, sampleName);
}

main();