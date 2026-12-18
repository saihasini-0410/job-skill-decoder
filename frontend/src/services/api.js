const rawBase = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const API_BASE = rawBase
  ? rawBase.endsWith('/api')
    ? rawBase
    : `${rawBase}/api`
  : '/api';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errorBody = await response.json();
      if (typeof errorBody?.detail === 'string') {
        message = errorBody.detail;
      } else if (Array.isArray(errorBody?.detail) && errorBody.detail[0]?.msg) {
        message = errorBody.detail[0].msg;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message);
  }

  return response.json();
}

export function fetchHealth() {
  return requestJson('/health');
}

export function fetchSampleJob() {
  return requestJson('/sample-job');
}

export function analyzeJobPosting(payload) {
  return requestJson('/analyze', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function refineLearningRoadmap(payload) {
  return requestJson('/roadmap', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
