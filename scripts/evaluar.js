// Hace las preguntas del banco a /api/chat y escribe evaluacion/reporte.md.
// Uso (con "npm run dev" abierto en otra terminal):
//   npm run evaluar              -> 15 preguntas en español
//   npm run evaluar -- pt        -> en portugués (también: en, todos)
//   npm run evaluar -- es P09    -> una sola pregunta, se muestra en pantalla y no toca el reporte
//   npm run evaluar -- es abiertas -> preguntas libres (preguntas_abiertas.json), en evaluacion/reporte_abiertas.md
// Para evaluar otra URL: API_URL=https://mi-proyecto.vercel.app npm run evaluar
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { generar } from '../lib/llm.js';

if (existsSync('.env')) process.loadEnvFile('.env');
const URL_API = `${process.env.API_URL ?? 'http://localhost:5173'}/api/chat`;
const RESULTADOS = 'evaluacion/resultados.json';
const VEREDICTOS = { cubre: '✅', parcial: '🟡', 'no cubre': '⚪', incorrecto: '❌', error: '⚠️' };
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

const [idiomaPedido = 'es', filtro] = process.argv.slice(2);
const abiertas = filtro === 'abiertas' || /^A\d/.test(filtro ?? '');
const soloId = filtro === 'abiertas' ? undefined : filtro;
const REPORTE = `evaluacion/reporte${abiertas ? '_abiertas' : ''}.md`;
const idiomas = idiomaPedido === 'todos' ? ['es', 'pt', 'en'] : [idiomaPedido];
const banco = JSON.parse(readFileSync(`evaluacion/preguntas${abiertas ? '_abiertas' : ''}.json`, 'utf8')).filter(
  (p) => !soloId || p.id === soloId
);

async function preguntar({ ruta, nacionalidad, pregunta }, idioma) {
  for (let intento = 1; ; intento++) {
    const res = await fetch(URL_API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ pregunta: pregunta[idioma], ruta, nacionalidad, idioma }),
    });
    if (res.ok) return res.json();
    if (res.status !== 429 || intento === 3) throw new Error(`/api/chat respondió ${res.status}`);
    await esperar(60_000); // límite por minuto o modelo saturado
  }
}

const JUEZ = `Evalúas las respuestas de un chatbot comparándolas con una respuesta de referencia.
Elige un veredicto:
- "cubre": incluye los puntos principales de la referencia.
- "parcial": incluye solo algunos.
- "no cubre": no responde, o dice que no encontró la información.
- "incorrecto": contradice la referencia, o afirma algo que la referencia dice expresamente que no debe afirmarse.
Los detalles adicionales que no contradicen la referencia no son un error.
Responde solo con JSON: {"veredicto": "...", "motivo": "una frase en español"}`;

async function juzgar(caso, idioma, respuesta) {
  const texto = `PREGUNTA\n${caso.pregunta[idioma]}\n\nREFERENCIA\n${caso.respuesta_esperada}\n\nRESPUESTA DEL CHATBOT\n${respuesta}`;
  const salida = await generar(JUEZ, [{ rol: 'usuario', texto }]);
  const json = salida.slice(salida.indexOf('{'), salida.lastIndexOf('}') + 1);
  // A veces el modelo escribe un \u incompleto, que no es JSON válido.
  const { veredicto, motivo } = JSON.parse(json.replace(/\\u(?![\da-f]{4})/gi, ''));
  if (!(veredicto in VEREDICTOS)) throw new Error(`Veredicto desconocido: ${veredicto}`);
  return { veredicto, motivo };
}

const anteriores = existsSync(RESULTADOS) ? JSON.parse(readFileSync(RESULTADOS, 'utf8')) : {};
const filas = [];
for (const idioma of idiomas) {
  for (const caso of banco) {
    const fila = { clave: `${caso.id}-${idioma}`, caso, idioma, respuesta: '', fuentes: [] };
    try {
      Object.assign(fila, await preguntar(caso, idioma));
      const calificar = () => juzgar(caso, idioma, fila.respuesta);
      // Si el juez está ocupado o responde mal, se espera un minuto y se intenta otra vez.
      Object.assign(fila, await calificar().catch(() => esperar(60_000).then(calificar)));
    } catch (error) {
      Object.assign(fila, { veredicto: 'error', motivo: error.message });
    }
    console.log(VEREDICTOS[fila.veredicto], fila.clave, fila.veredicto, '-', fila.motivo);
    filas.push(fila);
  }
}

if (soloId) {
  console.log(`\n${filas[0]?.respuesta}`);
  process.exit();
}

const conIcono = (v) => (v ? `${VEREDICTOS[v]} ${v}` : '—');
const total = Object.keys(VEREDICTOS)
  .map((v) => `${conIcono(v)}: ${filas.filter((f) => f.veredicto === v).length}`)
  .join(' · ');

writeFileSync(
  REPORTE,
  `# Reporte de evaluación

Fecha: ${new Date().toLocaleString('es-CO')} · Idiomas: ${idiomas.join(', ')} · Proveedor: ${process.env.LLM_PROVIDER || 'gemini'}

${total}

> El veredicto lo asigna un modelo de IA comparando con ${abiertas ? 'lo que debería decir la respuesta' : 'el banco Ground Truth V1'}. Revisen a mano al menos los ❌ y 🟡.

| Pregunta | Ruta | Antes | Ahora | Motivo |
|---|---|---|---|---|
${filas.map((f) => `| ${f.clave} | ${f.caso.ruta} | ${conIcono(anteriores[f.clave])} | ${conIcono(f.veredicto)} | ${f.motivo.replace(/[|\n]/g, ' ')} |`).join('\n')}

${filas
  .map(
    (f) => `## ${f.clave} (${f.caso.ruta}) ${conIcono(f.veredicto)}

**Pregunta:** ${f.caso.pregunta[f.idioma]}

**Respuesta de ABC:**

${f.respuesta || '(sin respuesta)'}

**Fuentes:**
${f.fuentes.map((x, i) => `${i + 1}. [${x.tipo_fuente}] ${x.titulo}${x.entidad && ` — ${x.entidad}`}`).join('\n') || 'Ninguna'}
`
  )
  .join('\n')}`
);
const nuevos = Object.fromEntries(filas.map((f) => [f.clave, f.veredicto]));
writeFileSync(RESULTADOS, JSON.stringify({ ...anteriores, ...nuevos }, null, 1));
console.log(`\n${total}\nReporte: ${REPORTE}`);
