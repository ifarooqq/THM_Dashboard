import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from './store';
import { apiFetch, fetchCsrfToken } from '../../api/client';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuthStore();

  useEffect(() => {
    // Bootstrap CSRF token on mount
    fetchCsrfToken();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await apiFetch<{ 
        user: any; 
        organization: any; 
        permissions: string[]; 
        device_uuid?: string; 
      }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });

      if (response.ok && response.data) {
        if (response.data.device_uuid) {
          localStorage.setItem('device_uuid', response.data.device_uuid);
        }
        
        login(response.data.user, response.data.organization, response.data.permissions);
        navigate('/dashboard/projects', { replace: true });
      } else {
        setError(response.error?.message || 'Login failed');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8FA] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#111B30]">The HemmingWay</h1>
          <p className="text-gray-500 mt-2">Welcome back. Please login to your account.</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-600 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#111B30] focus:ring-[#111B30] outline-none transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#111B30] focus:ring-[#111B30] outline-none transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#111B30] px-4 py-3 text-white font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#111B30] focus:ring-offset-2 disabled:opacity-50 transition-all"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
