// Búsqueda por palabras clave (BM25) sobre data/chunks.json.
import { readFileSync } from 'node:fs';
import MiniSearch from 'minisearch';

const chunks = JSON.parse(readFileSync(new URL('../data/chunks.json', import.meta.url), 'utf8'));

const CANTIDAD = 6;
const MAX_POR_DOCUMENTO = 3;
const MAX_COMPLEMENTARIAS = 2;
const PESO = { oficial: 1.3, institucional: 1.2, complementaria: 0.6 };

const VACIAS = new Set(
  `a al algo ante aqui como con cual cuales cuando de del desde donde el ella en entre es esta este
  estoy fue ha hay hola la las le les lo los mas me mi mis muy necesito no nos o para pero por porque
  puedo que quiero realizar se ser si sin sobre son soy su sus tengo tiene todo un una uno y ya yo
  ao aos as com posso da das do dos e em essa esse eu fazer isso mais meu minha na nas nem nos ou os pelo
  preciso qual quais quando quero sao sou tenho uma um voce the an and are be can do does for from
  have how i if in is it my need of on or that this to want what which will with you your am
  colombia colombiano colombiana colombianos colombian brasil brazil brasileno brasilena brasilenos
  brasileiro brasileira brasileiros brazilian argentina argentino argentinos argentine
  academico academica academic ingresar entrar enter dura more than utilizar utilizo solicitar solicita
  solicito presentar debo debe deben deber cumplir obtener obtengo considerando ciudadano apply get must
  should usar use hacer solicitud tipo caso otro otra otros
  cidadao cidada deve devo devem apresentar cumprir durar ingressar sem obtenho
  citizen submitted ones undertake considering carry out meet lasts at much without`.split(/\s+/)
); // Los países no se buscan: ya se filtra por ruta.

// Las fuentes están en español, portugués e inglés: cada grupo se busca como si fuera un solo concepto.
const SINONIMOS = [
  'visa visto vitem',
  'estudiante estudante student estudio estudo study estudiar estudar intercambio exchange semestre semester',
  'residencia residence residente',
  'apostilla apostila apostille apostillado apostilado apostilamento apostilled haia haya',
  'traduccion translation traducido traduzido translated juramentada sworn',
  'legalizacion legalization legalizado',
  'antecedentes criminal penal judicial criminais',
  'documento document',
  'pasaporte passaporte passport',
  'universidad university uesc',
  'requisito requirement exigencia',
  'cedula extranjeria crnm rnm carteira card',
  'registro registration registrar register',
  'dinero dinheiro money costo custo cost gasto presupuesto orcamento budget',
  'alojamiento alojamento moradia housing accommodation hospedaje hospedagem vivienda vivir viver',
  'alimentacion food comida restaurante',
  'transporte transport bus autobus onibus',
  'tasa taxa fee tarifa pago payment',
  'seguro insurance',
  'nacimiento nascimento birth',
  'mercosur mercosul',
  'exencion isencao exemption exento exentos exempt',
  'plazo prazo deadline',
  'aceptacion aceitacion aceite acceptance admision admissao admission aceptado aceito accepted',
  'extranjero estrangeiro foreign foreigner imigrante inmigrante immigrant',
  'matricula enrollment inscripcion',
  'permanencia stay estadia estancia',
  'beca bolsa scholarship',
  'carrera curso course degree',
  'idioma lengua lingua language',
  'portugues portuguese',
  'espanol espanhol spanish',
  'trabajar trabajo trabalhar trabalho work job',
  'convenio agreement partner',
];

const sinAcentos = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Quita acentos y unifica terminaciones: migración / migração -> migrac, universidad / universidade -> universidad.
function normalizar(palabra) {
  const p = sinAcentos(palabra);
  if (VACIAS.has(p) || (p.length < 2 && !/\d/.test(p))) return null;
  if (p.length < 4) return p;
  return p
    .replace(/(cciones|ccion|ciones|cion|coes|cao|tions|tion)$/, 'c')
    .replace(/dades?$/, 'dad')
    .replace(/s$/, '')
    .replace(/(?<=.{4})[aoe]$/, '');
}

const GRUPO = new Map();
SINONIMOS.forEach((grupo, i) =>
  grupo.split(' ').forEach((palabra) => GRUPO.set(normalizar(palabra), `grupo${i}`))
);

const procesar = (palabra) => {
  const p = normalizar(palabra);
  return p && (GRUPO.get(p) ?? p);
};

const indice = new MiniSearch({
  fields: ['documento_origen', 'contenido'],
  processTerm: procesar,
  searchOptions: { boost: { documento_origen: 0.5 } },
});
indice.addAll(chunks);
const porId = new Map(chunks.map((c) => [c.id, c]));

const aplica = (paises, pais) => paises.includes(pais) || paises.includes('TODOS');

function mejores(consulta, ruta) {
  const [origen, destino] = ruta.split('-');
  const usados = {};
  const contar = (clave) => (usados[clave] = (usados[clave] ?? 0) + 1);
  return indice
    .search(consulta, {
      filter: ({ id }) => {
        const c = porId.get(id);
        return aplica(c.pais_origen, origen) && aplica(c.pais_destino, destino);
      },
      boostDocument: (id) => PESO[porId.get(id).tipo_fuente],
    })
    .map(({ id }) => porId.get(id))
    .filter(
      (c) =>
        contar(c.archivo) <= MAX_POR_DOCUMENTO &&
        (c.tipo_fuente !== 'complementaria' || contar('complementaria') <= MAX_COMPLEMENTARIAS)
    )
    .slice(0, CANTIDAD);
}

// Datos que cambian la respuesta pero que la búsqueda suele dejar por fuera: si la pregunta toca el tema,
// se les reserva uno de los últimos lugares.
const MIGRACION = ['visa', 'residencia', 'migratorio', 'migracion', 'immigration'];
const RESERVADOS = [
  // La residencia Mercosur es una alternativa a la visa de estudios en todas las rutas (VITEM XIII en Brasil).
  { temas: MIGRACION, consulta: 'residencia mercosur xiii' },
  // Colombia: lista de países exentos, visa de estudiante (exenta hasta 180 días) y permiso de intercambio (PID).
  { temas: MIGRACION, destino: 'CO', consulta: 'nacionales estados exentos corta estancia albania alemania' },
  { temas: [...MIGRACION, 'intercambio'], destino: 'CO', consulta: 'articulo 36 practicas estudiantiles' },
  { temas: MIGRACION, destino: 'CO', consulta: 'permiso integracion desarrollo PID prorroga' },
  // Colombia: documentos que piden las universidades para postularse.
  { temas: ['documento'], destino: 'CO', consulta: 'hoja vida historial notas carta motivos postulacion' },
  // Argentina: residencia temporaria por nacionalidad (RADEX).
  { temas: MIGRACION, destino: 'AR', consulta: 'radicacion temporaria nacionalidad mercosur' },
  // Argentina: residencia permanente para brasileños (Ley 26.240).
  { temas: MIGRACION, destino: 'AR', consulta: 'transformacion residencias transitorias temporarias permanentes' },
  // Brasil: hay acuerdos que eximen de traducir documentos.
  { temas: ['traduccion'], destino: 'BR', consulta: 'exencion traduccion' },
  // Argentina: lo mismo para los trámites migratorios (Ley 26.240, artículo 7).
  { temas: ['traduccion', 'traducidos', 'traduzidos', 'translated', 'translation'], destino: 'AR', consulta: 'dispensados exigencia traduccion documentos tramites migratorios' },
].map((r) => ({ ...r, temas: new Set(r.temas.map(procesar)) }));

// "¿En qué universidad puedo estudiar?": se reserva lugar para la lista de universidades del país de destino
// (fuentes/Universidades_*.md) y para un programa de intercambio. No basta con la palabra "universidad", que
// aparece en preguntas sobre otros temas.
const PIDE_UNIVERSIDADES = /\b(que|cual|cuales|qual|quais|which|what) universi|\b(universidades|universities)\b/;
const universidades = (ruta) => [
  ...chunks.filter((c) => c.archivo.startsWith('Universidades_') && aplica(c.pais_destino, ruta.split('-')[1])),
  ...mejores('pueden ir los estudiantes programa pila escala convocatoria', ruta).slice(0, 1),
];

/** Devuelve los mejores fragmentos para una ruta como "CO-BR". */
export function buscar(consulta, ruta) {
  const palabras = (consulta.match(/\p{L}+/gu) ?? []).map(procesar);
  const porTema = RESERVADOS.filter(
    (r) => (!r.destino || ruta.endsWith(r.destino)) && palabras.some((p) => r.temas.has(p))
  );
  const pideUniversidades = PIDE_UNIVERSIDADES.test(sinAcentos(consulta));
  const reservados = pideUniversidades
    ? universidades(ruta)
    : porTema.flatMap((r) => mejores(r.consulta, ruta).slice(0, 1));
  const resto = mejores(consulta, ruta).filter((f) => !reservados.includes(f));
  return [...resto.slice(0, CANTIDAD - reservados.length), ...reservados];
}

/** Cantidad de palabras con significado: sirve para detectar preguntas de seguimiento como "¿y cuánto cuesta?". */
export const palabrasUtiles = (texto) => (texto.match(/[\p{L}\d]+/gu) ?? []).filter(normalizar).length;
