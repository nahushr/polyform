/**
 * Country, state, and city lookup helpers backed by local JSON datasets
 * stored directly in `src/data/` (no runtime `country-state-city` dependency).
 */
import countriesData from "../data/countries-with-flags.json";
import countryStatesData from "../data/country-states-map.json";
import countryStateCitiesData from "../data/country-state-cities-map.json";

export interface StateCityMap {
  [state: string]: string[];
}

/** Countries currently enabled as operational/fulfillment choices. */
export const OPERATIONAL_COUNTRIES = ["India", "United States"] as const;
export type OperationalCountry = (typeof OPERATIONAL_COUNTRIES)[number];

type CountryRecord = {
  name: string;
  isoCode: string;
  currency?: string;
  flag?: string;
  phonecode?: string;
};

type StateRecord = {
  isoCode: string;
  name: string;
};

const countries = countriesData as CountryRecord[];
const statesByCountryName = countryStatesData as Record<string, StateRecord[]>;
const citiesByCountryAndState = countryStateCitiesData as Record<string, Record<string, string[]>>;

const countryByName = new Map(
  countries.map((country) => [country.name.trim().toLowerCase(), country]),
);

const getStatesForCountryRecord = (country?: CountryRecord): StateRecord[] =>
  country ? statesByCountryName[country.name] ?? [] : [];

export const normalizeCountryName = (country?: string): string => {
  const value = country?.trim();
  if (!value) return "";

  const alias: Record<string, string> = {
    us: "United States",
    usa: "United States",
    "united states of america": "United States",
    in: "India",
    ind: "India",
    ca: "Canada",
    can: "Canada",
    gb: "United Kingdom",
    gbr: "United Kingdom",
    uk: "United Kingdom",
  };

  return alias[value.toLowerCase()] ?? value;
};

export const findCountry = (country?: string): CountryRecord | undefined => {
  const normalized = normalizeCountryName(country);
  return (
    countryByName.get(normalized.toLowerCase()) ||
    countries.find(
      (c) =>
        c.isoCode.toLowerCase() === normalized.toLowerCase() ||
        c.name.toLowerCase() === normalized.toLowerCase(),
    )
  );
};

/** Returns every country in the source dataset, sorted by display name. */
export const getAllCountries = (): string[] =>
  countries.map((country) => country.name).sort((a, b) => a.localeCompare(b));

/** Returns the source ISO-3166 country code for a display name or alias. */
export const getCountryCode = (country?: string): string | undefined =>
  findCountry(country)?.isoCode;

/** Returns the dataset's subdivision code for a state/province name. */
export const getStateCode = (
  state?: string,
  country?: string,
): string | undefined => {
  if (!state?.trim()) return undefined;
  const target = state.trim().toLowerCase();

  const countryRecords = country
    ? [findCountry(country)].filter((c): c is CountryRecord => Boolean(c))
    : countries;
  for (const countryRecord of countryRecords) {
    const matchingState = getStatesForCountryRecord(countryRecord).find(
      (candidate) =>
        candidate.name.toLowerCase() === target ||
        candidate.isoCode.toLowerCase() === target,
    );
    if (matchingState?.isoCode) return matchingState.isoCode;
  }
  return undefined;
};

/** Resolve a subdivision name or ISO subdivision code to its display name. */
export const getStateName = (state?: string, country?: string): string | undefined => {
  const countryRecord = findCountry(country);
  if (!countryRecord || !state?.trim()) return undefined;
  const value = state.trim().toLowerCase();
  return getStatesForCountryRecord(countryRecord).find(
    (candidate) => candidate.name.toLowerCase() === value || candidate.isoCode.toLowerCase() === value,
  )?.name;
};

/** Returns all states/provinces for the selected country. */
export const getStatesByCountry = (country?: string): string[] => {
  const countryRecord = findCountry(country);
  if (!countryRecord) return [];

  return getStatesForCountryRecord(countryRecord)
    .map((state) => state.name)
    .sort((a, b) => a.localeCompare(b));
};

/** Returns all cities for a state in the selected country. */
export const getCitiesByState = (state: string, country?: string): string[] => {
  const countryRecord = findCountry(country);
  if (!countryRecord || !state?.trim()) return [];

  const target = state.trim().toLowerCase();
  const stateRecord = getStatesForCountryRecord(countryRecord).find(
    (candidate) => candidate.name.toLowerCase() === target || candidate.isoCode.toLowerCase() === target,
  );
  if (!stateRecord) return [];

  const cities = citiesByCountryAndState[countryRecord.name]?.[stateRecord.name] ?? [];
  return [...cities].sort((a, b) => a.localeCompare(b));
};

export const getAllStates = (country?: string): string[] => {
  if (country) return getStatesByCountry(country);

  return Array.from(
    new Set(
      countries.flatMap((candidate) => getStatesByCountry(candidate.name)),
    ),
  ).sort((a, b) => a.localeCompare(b));
};

export const stateExists = (state: string, country?: string): boolean =>
  getStatesByCountry(country).some(
    (candidate) => candidate.toLowerCase() === state?.trim().toLowerCase(),
  );

export const cityExistsInState = (
  state: string,
  city: string,
  country?: string,
): boolean =>
  getCitiesByState(state, country).some(
    (candidate) => candidate.toLowerCase() === city?.trim().toLowerCase(),
  );

/** Returns whether the source dataset contains this operational country. */
export const isOperationalCountry = (country?: string): boolean =>
  OPERATIONAL_COUNTRIES.some(
    (candidate) =>
      candidate.toLowerCase() === normalizeCountryName(country).toLowerCase(),
  );

/** Returns the source dataset's currency for a country, when available. */
export const getCurrencyForCountry = (country?: string): string | undefined =>
  findCountry(country)?.currency;

/** Returns operational countries in the canonical display order. */
export const getOperationalCountries = (
  countriesToUse?: string[] | null,
): string[] => {
  const selected = new Set(
    (countriesToUse ?? []).map((country) => normalizeCountryName(country)),
  );

  const enabled = OPERATIONAL_COUNTRIES.filter((country) =>
    selected.has(country),
  );
  return enabled.length > 0 ? [...enabled] : ["United States"];
};

/** Returns the currencies represented by enabled operational countries. */
export const getOperationalCurrencies = (
  countriesToUse?: string[] | null,
): string[] =>
  getOperationalCountries(countriesToUse)
    .map((country) => getCurrencyForCountry(country))
    .filter((currency): currency is string => Boolean(currency));
