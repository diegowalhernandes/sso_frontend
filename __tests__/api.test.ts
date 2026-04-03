import { api } from '@/lib/api';

describe('API client', () => {
  it('has correct baseURL', () => {
    expect(api.defaults.baseURL).toBe('http://localhost:8000');
  });

  it('has request interceptor for authorization header', () => {
    expect(api.interceptors.request.handlers.length).toBeGreaterThan(0);
  });
});
