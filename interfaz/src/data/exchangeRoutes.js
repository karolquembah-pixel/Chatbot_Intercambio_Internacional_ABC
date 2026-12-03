export const COUNTRIES = [
  { code: 'CO' },
  { code: 'BR' },
  { code: 'AR' },
];

export const ALLOWED_ROUTES = [
  { origin: 'CO', destination: 'BR' },
  { origin: 'CO', destination: 'AR' },
  { origin: 'BR', destination: 'CO' },
  { origin: 'BR', destination: 'AR' },
  { origin: 'AR', destination: 'CO' },
  { origin: 'AR', destination: 'BR' },
];

export const INITIAL_ROUTE_STATE = {
  primaryNationality: null,
  hasSecondNationality: null, // 'yes' | 'no' | null
  secondNationality: null,
  originCountry: null,
  destinationCountry: null,
};

export function getAvailableSecondNationalities(primaryNationality) {
  if (!primaryNationality) return [];
  return COUNTRIES.filter((country) => country.code !== primaryNationality);
}

export function getAvailableDestinations(originCountry) {
  if (!originCountry) return [];
  const allowedDestinations = ALLOWED_ROUTES
    .filter((route) => route.origin === originCountry)
    .map((route) => route.destination);
  return COUNTRIES.filter((country) =>
    allowedDestinations.includes(country.code)
  );
}

export function isValidRoute(originCountry, destinationCountry) {
  return ALLOWED_ROUTES.some(
    (route) =>
      route.origin === originCountry &&
      route.destination === destinationCountry
  );
}
