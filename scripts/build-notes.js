// Uruchom z projektu: node scripts/build-notes.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'materialy');
const files = { k1: 'do kolosa1.md', k2: 'do kolosa2.md', z1: 'zestaw 1.md', z2: 'zestaw 2.md', wz: 'karta wzorów.md' };
const out = {};
for (const [k, f] of Object.entries(files)) out[k] = fs.readFileSync(path.join(dir, f), 'utf8');
fs.writeFileSync(path.join(root, 'strona', 'data', 'notes.json'), JSON.stringify(out));
console.log('notes.json gotowy');
