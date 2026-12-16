const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

/**
 * Turns what was typed into a link's URL into a safe href.
 *
 * A URL without a scheme gets `https://`. A colon followed by a digit is read as a port, not a
 * scheme, so `localhost:3000` counts as having none.
 *
 * @param value - The URL as typed.
 * @returns The href, or `null` if it is empty, malformed or uses a protocol other than http, https,
 * mailto or tel.
 */
export const normalizeUrl = (value: string): string | null => {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const href = /^[a-z][a-z\d+.-]*:(?!\d)/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return ALLOWED_PROTOCOLS.includes(new URL(href).protocol) ? href : null;
  } catch {
    return null;
  }
};
