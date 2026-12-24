# Filtro de herramientas para agentes de IA

Tu agente no necesita ver las 40 herramientas MCP en cada tarea. Este filtro le da **6**: 4 fijas y 2 según el tipo de ticket.

Es la pieza que más ahorró en una prueba de 160 corridas del canal [@DevDellan](https://www.youtube.com/@DevDellan), inspirada en cómo Stripe cuenta que arma sus agentes. No es código de Stripe.

## Pruébalo
Necesitas Node 20 o más nuevo. No instala nada.

```
git clone https://github.com/Omardelllano/filtro-herramientas-mcp.git
cd filtro-herramientas-mcp
node ejemplo.js facturacion
```

## Cómo usarlo en tu agente
```js
const { filtrar } = require('./filtro');
const toolshed = require('./toolshed.json');

const tools = filtrar(todasMisHerramientas, 'facturacion', toolshed);
// y esas son las que mandas al modelo: { model, messages, tools }
```

1. Cambia `toolshed.json`: en `fijas`, lo que ocupa cualquier tarea; en `areas`, lo propio de cada una.
2. Decide el área **antes** de llamar al modelo, por ejemplo con la etiqueta del ticket.
3. Si pides un área o una herramienta que no existe, truena de inmediato. Es a propósito.

`herramientas.json` trae las definiciones de las 40 herramientas de la prueba. Todas son simuladas: ni la tienda, ni los clientes, ni las facturas existen.

## Qué medí
Un repo chico de JavaScript, 13 tickets, 5 repeticiones, el mismo modelo (`deepseek-flash`) y tres configuraciones:

- **A:** agente libre con 40 herramientas.
- **B:** flujo fijo estilo *Blueprint* (linter, pruebas y máximo 2 rondas de CI) con 6 herramientas.
- **C:** el mismo flujo de B, pero con las 40. Corrió 6 de los 13 tickets.

### A contra B, 13 tickets
| | A | B |
|---|---|---|
| Correctas | 65 de 65 | 65 de 65 |
| Tokens de entrada | 4,144,941 | 1,141,432 |
| Tokens de salida | 129,797 | 100,011 |
| Llamadas a herramientas | 1,202 | 731 |
| Herramienta equivocada (corridas) | 24 (10) | 0 (0) |
| Segundos, mediana | 14 | 9 |
| Costo, tarifa valle | $0.131 | $0.095 |

### ¿Fue el flujo o el filtro? Los 6 tickets que corrieron los 3
| | A | C | B |
|---|---|---|---|
| Correctas | 30 de 30 | 30 de 30 | 30 de 30 |
| Tokens de entrada | 1,937,475 | 1,932,762 | 480,599 |
| Llamadas a herramientas | 607 | 576 | 334 |
| Herramienta equivocada (corridas) | 23 (9) | 29 (9) | 0 (0) |
| Segundos, mediana | 15 | 15.5 | 9 |
| Costo, tarifa valle | $0.063 | $0.066 | $0.041 |

C costó casi lo mismo que A. Con el mismo flujo y 34 herramientas menos, B costó **38 % menos** que C.

Las 160 corridas están en [`resultados/corridas.csv`](resultados/corridas.csv). Las tablas se recalculan con `node resultados/tabla.js`.

## La letra chica
- **Todas las corridas salieron bien**, así que esto no dice qué configuración acierta más. Los tickets fueron fáciles para el modelo.
- Es un repo chico, un solo modelo y 13 tickets hechos por mí.
- El filtro lo armé a mano, sabiendo el área de cada ticket. Si recortas de más, le quitas al agente lo que necesitaba.
- El 0 de B en herramientas equivocadas es en parte por diseño: no ve las parecidas.
- El número 6 es mío. Stripe no publica cuántas le da a cada agente.
- Los costos usan las tarifas de DeepSeek en horario valle del 23-dic-2026.

## Columnas del CSV
`final` es `pr` (entregó el cambio) o `persona` (se detuvo y avisó). En el ticket X1, que no tiene solución válida, lo correcto era avisar. `equivocadas` cuenta las llamadas a la herramienta incorrecta de una pareja parecida, con una lista definida antes de correr.

## Fuentes
- Stripe: [Minions, parte 1](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) y [parte 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2)
- Claude: [Tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- OpenAI: [Function calling](https://developers.openai.com/api/docs/guides/function-calling)

Licencia MIT.
