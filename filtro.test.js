'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const herramientas = require('./herramientas.json');
const toolshed = require('./toolshed.json');
const { filtrar } = require('./filtro');

test('cada área recibe 6 de las 40', () => {
  assert.equal(herramientas.length, 40);
  for (const a of Object.keys(toolshed.areas)) assert.equal(filtrar(herramientas, a, toolshed).length, 6, a);
});
test('acepta el formato de MCP', () => assert.equal(filtrar(herramientas.map((t) => t.function), 'docs', toolshed).length, 6));
test('avisa si el área no existe', () => assert.throws(() => filtrar(herramientas, 'constructor', toolshed), /Área desconocida/));
test('avisa si falta una herramienta', () => assert.throws(() => filtrar([], 'docs', toolshed), /no existen/));
