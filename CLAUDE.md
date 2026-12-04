# ABC — Chatbot de movilidad académica Brasil · Colombia · Argentina

Proyecto final de la materia Inteligencia Artificial. ABC orienta a estudiantes universitarios que quieren hacer un intercambio académico. Responde **únicamente** con base en la documentación del proyecto, nunca con conocimiento general del modelo.

## Rutas migratorias

| Código | Ruta |
|---|---|
| `CO-BR` | Colombia → Brasil |
| `BR-CO` | Brasil → Colombia |
| `AR-BR` | Argentina → Brasil |
| `BR-AR` | Brasil → Argentina |

Solo existen estas cuatro rutas. **No hay ruta Argentina ↔ Colombia**: si alguien pregunta por ella, ABC debe indicar que está fuera de su alcance.

## Arquitectura (versión 1: simple a propósito)

- **Frontend:** la interfaz existente (bienvenida → nacionalidad y ruta → chat). No reescribirla; solo conectarla al endpoint.
- **Backend:** una sola función serverless `/api/chat`, desplegable en Vercel. No agregar servidores, bases de datos ni bases vectoriales.
- **Recuperación:** `data/chunks.json` generado por un script → filtro por ruta → búsqueda por palabras clave (BM25, librería liviana tipo minisearch) → top 6 fragmentos, priorizando `tipo_fuente: oficial`.
- **LLM:** proveedor elegido con `LLM_PROVIDER` (`gemini` por defecto, `claude` como alternativa). Cambiar de proveedor no debe requerir tocar el resto del código.
- **System prompt:** `prompts/system_prompt_v9.md`. Es la fuente de verdad de las reglas de comportamiento; no duplicar sus reglas en el código ni modificarlo sin pedirlo.

Contrato del endpoint:

```
POST /api/chat
entrada: { pregunta, ruta, nacionalidad, idioma, historial? }
salida:  { respuesta, fuentes: [{ titulo, entidad, tipo_fuente, url }] }
```

- `nacionalidad`: `CO`, o `CO+BR` si hay doble nacionalidad. `idioma`: `es`, `pt` o `en`.
- `historial` (opcional): `[{ rol: 'usuario' | 'asistente', texto }]`, sin la pregunta actual.

## Estructura esperada

```
fuentes/                 Markdown de las fuentes (solo lectura, no editar a mano)
fuentes/manifest.json    Clasificación de cada fuente
prompts/system_prompt_v9.md
scripts/build_chunks.*   Fuentes → data/chunks.json
scripts/evaluar.*        Corre el banco de preguntas contra /api/chat
data/chunks.json         Generado; regenerar con el script, no editar a mano
evaluacion/              Banco de preguntas (es/pt/en) y reportes
api/chat.*               Función serverless
lib/                     Búsqueda (busqueda.js) y proveedores de LLM (llm.js)
interfaz/                React + Vite
```

## Reglas sobre las fuentes (críticas)

- **Nunca** indexar `qa_fixtures.yaml`. Son datos `[SIMULADO]` con URLs falsas (`.invalid`). Solo sirve como **plantilla del formato de metadatos**.
- **No** indexar completo `exemplar de assinante da imprensa nacional_BR.md` (edición entera del Diário Oficial, ~60 % del volumen, casi todo irrelevante). Como mucho, conservar las secciones sobre residencia Mercosul.
- `tipo_fuente` válidos:
  - `oficial`: gobiernos (Polícia Federal, Itamaraty/MRE, Ministério da Justiça, Cancillería CO, Migración Colombia, decretos y resoluciones, Migraciones AR / RADEX).
  - `institucional`: universidades (UESC).
  - `complementaria`: blogs, notas de prensa, experiencias personales, `preguntas_respuestas.md` y el informe "deep research" (posiblemente generado con IA; nunca usarlo como único respaldo de un requisito).
- **Nunca inventar URLs, fechas ni entidades** en el manifest o en los metadatos. Si no se conocen, dejar el campo vacío.
- Metadatos por fragmento (basados en `qa_fixtures.yaml`): `id, archivo, pais_origen, pais_destino, tema, tipo_fuente, entidad, documento_origen, url, fecha_consulta, contenido`.
- Al limpiar OCR, quitar ruido (encabezados del navegador, fechas de impresión, menús), pero no alterar el contenido normativo.

## Comportamiento del chatbot

- Responder solo con lo que dicen los fragmentos recuperados. Si no alcanzan, decirlo y sugerir la entidad oficial correspondiente.
- Responder en el idioma de la pregunta (español, portugués o inglés).
- Mostrar siempre las fuentes usadas, diferenciando oficiales de complementarias.
- No presentar una experiencia personal como requisito oficial.
- Distinguir requisitos migratorios (del Estado) de requisitos de la universidad.

## Seguridad

- API keys solo en variables de entorno (`GEMINI_API_KEY`, `ANTHROPIC_API_KEY`): `.env` local y variables de entorno en Vercel.
- `.env` en `.gitignore`. Ninguna key en el frontend ni en commits.
- El plan gratuito de Gemini puede usar los datos para mejorar productos: no enviar datos personales reales de estudiantes.
- Límite simple de peticiones por IP en `/api/chat`.

## Evaluación

- Banco Ground Truth V1: 15 preguntas (P01–P04 CO-BR, P05–P08 AR-BR, P09–P12 BR-CO, P13–P15 BR-AR) en es/pt/en.
- `scripts/evaluar.*` genera `evaluacion/reporte.md` con: respuesta, fuentes, y veredicto (cubre / parcial / no cubre / afirma algo incorrecto).
- Después de cambiar fuentes, chunking, búsqueda o prompt, correr la evaluación y comparar con el reporte anterior.

## Comandos

```
# instalar dependencias:       npm install              (en la raíz)
# correr localmente:           npm run dev              (interfaz y /api/chat; requiere .env)
# generar chunks:              npm run chunks
# correr evaluación:           npm run evaluar          (con npm run dev abierto; -- pt, en o todos)
# túnel temporal (plan B):     cloudflared tunnel --url http://localhost:<puerto>
```

## Despliegue

- Vercel conectado al repo de GitHub (plan Hobby: gratuito, uso no comercial).
- La URL pública de Vercel es la que se entrega al profesor. El túnel solo sirve para demos en vivo porque depende de que el computador esté encendido.

## Forma de trabajar

- Cambios pequeños y verificables; explicar qué se modificó.
- Preguntar antes de reestructurar la interfaz o cambiar el contrato del endpoint.
- Mantener todo entendible para un equipo de estudiantes: poco código y sin dependencias pesadas.
