'use strict';
// node ejemplo.js facturacion
const herramientas = require('./herramientas.json');
const toolshed = require('./toolshed.json');
const { filtrar } = require('./filtro');

const area = process.argv[2] || 'facturacion';
const cajita = filtrar(herramientas, area, toolshed);
const peso = (x) => JSON.stringify(x).length.toLocaleString('en-US');
console.log(`Área: ${area}`);
console.log(`Antes:   ${herramientas.length} herramientas · ${peso(herramientas)} caracteres`);
console.log(`Después: ${cajita.length} herramientas · ${peso(cajita)} caracteres\n`);
for (const t of cajita) console.log(`  ${t.function.name.padEnd(24)} ${t.function.description}`);
// Esto es lo que mandas en la llamada al modelo: { model, messages, tools: cajita }
