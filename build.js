'use strict';

// Builds index.html from template.html by inlining every {{img:NAME}}
// placeholder as a base64 WebP read from img/NAME.webp.
// Usage: node build.js

const fs = require('fs');
const path = require('path');

const root = __dirname;
const template = fs.readFileSync(path.join(root, 'template.html'), 'utf8');

let inlined = 0;
const output = template.replace(/\{\{img:(\w+)\}\}/g, (match, name) => {
  const file = path.join(root, 'img', `${name}.webp`);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing image for placeholder ${match}: ${file}`);
  }
  inlined += 1;
  return `data:image/webp;base64,${fs.readFileSync(file).toString('base64')}`;
});

fs.writeFileSync(path.join(root, 'index.html'), output);
process.stdout.write(`Built index.html: ${inlined} images inlined, ${(output.length / 1048576).toFixed(2)} MB\n`);
