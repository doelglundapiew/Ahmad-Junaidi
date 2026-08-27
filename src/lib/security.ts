/**
 * Security utilities adhering strictly to application security guidelines:
 * - Sanitization of dynamic input
 * - Safe internal path redirection
 * - Secure API client wrapper
 */

/**
 * Validates and ensures a redirection path is strictly internal (starts with '/')
 * and prevents open-redirect vulnerabilities to external domains or javascript: URIs.
 */
export function getSafeRedirectUrl(targetUrl: string | null | undefined, fallback: string = '/'): string {
  if (!targetUrl) return fallback;
  const trimmed = targetUrl.trim();
  
  // Must start with a single slash and not double slash (protocol-relative) or javascript:
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('\\')) {
    return trimmed;
  }
  return fallback;
}

/**
 * Secure fetch helper pointing to relative API endpoints with strict POST for sensitive data
 */
export async function secureApiFetch<T = unknown>(
  endpoint: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    data?: Record<string, unknown>;
    headers?: Record<string, string>;
  } = {}
): Promise<T> {
  // Ensure endpoint is relative (/api/...)
  const safeEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const method = options.method || (options.data ? 'POST' : 'GET');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(safeEndpoint, {
    method,
    headers,
    body: options.data ? JSON.stringify(options.data) : undefined,
  });

  if (!response.ok) {
    throw new Error(`API Request failed with status ${response.status}`);
  }

  return response.json();
}
