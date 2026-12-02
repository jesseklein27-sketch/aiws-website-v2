'use strict';
const { mkdirSync, rmSync, copyFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const root = resolve(__dirname, '..');
const output = resolve(root, 'dist');
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
for (const file of require('./public-files.cjs')) copyFileSync(resolve(root, file), resolve(output, file));
const { createPages } = require('./site.cjs');
for (const [file, content] of Object.entries(createPages(process.env.AIWS_INQUIRY_ENABLED === 'true'))) {
  writeFileSync(resolve(output, file), content);
}
console.log('Built static production files in dist/. Netlify functions are bundled separately by Netlify.');
