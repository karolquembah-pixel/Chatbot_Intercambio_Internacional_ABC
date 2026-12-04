// Llama al modelo elegido con LLM_PROVIDER. Para agregar otro proveedor, basta una función más en PROVEEDORES.
import Anthropic from '@anthropic-ai/sdk';

// Si un modelo está saturado, sin cuota o tarda demasiado, se prueba el siguiente. Todos tienen plan gratuito.
// La suma de los tiempos (ms) debe ser menor que maxDuration en vercel.json.
const MODELOS_GEMINI = [
  { nombre: 'gemini-3.8-flash', espera: 15_000 },
  { nombre: 'gemini-3.6-flash', espera: 15_000 },
  { nombre: 'gemini-3.5-flash-lite', espera: 22_000 },
];
const PAUSA = 2 * 60_000; // un modelo que falló se salta durante este tiempo
const pausados = new Map();

const MODELO_CLAUDE = 'claude-opus-5-5';
const ESPERA_CLAUDE = 50_000;

// mensajes: [{ rol: 'usuario' | 'asistente', texto }]
async function gemini(sistema, mensajes) {
  const ultimo = MODELOS_GEMINI.at(-1);
  for (const modelo of MODELOS_GEMINI) {
    if (modelo !== ultimo && pausados.get(modelo.nombre) > Date.now()) continue;
    try {
      return await pedirGemini(modelo, sistema, mensajes);
    } catch (error) {
      const ocupado = [429, 503].includes(error.status) || error.name === 'TimeoutError';
      if (!ocupado) throw error;
      if (modelo === ultimo) throw Object.assign(new Error('Todos los modelos de Gemini están ocupados'), { status: 503 });
      console.warn(`${modelo.nombre} no disponible (${error.status ?? 'tardó demasiado'}); se prueba el siguiente`);
      pausados.set(modelo.nombre, Date.now() + PAUSA);
    }
  }
}

async function pedirGemini({ nombre, espera }, sistema, mensajes) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${nombre}:generateContent`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: sistema }] },
        contents: mensajes.map((m) => ({
          role: m.rol === 'usuario' ? 'user' : 'model',
          parts: [{ text: m.texto }],
        })),
        generationConfig: { maxOutputTokens: 8192, thinkingConfig: { thinkingLevel: 'low' } },
      }),
      signal: AbortSignal.timeout(espera),
    }
  );
  if (!res.ok) {
    throw Object.assign(new Error(`Gemini ${res.status}: ${await res.text()}`), { status: res.status });
  }
  const datos = await res.json();
  const partes = datos.candidates?.[0]?.content?.parts ?? [];
  return partes.filter((p) => !p.thought).map((p) => p.text ?? '').join('');
}

async function claude(sistema, mensajes) {
  const cliente = new Anthropic({ timeout: ESPERA_CLAUDE, maxRetries: 0 });
  const res = await cliente.beta.messages.create({
    model: MODELO_CLAUDE,
    max_tokens: 8192,
    output_config: { effort: 'low' },
    // Si el modelo rechaza la petición por seguridad, la API la reintenta con otro modelo.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: sistema, cache_control: { type: 'ephemeral' } }],
    messages: mensajes.map((m) => ({
      role: m.rol === 'usuario' ? 'user' : 'assistant',
      content: m.texto,
    })),
  });
  if (res.stop_reason === 'refusal') return '';
  return res.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
}

const PROVEEDORES = { gemini, claude };

export async function generar(sistema, mensajes) {
  const nombre = process.env.LLM_PROVIDER || 'gemini';
  const proveedor = PROVEEDORES[nombre];
  if (!proveedor) throw new Error(`LLM_PROVIDER no válido: ${nombre}`);
  const texto = (await proveedor(sistema, mensajes)).trim();
  if (!texto) throw new Error(`${nombre} devolvió una respuesta vacía`);
  return texto;
}
