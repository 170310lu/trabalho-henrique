const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

async function request(path, { token, ...options } = {}) {
  const headers = { Accept: 'application/json', ...options.headers };
  if (options.body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o backend está em execução.');
  }

  if (response.status === 204) return null;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || payload.message || 'Não foi possível concluir a solicitação.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const api = {
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  listTasks: (token) => request('/tasks', { token }),
  createTask: (token, data) => request('/tasks', { token, method: 'POST', body: JSON.stringify(data) }),
  updateTask: (token, id, data) => request(`/tasks/${id}`, { token, method: 'PUT', body: JSON.stringify(data) }),
  deleteTask: (token, id) => request(`/tasks/${id}`, { token, method: 'DELETE' }),
};
