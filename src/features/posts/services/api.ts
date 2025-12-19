export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com';
export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message?: string
  ) {
    super(message || `API Error: ${status} ${statusText}`);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit & { noCache?: boolean }
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const { noCache, ...fetchOptions } = options || {};
  
  const config: RequestInit & { cache?: RequestCache } = {
    headers: {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    },
    cache: noCache ? 'no-cache' : 'default',
    ...fetchOptions,
  };

  try {
    const response = await fetch(url, config);

    if (response.status === 304) {
      try {
        const text = await response.text();
        if (text && text.trim()) {
          const parsed = JSON.parse(text);
          if (parsed !== null && parsed !== undefined) {
            return parsed;
          }
        }
      } catch {
      }
      throw new ApiError(
        304,
        'Not Modified',
        'Cached response with empty or invalid body'
      );
    }

    if (!response.ok) {
      throw new ApiError(
        response.status,
        response.statusText,
        `Failed to fetch ${endpoint}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    throw new Error(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export const apiService = {
  getPosts: (noCache?: boolean): Promise<Post[]> => {
    return fetchApi<Post[]>('/posts', { noCache });
  },

  getPost: (id: number): Promise<Post> => {
    return fetchApi<Post>(`/posts/${id}`);
  },

  getUsers: (): Promise<User[]> => {
    return fetchApi<User[]>('/users');
  },

  getUser: (id: number): Promise<User> => {
    return fetchApi<User>(`/users/${id}`);
  },
};

