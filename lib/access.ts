import accessMap from "../access.json";

/** The only page in this version. Listed in access.json to grant it. */
export const HOME_PAGE = "home";

type AccessMap = Record<string, string[]>;

const access = accessMap as AccessMap;

export function knownEmails(): string[] {
  return Object.keys(access);
}

export function isKnownEmail(email: string): boolean {
  return Object.prototype.hasOwnProperty.call(access, email);
}

export function pagesFor(email: string | null): readonly string[] {
  if (!email || !isKnownEmail(email)) return [];
  const pages = access[email];
  return Array.isArray(pages) ? pages : [];
}
