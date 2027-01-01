const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Reusable fetch wrapper that sends HttpOnly cookies (credentials: 'include')
 * and throws a readable Error when the server responds with a non-2xx status.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export const authApi = {
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  getMe: () => request('/auth/me'),
};

export const userApi = {
  getProfile: () => request('/users/profile'),
  updateProfile: (payload) =>
    request('/users/profile', { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteAccount: () => request('/users/profile', { method: 'DELETE' }),
  getSavedOutfits: () => request('/users/outfits'),
  saveOutfit: (payload) =>
    request('/users/outfits', { method: 'POST', body: JSON.stringify(payload) }),
  removeSavedOutfit: (outfitId) =>
    request(`/users/outfits/${outfitId}`, { method: 'DELETE' }),
};
