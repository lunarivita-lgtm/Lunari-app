import Constants from 'expo-constants';

const BACKEND_URL = Constants.expoConfig?.extra?.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8001';

export interface User {
  user_id: string;
  email: string;
  name: string;
  picture?: string;
  nome?: string;
  cognome?: string;
  data_nascita?: string;
  created_at: string;
}

export interface Revelation {
  revelation_id: string;
  user_id: string;
  text: string;
  revelation_type: string;
  card_style: string;
  timestamp: string;
  revealed: boolean;
  seasonal: boolean;
}

export interface UserProfile {
  nome: string;
  cognome: string;
  data_nascita: string;
}

class ApiService {
  private baseUrl: string;
  private sessionToken: string | null = null;

  constructor() {
    this.baseUrl = BACKEND_URL;
  }

  setSessionToken(token: string) {
    this.sessionToken = token;
  }

  clearSessionToken() {
    this.sessionToken = null;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    if (this.sessionToken) {
      headers['Authorization'] = `Bearer ${this.sessionToken}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Errore sconosciuto' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async googleCallback(sessionId: string) {
    return this.request('/api/auth/google-callback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ session_id: sessionId }),
    });
  }

  async getMe(): Promise<User> {
    return this.request('/api/auth/me');
  }

  async logout() {
    return this.request('/api/auth/logout', { method: 'POST' });
  }

  // Profile
  async updateProfile(profile: UserProfile): Promise<User> {
    return this.request('/api/users/profile', {
      method: 'POST',
      body: JSON.stringify(profile),
    });
  }

  async getProfile(): Promise<User> {
    return this.request('/api/users/profile');
  }

  // Revelations
  async generateRevelation(): Promise<Revelation> {
    return this.request('/api/revelations/generate', { method: 'POST' });
  }

  async getRevelationHistory(): Promise<Revelation[]> {
    return this.request('/api/revelations/history');
  }

  async markRevelationRevealed(revelationId: string) {
    return this.request(`/api/revelations/${revelationId}/reveal`, { method: 'POST' });
  }

  async getTodayRevelation(): Promise<Revelation | null> {
    return this.request('/api/revelations/today');
  }
}

export const api = new ApiService();
