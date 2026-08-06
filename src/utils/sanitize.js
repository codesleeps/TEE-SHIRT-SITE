/**
 * Input Sanitization Utility for Plain OL T
 * Prevents XSS (Cross-Site Scripting), SQL Injections, and Malicious Code Injections
 */

export function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    // Strip HTML & Script tags
    .replace(/<[^>]*>?/gm, '')
    // Remove potential XSS script injection keywords
    .replace(/javascript:/gi, '')
    .replace(/onload=/gi, '')
    .replace(/onerror=/gi, '')
    // Strip dangerous SQL Injection control patterns
    .replace(/('|--|;|\/\*|\*\/)/g, '')
    .replace(/union\s+select/gi, '')
    .replace(/drop\s+table/gi, '')
    .replace(/delete\s+from/gi, '')
    .trim();
}

export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
