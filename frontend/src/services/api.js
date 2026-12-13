/**
 * Backend API client for Bipin.dev.
 *
 * Uses `/api` by default so Vite's dev proxy routes requests directly to the
 * FastAPI backend (`http://127.0.0.1:8000`). In production, configure
 * `VITE_API_BASE_URL` in your hosting dashboard (never store secret keys here!).
 */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/$/, '');

const DEFAULT_TIMEOUT_MS = 25000;

/**
 * Shared fetch wrapper adding timeout protection and readable error parsing.
 */
async function requestJson(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });

    const isJson = response.headers
      .get('content-type')
      ?.includes('application/json');
    const data = isJson ? await response.json() : null;

    if (!response.ok) {
      // Extract clean Pydantic/FastAPI error detail when available
      const detail = Array.isArray(data?.detail)
        ? data.detail.map((err) => err.msg).join(' ')
        : data?.detail;

      if (!detail && response.status === 404) {
        throw new Error(
          'Contact API route (/api/contact) was not found. On Vercel, ensure Root Directory is set to "frontend" so frontend/api/contact.js deploys.'
        );
      }

      if (!detail && (response.status === 502 || response.status === 504)) {
        throw new Error(
          'Backend email server on port 8000 is not responding. Ensure FastAPI (uvicorn) is running and try again.'
        );
      }

      throw new Error(
        detail || `Server responded with status ${response.status}.`
      );
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again in a moment.');
    }
    if (error instanceof TypeError) {
      throw new Error(
        'Cannot connect to the FastAPI backend. Please verify the backend server is running on port 8000.'
      );
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export function submitContactForm(formData) {
  return requestJson('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}
