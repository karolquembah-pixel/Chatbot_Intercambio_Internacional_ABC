// Convierte fuentes/*.md en data/chunks.json según fuentes/manifest.json.
// Uso: npm run chunks
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const MAX = 2200; // tamaño máximo aproximado de un fragmento, en caracteres
const MIN = 500; // antes de este tamaño no se corta aunque empiece otra sección

// Líneas que solo son ruido de imprimir la página web (menús, pies, fechas de impresión).
const RUIDO = [
  /^\d{1,2}\/\d{1,2}\/\d{2}, +\d{1,2}:\d{2}/, // 1/12/26, 11:12 a.m.
  /^(CONTE[UÚ]DO|P[AÁ]GINA INICIAL|NAVEGA[CGÇ][AÁÃ]O|BUSCA|MAPA ?DO ?SITE) *\d/i,
  /^https?:\S+( +\d+(\/\d+)?)?$/,
  /^(hitps|https?)\S*\/\S+ \d+\/\d+$/,
  /^\d{1,3}(\/\d{1,3})?$/,
  /^(Institucional y?|[ÓO]rg[áaã]o?s do Governo|Governo|Legisla[cgç].{1,3}o|Acessibilidade|Participe|PT ?Y ?6 ?O|Buscar\.{3} D)\b.{0,3}$/i,
  /(Atalhos|talhos) gov\.br|Entrar com gov\.br|Acess?o [aáà] Informa/i,
  /^= (Minist|Pol[ií]cia)/,
  /^(compartihe|compartilhe):/i,
  /^Nombre:/, // no incluir nombres reales de estudiantes
  /^(Movilidade? IN|ARInt|ASSESSORIA DE RELAÇÕES INTERNACIONAIS - UESC|Gu[ií]a Radex)$/i,
  /^(P[aá]gina )?\d+ de \d+$|^DECRETO N[UÚ]MERO.*HOJA|^Continuaci[oó]n del? decreto/i, // encabezados de cada página del Decreto 1067
  /^[^\p{L}\d]*$/u, // líneas sin letras ni números
];

// Líneas que abren una sección nueva: artículos, preguntas frecuentes, incisos de la VITEM IV, etc.
const INICIO =
  /^(ART.{1,2}CULO \d|66 \S|[+4] \d+\. ?\S|[>»] +\S|[A-K] ?- +Extranjero|\d{1,2}[.)] +¿|¿.+\?$|Temporary Visa .*VITEM [IVX]+$)/i;

function limpiar(texto) {
  return texto
    .normalize('NFC')
    .replace(/ﬁ/g, 'fi')
    .replace(/ﬂ/g, 'fl')
    .split(/\r?\n/)
    .map((l) => l.replace(/\|/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((l) => l && !RUIDO.some((r) => r.test(l)));
}

function recortar(texto, { archivo, desde, hasta }) {
  const a = desde ? texto.indexOf(desde) : 0;
  const b = hasta ? texto.indexOf(hasta, a) : texto.length;
  if (a < 0 || b < 0) throw new Error(`No se encontró "desde" o "hasta" en ${archivo}`);
  return texto.slice(a, b);
}

function fragmentar(lineas) {
  const fragmentos = [];
  let titulo = '';
  let actual = [];
  let largo = 0;
  const cerrar = () => {
    if (largo > 60) fragmentos.push(actual.join('\n'));
    actual = [];
    largo = 0;
  };
  for (const linea of lineas) {
    const abre = INICIO.test(linea);
    if ((abre && largo >= MIN) || largo + linea.length > MAX) {
      cerrar();
      // Si la sección sigue en otro fragmento, se repite su título para no perder el contexto.
      if (!abre && titulo) {
        actual.push(`(continúa) ${titulo}`);
        largo = titulo.length;
      }
    }
    if (abre) titulo = linea.slice(0, 160);
    actual.push(linea);
    largo += linea.length + 1;
  }
  cerrar();
  return fragmentos;
}

const { fuentes, excluidas } = JSON.parse(readFileSync('fuentes/manifest.json', 'utf8'));
const sinClasificar = readdirSync('fuentes').filter(
  (f) => f.endsWith('.md') && ![...fuentes, ...excluidas].some((x) => x.archivo.normalize() === f.normalize())
);
if (sinClasificar.length) console.warn('Sin clasificar en el manifest:', sinClasificar);

const vistos = new Set(); // evita repetir respuestas que aparecen en dos fuentes
const esNuevo = (texto) => {
  const clave = texto.replace(/[^\p{L}\d]/gu, '').slice(0, 300);
  return !vistos.has(clave) && vistos.add(clave);
};

const chunks = fuentes.flatMap((fuente) => {
  const { desde, hasta, ...metadatos } = fuente;
  const texto = recortar(readFileSync(`fuentes/${fuente.archivo}`, 'utf8'), fuente);
  const base = fuente.archivo.replace(/\.md$/, '').normalize('NFD').replace(/[^\w]+/g, '_');
  const partes = fragmentar(limpiar(texto)).filter(esNuevo);
  console.log(String(partes.length).padStart(4), fuente.archivo);
  return partes.map((contenido, i) => ({ id: `${base}-${i + 1}`, ...metadatos, contenido }));
});

writeFileSync('data/chunks.json', JSON.stringify(chunks, null, 1));
console.log(`${chunks.length} fragmentos en data/chunks.json`);
