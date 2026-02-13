/**
 * API Client wrapper for Equator backend
 * Handles fetch calls, auth headers, and error handling
 */

class APIError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = 'APIError';
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `/api${endpoint}`;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new APIError(
      response.status,
      data?.error || `Request failed with status ${response.status}`,
      data
    );
  }

  return response.json();
}

export const api = {
  // Products
  products: {
    list: () => request<{ products: unknown[] }>('/products'),
    create: (data: Record<string, unknown>) =>
      request('/products', { method: 'POST', body: JSON.stringify(data) }),
  },

  // Campaigns
  campaigns: {
    list: () => request<{ campaigns: unknown[] }>('/campaigns'),
    create: (data: Record<string, unknown>) =>
      request('/campaigns', { method: 'POST', body: JSON.stringify(data) }),
  },

  // Conversations
  conversations: {
    list: () => request<{ conversations: unknown[] }>('/conversations'),
    create: (data: Record<string, unknown>) =>
      request('/conversations', { method: 'POST', body: JSON.stringify(data) }),
    sendMessage: (conversationId: string, data: Record<string, unknown>) =>
      request(`/conversations/${conversationId}/messages`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  // Creators
  creators: {
    matches: (params?: Record<string, string>) => {
      const query = params ? `?${new URLSearchParams(params)}` : '';
      return request<{ matches: unknown[] }>(`/creators/matches${query}`);
    },
  },

  // Auth
  auth: {
    login: (email: string, password: string) =>
      request<{ user: unknown; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
    register: (data: Record<string, unknown>) =>
      request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  },
};

export { APIError };
