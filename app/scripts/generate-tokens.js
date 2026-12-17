const fs = require('fs');
const path = require('path');

const tokensPath = path.resolve(__dirname, '../../docs/disseny/tokens-alt.json');
const outPath = path.resolve(__dirname, '../src/styles/tokens.css');

const raw = fs.readFileSync(tokensPath, 'utf8');
const tokens = JSON.parse(raw);

const toKebab = (str) =>
  str
    .replace(/([A-Z])/g, '-$1')
    .replace(/\s+/g, '-')
    .toLowerCase();

const themeVars = [];

function extractTokens(node, pathParts = []) {
  if (!node || typeof node !== 'object') return;

  // Si el nodo es un token con $value
  if (Object.prototype.hasOwnProperty.call(node, '$value')) {
    const type = node.$type;
    const val = node.$value;
    const name = pathParts.map(toKebab).join('-');

    if (type === 'color') {
      const hex = typeof val === 'string' ? val : val?.hex;
      if (hex) {
        themeVars.push(`  --color-${name}: ${hex};`);
      }
    } else if (typeof val === 'string' || typeof val === 'number') {
      themeVars.push(`  --${name}: ${val};`);
    }
    return;
  }

  // Recorrer subgrupos ignorando claves de metadatos ($...)
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    extractTokens(child, [...pathParts, key]);
  }
}

extractTokens(tokens);

const content = `/* Generado automáticamente desde docs/disseny/tokens.json — no editar a mano */\n@theme {\n${themeVars.join('\n')}\n}\n`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, content, 'utf8');

console.log(`Generado ${outPath} (${themeVars.length} variables)`);