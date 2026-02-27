const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const DEMO_EMAIL = 'test@wastewise.ai';
const DEMO_PASSWORD = '123456';
const DEMO_ORG = 'Urban Dine Group';

const getToken = () => localStorage.getItem('ww_access_token');
const setToken = (token) => localStorage.setItem('ww_access_token', token);

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    ...(options.headers || {}),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function ensureSession() {
  if (getToken()) return getToken();

  try {
    const login = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
    });
    setToken(login.accessToken);
    return login.accessToken;
  } catch {
    await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
        organizationName: DEMO_ORG,
      }),
    });

    const login = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
    });
    setToken(login.accessToken);
    return login.accessToken;
  }
}

export const api = {
  health: () => request('/health'),
  branches: () => request('/branches'),
  dashboard: () => request('/analytics/dashboard'),
  alerts: (branchId) => request(`/alerts${branchId ? `?branchId=${branchId}` : ''}`),
  uploadHistory: () => request('/uploads/history'),
  runForecast: (branchId) =>
    request('/forecast/run', {
      method: 'POST',
      body: JSON.stringify({ branchId }),
    }),
  uploadSalesCsv: (file, branchId) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('branchId', branchId);

    return request('/uploads/sales', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  },
};
