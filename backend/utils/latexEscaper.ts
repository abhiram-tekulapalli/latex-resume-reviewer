/**
 * @file backend/utils/latexEscaper.ts
 * @description Utility for escaping LaTeX special characters to ensure valid, safe compilation.
 */

/**
 * Escapes special LaTeX characters in a raw text string.
 * Prevents LaTeX markup breakages and injection attempts.
 */
export function escapeLatex(text: string | null | undefined): string {
  if (text === null || text === undefined) return '';
  if (typeof text !== 'string') return String(text);

  return text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

/**
 * Recursively escapes all string properties inside a data object.
 */
export function sanitizeObjectForLatex<T>(data: T): T {
  if (typeof data === 'string') {
    return escapeLatex(data) as unknown as T;
  }
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeObjectForLatex(item)) as unknown as T;
  }
  if (data !== null && typeof data === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      result[key] = sanitizeObjectForLatex(value);
    }
    return result as T;
  }
  return data;
}
