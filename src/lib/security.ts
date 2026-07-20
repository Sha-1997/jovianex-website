import sanitizeHtml from "sanitize-html";

// Sanitize HTML content to prevent XSS
export function sanitizeEmailBody(value: string): string {
  return sanitizeHtml(value, {
    allowedTags: [], // Remove all HTML tags
    allowedAttributes: {},
  }).trim();
}

// Remove CRLF characters to prevent Email Header Injection
export function sanitizeEmailHeader(value: string): string {
  return value.replace(/[\r\n]/g, "").trim();
}
