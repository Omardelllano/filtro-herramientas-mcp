'use strict';
// Recalcula las tablas del README desde corridas.csv: node resultados/tabla.js
const fs = require('node:fs');
const path = require('node:path');

const [cab, ...filas] = fs.readFileSync(path.join(__dirname, 'corridas.csv'), 'utf8').trim().split(/\r?\n/).map((l) => l.split(','));
const TEXTO = ['brazo', 'ticket', 'final'];
const R = filas.map((f) => Object.fromEntries(cab.map((c, i) => [c, TEXTO.includes(c) ? f[i] : Number(f[i])])));
const suma = (x, k) => x.reduce((s, r) => s + r[k], 0);
const mediana = (x, k) => {
  const v = x.map((r) => r[k]).sort((a, b) => a - b);
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
};
const COMUNES = ['T04', 'T05', 'T08', 'X1', 'X2', 'X3'];

function tabla(titulo, brazos, filtro) {
  const g = brazos.map((b) => R.filter((r) => r.brazo === b && filtro(r)));
  const fila = (n, f) => console.log(`| ${n} | ${g.map(f).join(' | ')} |`);
  console.log(`\n${titulo}\n\n| | ${brazos.join(' | ')} |\n|---|${brazos.map(() => '---|').join('')}`);
  fila('Correctas', (x) => `${suma(x, 'correcta')} de ${x.length}`);
  fila('Tokens de entrada', (x) => (suma(x, 'entrada_cache') + suma(x, 'entrada_sin_cache')).toLocaleString('en-US'));
  fila('Tokens de salida', (x) => suma(x, 'salida').toLocaleString('en-US'));
  fila('Llamadas a herramientas', (x) => suma(x, 'llamadas').toLocaleString('en-US'));
  fila('Herramienta equivocada (corridas)', (x) => `${suma(x, 'equivocadas')} (${x.filter((r) => r.equivocadas).length})`);
  fila('Segundos, mediana', (x) => mediana(x, 'segundos'));
  fila('Costo, tarifa valle', (x) => `$${suma(x, 'usd_valle').toFixed(3)}`);
}

tabla('13 tickets, A contra B', ['A', 'B'], () => true);
tabla('Los 6 tickets que corrieron los 3', ['A', 'C', 'B'], (r) => COMUNES.includes(r.ticket));
