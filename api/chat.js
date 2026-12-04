// POST /api/chat
// entrada: { pregunta, ruta, nacionalidad, idioma, historial? }
// salida:  { respuesta, fuentes: [{ titulo, entidad, tipo_fuente, url }] }
import { readFileSync } from 'node:fs';
import { buscar, palabrasUtiles } from '../lib/busqueda.js';
import { generar } from '../lib/llm.js';

const RUTAS = ['CO-BR', 'BR-CO', 'AR-BR', 'BR-AR'];
const IDIOMAS = ['es', 'pt', 'en'];
const PAISES = ['CO', 'BR', 'AR'];
const MAX_TEXTO = 2000;
const MAX_HISTORIAL = 8;
const LIMITE_POR_MINUTO = 10;

// Las reglas de comportamiento están en el prompt; aquí solo va el formato que necesita la interfaz.
const SISTEMA = `${readFileSync(new URL('../prompts/system_prompt_v9.md', import.meta.url), 'utf8')}
## FORMATO TÉCNICO DE SALIDA
- Cita cada fuente que uses con su número entre corchetes, por ejemplo [1]. La interfaz muestra aparte el título y el enlace.
- Cita también cuando la respuesta sea parcial: todo dato tomado de un fragmento lleva su número.
- Escribe en texto plano, sin Markdown (sin asteriscos, almohadillas ni tablas). Usa guiones para las listas.`;

// Límite simple por IP. Vive en memoria: en Vercel es aproximado, porque puede haber varias instancias.
const visitas = new Map();
function superaLimite(ip) {
  const ahora = Date.now();
  const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < 60_000);
  if (recientes.length >= LIMITE_POR_MINUTO) return true;
  if (visitas.size > 5000) visitas.clear();
  visitas.set(ip, [...recientes, ahora]);
  return false;
}

// Vercel entrega el cuerpo ya leído en req.body; en local hay que leerlo.
async function leerCuerpo(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  let texto = '';
  for await (const parte of req) {
    texto += parte;
    if (texto.length > 100_000) throw new Error('Cuerpo demasiado grande');
  }
  return JSON.parse(texto);
}

const esTexto = (t) => typeof t === 'string' && t.trim().length > 0;

function validar(cuerpo) {
  const { pregunta, ruta, nacionalidad, idioma, historial = [] } = cuerpo ?? {};
  if (!esTexto(pregunta) || pregunta.length > MAX_TEXTO) return null;
  if (!RUTAS.includes(ruta) || !IDIOMAS.includes(idioma) || !Array.isArray(historial)) return null;
  // Una nacionalidad ("CO") o dos ("CO+BR").
  if (!esTexto(nacionalidad) || !nacionalidad.split('+').every((n) => PAISES.includes(n))) return null;
  return {
    pregunta: pregunta.trim(),
    ruta,
    nacionalidad,
    idioma,
    historial: historial
      .filter((m) => ['usuario', 'asistente'].includes(m?.rol) && esTexto(m.texto))
      .slice(-MAX_HISTORIAL)
      // Los [1], [2] de respuestas anteriores apuntan a otras fuentes: se quitan.
      .map((m) => ({ rol: m.rol, texto: m.texto.slice(0, MAX_TEXTO).replace(/\[\d+\]/g, '') })),
  };
}

function armarContexto({ ruta, nacionalidad, idioma }, fragmentos) {
  const textos = fragmentos.map((f, i) => {
    const { id, archivo, contenido, ...metadatos } = f;
    return `<fragmento numero="${i + 1}">\n${JSON.stringify(metadatos)}\n${contenido}\n</fragmento>`;
  });
  return `Fecha de hoy: ${new Date().toISOString().slice(0, 10)}
Ruta elegida: ${ruta}. Nacionalidad: ${nacionalidad}. Idioma de la interfaz: ${idioma} (responde en el idioma de la pregunta).

Fragmentos recuperados:
${textos.join('\n') || '(ninguno)'}`;
}

// Los modelos esperan turnos alternados que empiecen por el usuario.
function alternar(mensajes) {
  const salida = [];
  for (const m of mensajes) {
    const ultimo = salida.at(-1);
    if (ultimo?.rol === m.rol) ultimo.texto += `\n\n${m.texto}`;
    else if (ultimo || m.rol === 'usuario') salida.push({ ...m });
  }
  return salida;
}

// Deja solo las fuentes citadas y las renumera por orden de aparición: [4] y [2] pasan a ser [1] y [2].
// Los fragmentos de un mismo documento comparten número.
function extraerFuentes(texto, fragmentos) {
  const citados = [];
  const numerado = texto.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, (_, numeros) =>
    numeros
      .split(',')
      .map((n) => fragmentos[Number(n) - 1]?.archivo)
      .filter(Boolean)
      .map((archivo) => {
        if (!citados.includes(archivo)) citados.push(archivo);
        return `[${citados.indexOf(archivo) + 1}]`;
      })
      .join('')
  );
  const respuesta = numerado.replace(/(\[\d+\])(?:\s*\1)+/g, '$1'); // [1][1] -> [1]
  const fuentes = citados.map((archivo) => {
    const f = fragmentos.find((x) => x.archivo === archivo);
    return { titulo: f.documento_origen, entidad: f.entidad, tipo_fuente: f.tipo_fuente, url: f.url };
  });
  return { respuesta, fuentes };
}

export default async function handler(req, res) {
  const responder = (estado, datos) => {
    res.statusCode = estado;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(datos));
  };

  if (req.method !== 'POST') return responder(405, { error: 'Usa POST' });
  if (superaLimite(req.headers['x-real-ip'] ?? req.socket?.remoteAddress ?? '')) {
    return responder(429, { error: 'Demasiadas preguntas. Espera un minuto.' });
  }

  let entrada = null;
  try {
    entrada = validar(await leerCuerpo(req));
  } catch {
    // JSON inválido: se responde 400 abajo.
  }
  if (!entrada) return responder(400, { error: 'Datos de entrada no válidos' });

  try {
    const { pregunta, ruta, historial } = entrada;
    // Una pregunta de seguimiento ("¿y cuánto cuesta?") se busca junto con la anterior.
    const anterior = historial.findLast((m) => m.rol === 'usuario')?.texto ?? '';
    const fragmentos = buscar(palabrasUtiles(pregunta) < 4 ? `${pregunta} ${anterior}` : pregunta, ruta);

    const texto = `${armarContexto(entrada, fragmentos)}\n\nPregunta del usuario (responde en su mismo idioma):\n${pregunta}`;
    const salida = await generar(SISTEMA, alternar([...historial, { rol: 'usuario', texto }]));
    return responder(200, extraerFuentes(salida, fragmentos));
  } catch (error) {
    console.error(error);
    if ([429, 503, 529].includes(error.status)) return responder(429, { error: 'El servicio está ocupado. Intenta en un minuto.' });
    return responder(502, { error: 'No se pudo generar la respuesta' });
  }
}
