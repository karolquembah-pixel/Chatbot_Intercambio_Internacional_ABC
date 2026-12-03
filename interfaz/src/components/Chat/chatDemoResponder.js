/**
 * Provisional frontend-only responder for Stage 3 interface demonstrations.
 * Does NOT connect to any backend, API, RAG system, or official sources.
 */

const GREETING_PATTERN =
  /^(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches|ol[aá]|oi|bom dia|boa tarde|boa noite|hi|hello|hey)[\s!.,?]*$/i;

const OUT_OF_SCOPE_PATTERN =
  /(receta|cocina|clima|tiempo hace|f[uú]tbol|partido|pel[ií]cula|serie|m[uú]sica|chiste|hor[oó]scopo|loter[ií]a|criptomoneda|bitcoin|programar|python|javascript|recipe|weather|football|soccer|movie|joke|crypto|receita|futebol|filme|piada)/i;

const MIGRATION_PATTERN =
  /(visa|visto|migraci[oó]n|migrat|migra[cç][aã]o|pasaporte|passaporte|passport|residencia|resid[eê]ncia|consulado|mercosur|mercosul|estancia|permanencia|permiso|extranjer[ií]a|polic[ií]a federal|antecedentes|apostilla|apostil)/i;

const ACADEMIC_PATTERN =
  /(universidad|universidade|university|facultad|faculdade|matr[ií]cula|inscripci[oó]n|inscri[cç][aã]o|carta de aceptaci[oó]n|carta de aceite|acceptance|cr[eé]ditos|materias|disciplinas|notas|calificaciones|promedio|seguro m[eé]dico|seguro sa[uú]de|health insurance|alojamiento|moradia|housing|beca|bolsa|scholarship|idioma|proficiencia)/i;

const VAGUE_PATTERN =
  /^(requisitos|documentos|documenta[cç][aã]o|qu[eé] necesito|o que preciso|what do i need|ayuda|ajuda|help|info|informaci[oó]n|informa[cç][aã]o|tr[aá]mites|pasos|etapas|empezar|come[cç]ar|start)[\s?!.]*$/i;

export function classifyDemoReplyKey(rawText) {
  const text = (rawText || '').trim();
  if (!text) return 'vagueOrBroad';

  if (GREETING_PATTERN.test(text)) {
    return 'greeting';
  }

  if (OUT_OF_SCOPE_PATTERN.test(text)) {
    return 'outOfScope';
  }

  if (VAGUE_PATTERN.test(text) || text.split(/\s+/).length <= 2 && !MIGRATION_PATTERN.test(text) && !ACADEMIC_PATTERN.test(text)) {
    return 'vagueOrBroad';
  }

  if (MIGRATION_PATTERN.test(text)) {
    return 'migration';
  }

  if (ACADEMIC_PATTERN.test(text)) {
    return 'academic';
  }

  return 'generalExchange';
}

export function formatTemplate(template, vars) {
  if (!template) return '';
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, value ?? ''),
    template
  );
}

export function buildNationalitySummary(routeData, t) {
  const primary = t.nationalities[routeData.primaryNationality] || '';
  const hasSecond =
    routeData.hasSecondNationality === 'yes' && routeData.secondNationality;

  if (!hasSecond) {
    return primary;
  }

  const second = t.nationalities[routeData.secondNationality] || '';
  return `${primary} + ${second}`;
}

export function renderAssistantMessageText(message, routeData, t) {
  const origin = t.countries[routeData.originCountry] || '';
  const destination = t.countries[routeData.destinationCountry] || '';
  const primary = t.nationalities[routeData.primaryNationality] || '';
  const hasSecond =
    routeData.hasSecondNationality === 'yes' && routeData.secondNationality;
  const second = hasSecond
    ? t.nationalities[routeData.secondNationality] || ''
    : '';
  const nationalitySummary = buildNationalitySummary(routeData, t);

  if (message.messageType === 'welcome') {
    const template = hasSecond ? t.chat.welcomeDual : t.chat.welcomeSingle;
    return formatTemplate(template, {
      origin,
      destination,
      primary,
      second,
    });
  }

  if (message.messageType === 'stopped') {
    return t.chat.message.stoppedNote;
  }

  const demoTemplate =
    t.chat.demoReplies[message.demoCategory] ||
    t.chat.demoReplies.generalExchange;

  return formatTemplate(demoTemplate, {
    origin,
    destination,
    primary,
    second,
    nationalitySummary,
  });
}
