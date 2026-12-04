import { INITIAL_ROUTE_STATE, isValidRoute } from '../data/exchangeRoutes';

export const SESSION_STORAGE_KEY = 'abc_temp_session_v1';
export const INACTIVITY_LIMIT_MS = 15 * 60 * 1000;

export function getRouteSignature(routeData) {
  if (!routeData) return '';
  const second =
    routeData.hasSecondNationality === 'yes'
      ? routeData.secondNationality || ''
      : '';
  return [
    routeData.primaryNationality || '',
    routeData.hasSecondNationality || '',
    second,
    routeData.originCountry || '',
    routeData.destinationCountry || '',
  ].join('|');
}

export function createEmptySession() {
  return {
    screen: 'welcome',
    routeData: { ...INITIAL_ROUTE_STATE },
    routeConfirmed: false,
    chatRouteSignature: null,
    chatMessages: [],
    lastActivityAt: Date.now(),
  };
}

export function loadTemporarySession() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return { session: createEmptySession(), expired: false };
    }

    const parsed = JSON.parse(raw);
    const now = Date.now();
    const isExpired =
      typeof parsed?.lastActivityAt === 'number' &&
      now - parsed.lastActivityAt >= INACTIVITY_LIMIT_MS;

    if (isExpired) {
      clearTemporarySession();
      return { session: createEmptySession(), expired: true };
    }

    const routeData = {
      ...INITIAL_ROUTE_STATE,
      ...(parsed?.routeData || {}),
    };
    const routeConfirmed = Boolean(parsed?.routeConfirmed);
    const hasCompleteRoute =
      Boolean(routeData.primaryNationality) &&
      (routeData.hasSecondNationality !== 'yes' ||
        Boolean(routeData.secondNationality)) &&
      isValidRoute(routeData.originCountry, routeData.destinationCountry);

    const validScreens = [
      'welcome',
      'routeSelection',
      'routeConfirmation',
      'chat',
    ];
    let screen = validScreens.includes(parsed?.screen)
      ? parsed.screen
      : 'welcome';

    if (screen === 'chat' && (!routeConfirmed || !hasCompleteRoute)) {
      screen = 'welcome';
    }

    return {
      session: {
        screen,
        routeData,
        routeConfirmed,
        chatRouteSignature:
          typeof parsed?.chatRouteSignature === 'string'
            ? parsed.chatRouteSignature
            : null,
        chatMessages: Array.isArray(parsed?.chatMessages)
          ? parsed.chatMessages
          : [],
        lastActivityAt: now,
      },
      expired: false,
    };
  } catch {
    clearTemporarySession();
    return { session: createEmptySession(), expired: false };
  }
}

export function saveTemporarySession(session) {
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignorar errores de almacenamiento temporal sin exponer detalles técnicos.
  }
}

export function clearTemporarySession() {
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignorar errores al limpiar la sesión temporal.
  }
}
