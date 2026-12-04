const API_LANGUAGE = { es: 'es', 'pt-BR': 'pt', en: 'en' };

/** Sends the question to /api/chat and returns the fields of the assistant message. */
export async function askChat({ question, routeData, language, messages, signal }) {
  const { primaryNationality, hasSecondNationality, secondNationality } =
    routeData;
  const nationalities = [primaryNationality];
  if (hasSecondNationality === 'yes' && secondNationality) {
    nationalities.push(secondNationality);
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pregunta: question,
        ruta: `${routeData.originCountry}-${routeData.destinationCountry}`,
        nacionalidad: nationalities.join('+'),
        idioma: API_LANGUAGE[language],
        historial: messages
          .filter((m) => m.role === 'user' || m.messageType === 'answer')
          .slice(-8)
          .map((m) => ({
            rol: m.role === 'user' ? 'usuario' : 'asistente',
            texto: m.text,
          })),
      }),
      signal,
    });
    if (response.status === 429) return { messageType: 'busy' };
    if (!response.ok) return { messageType: 'error' };

    const { respuesta, fuentes } = await response.json();
    return { messageType: 'answer', text: respuesta, sources: fuentes };
  } catch {
    return { messageType: 'error' };
  }
}

function formatTemplate(template, vars) {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, value ?? ''),
    template
  );
}

export function renderAssistantMessageText(message, routeData, t) {
  if (message.messageType === 'welcome') {
    const hasSecond =
      routeData.hasSecondNationality === 'yes' && routeData.secondNationality;
    return formatTemplate(
      hasSecond ? t.chat.welcomeDual : t.chat.welcomeSingle,
      {
        origin: t.countries[routeData.originCountry],
        destination: t.countries[routeData.destinationCountry],
        primary: t.nationalities[routeData.primaryNationality],
        second: t.nationalities[routeData.secondNationality],
      }
    );
  }
  if (message.messageType === 'busy') return t.chat.message.busy;
  if (message.messageType === 'error') return t.chat.message.error;
  return message.text ?? '';
}
