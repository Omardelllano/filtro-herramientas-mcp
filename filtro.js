'use strict';
// Recibe todas las herramientas y regresa solo las de la tarea: las fijas + las del área.
// Acepta el formato de MCP ({ name }) y el de OpenAI/DeepSeek ({ function: { name } }).
const nombre = (t) => t.function?.name ?? t.name;

function filtrar(herramientas, area, toolshed) {
  if (!Object.hasOwn(toolshed.areas, area)) throw new Error(`Área desconocida: ${area}. Hay: ${Object.keys(toolshed.areas).join(', ')}`);
  const pedidas = new Set([...toolshed.fijas, ...toolshed.areas[area]]);
  const elegidas = herramientas.filter((t) => pedidas.has(nombre(t)));
  const hay = new Set(elegidas.map(nombre));
  const faltan = [...pedidas].filter((n) => !hay.has(n));
  // Mejor tronar aquí que mandar al agente sin la herramienta que necesita.
  if (faltan.length) throw new Error(`El área "${area}" pide herramientas que no existen: ${faltan.join(', ')}`);
  return elegidas;
}

module.exports = { filtrar };
