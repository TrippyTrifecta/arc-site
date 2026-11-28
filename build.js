// Build script: reads index.src.html (readable source, gitignored),
// obfuscates the inline <script> heavily, writes index.html (published).
// Usage: node build.js
const fs = require('fs');
const JavaScriptObfuscator = require('javascript-obfuscator');

const src = fs.readFileSync('index.src.html', 'utf8');
const m = src.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('No <script> block found in index.src.html'); process.exit(1); }

const result = JavaScriptObfuscator.obfuscate(m[1], {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  stringArray: true,
  stringArrayEncoding: ['rc4'],
  stringArrayThreshold: 1,
  rotateStringArray: true,
  shuffleStringArray: true,
  splitStrings: true,
  splitStringsChunkLength: 5,
  selfDefending: true
});

// Use a function replacement so $-sequences in the code can't break .replace()
const out = src.replace(m[1], () => result.getObfuscatedCode());
fs.writeFileSync('index.html', out);
console.log('Built index.html (' + out.length + ' bytes). Commit and push this file.');
