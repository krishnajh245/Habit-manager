const API_BASE_URL = 'http://localhost:8000/api';

export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
};

export const setAuthData = (data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user', JSON.stringify(data.user));
    if (data.is_guest) {
      localStorage.setItem('is_guest', 'true');
    }
  }
};

export const clearAuthData = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    localStorage.removeItem('is_guest');
  }
};

const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers = new Headers(options.headers || {});
  
  headers.append('Content-Type', 'application/json');
  if (token) {
    headers.append('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    clearAuthData();
    throw new Error('Unauthorized');
  }

  return response;
};

export const api = {
  login: async (credentials: any) => {
    const payload = {
      ...credentials,
      username: credentials.username || credentials.email,
    };

    const res = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => null);
      throw new Error(err?.detail || err?.non_field_errors?.join(', ') || 'Login failed');
    }

    return res.json();
  },
  
  register: async (credentials: any) => {
    const res = await fetch(`${API_BASE_URL}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    if (!res.ok) throw new Error('Registration failed');
    return res.json();
  },
  
  guestLogin: async () => {
    const res = await fetch(`${API_BASE_URL}/auth/guest/`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Guest login failed');
    return res.json();
  },

  getHabits: async () => {
    const res = await fetchWithAuth('/habits/');
    if (!res.ok) throw new Error('Failed to fetch habits');
    return res.json();
  },

  createHabit: async (data: { name: string }) => {
    const res = await fetchWithAuth('/habits/', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create habit');
    return res.json();
  },

  updateHabit: async (id: number, data: { name: string }) => {
    const res = await fetchWithAuth(`/habits/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update habit');
    return res.json();
  },

  deleteHabit: async (id: number) => {
    const res = await fetchWithAuth(`/habits/${id}/`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete habit');
    return true;
  },

  completeHabit: async (id: number) => {
    const res = await fetchWithAuth(`/habits/${id}/complete/`, {
      method: 'POST'
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to complete habit');
    }
    return res.json();
  }
};
