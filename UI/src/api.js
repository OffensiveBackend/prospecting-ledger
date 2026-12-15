const API_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

function getApiUrl() {
  if (!API_URL) {
    throw new ApiError(
      'The API URL is not configured. Set REACT_APP_API_URL.',
      0,
    );
  }

  return API_URL;
}

function extractErrorMessage(body, status) {
  if (typeof body === 'object' && body !== null && body.detail !== undefined) {
    if (typeof body.detail === 'string') {
      return body.detail;
    }
    if (Array.isArray(body.detail)) {
      const messages = body.detail
        .map((item) => {
          if (typeof item === 'string') {
            return item;
          }
          if (item && typeof item === 'object' && item.msg) {
            const loc = Array.isArray(item.loc)
              ? item.loc.filter((part) => part !== 'body').join('.')
              : '';
            return loc ? `${loc}: ${item.msg}` : item.msg;
          }
          return '';
        })
        .filter(Boolean);
      if (messages.length > 0) {
        return messages.join('; ');
      }
    }
    return JSON.stringify(body.detail);
  }

  if (typeof body === 'string' && body.trim()) {
    return body;
  }

  return `Request failed with status ${status}.`;
}

async function parseResponse(response) {
  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(body, response.status),
      response.status,
      body,
    );
  }

  return body;
}

async function request(path, user, options = {}) {
  if (!user) {
    throw new ApiError('Sign in to continue.', 401);
  }

  const token = await user.getIdToken();
  const headers = new Headers(options.headers || {});
  headers.set('Authorization', `Bearer ${token}`);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${getApiUrl()}${path}`, {
    ...options,
    headers,
  });

  return parseResponse(response);
}

export function listProspects(user, filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      params.set(key, String(value));
    }
  });

  const query = params.toString();
  return request(`/prospects${query ? `?${query}` : ''}`, user);
}

export function createProspect(user, payload) {
  return request('/prospects', user, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateProspect(user, prospectId, payload) {
  return request(`/prospects/${prospectId}`, user, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteProspect(user, prospectId) {
  return request(`/prospects/${prospectId}`, user, {
    method: 'DELETE',
  });
}

export function listCustomFields(user, includeInactive = false) {
  const query = includeInactive ? '?include_inactive=true' : '';
  return request(`/fields${query}`, user);
}

export function createCustomField(user, payload) {
  return request('/fields', user, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateCustomField(user, fieldId, payload) {
  return request(`/fields/${fieldId}`, user, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deactivateCustomField(user, fieldId) {
  return request(`/fields/${fieldId}`, user, {
    method: 'DELETE',
  });
}

export async function downloadProspectsCsv(user) {
  if (!user) {
    throw new ApiError('Sign in to continue.', 401);
  }

  const token = await user.getIdToken();
  const response = await fetch(`${getApiUrl()}/prospects/export.csv`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const contentType = response.headers.get('content-type') || '';
    const body = contentType.includes('application/json')
      ? await response.json()
      : await response.text();
    throw new ApiError(
      extractErrorMessage(body, response.status),
      response.status,
      body,
    );
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'prospects.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}