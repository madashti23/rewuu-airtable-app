/**
 * Pure helpers for the Rewuu Feedback Forms extension.
 * No Airtable SDK imports here so the logic can be unit-tested with Node.
 */

/**
 * Validate and normalize a Rewuu feedback form link.
 * Only full https URLs are accepted.
 *
 * @param {unknown} input
 * @returns {{ok: boolean, url: string, error: string}}
 */
export function normalizeFormUrl(input) {
  const raw = typeof input === 'string' ? input.trim() : '';
  if (!raw) {
    return {
      ok: false,
      url: '',
      error: 'Paste your Rewuu feedback form link (https://...)',
    };
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch (error) {
    return {
      ok: false,
      url: '',
      error: 'Enter a full link starting with https://',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      ok: false,
      url: '',
      error: 'Enter a full link starting with https://',
    };
  }

  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return {
      ok: false,
      url: '',
      error: 'Enter a full link starting with https://',
    };
  }

  return { ok: true, url: parsed.toString(), error: '' };
}

/**
 * Build the single-field record payload for a logged feedback request.
 *
 * @param {unknown} linkFieldId
 * @param {unknown} formUrl
 * @returns {Object<string, string> | null}
 */
export function buildRequestFields(linkFieldId, formUrl) {
  if (typeof linkFieldId !== 'string' || !linkFieldId) {
    return null;
  }
  const result = normalizeFormUrl(formUrl);
  if (!result.ok) {
    return null;
  }
  return {[linkFieldId]: result.url};
}

/**
 * Short display form of a link for the status line.
 *
 * @param {unknown} formUrl
 * @returns {string}
 */
export function displayLink(formUrl) {
  const result = normalizeFormUrl(formUrl);
  if (!result.ok) {
    return '';
  }
  return result.url;
}
