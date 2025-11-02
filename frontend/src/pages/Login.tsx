import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosInstance';
import { authUtils } from '../utils/auth';
import type { LoginCredentials, LoginResponse } from '../types/auth.type';
import { Package } from 'lucide-react';

export default function Login() {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post<LoginResponse>('/auth/login', credentials);
      
      const { token, user } = response.data.data;
      
      authUtils.login(token, user);
      navigate('/');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login gagal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: 'var(--color-base-light)' }}
    >
      <style>{`
        .input-field:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(31, 111, 80, 0.1);
        }
      `}</style>

      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Package className="w-8 h-8" style={{ color: 'var(--color-text-invert)' }} />
          </div>
          <h1 
            className="text-3xl font-bold mb-2"
            style={{ color: 'var(--color-text-main)' }}
          >
            Kusuriya
          </h1>
          <p className="text-gray-600">Sistem Manajemen Obat RS UMMI</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text-main)' }}
          >
            Login
          </h2>

          {error && (
            <div 
              className="mb-4 p-3 rounded-lg text-sm"
              style={{ backgroundColor: 'var(--color-accent)20', color: 'var(--color-accent)' }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label 
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--color-text-main)' }}
              >
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="input-field w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
                disabled={loading}
              />
            </div>

            <div className="mb-6">
              <label 
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--color-text-main)' }}
              >
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="input-field w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-medium text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              {loading ? 'Loading...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Credentials:</p>
            <p className="mt-1">Admin: <span className="font-semibold">admin</span> / <span className="font-semibold">admin123</span></p>
            <p>Staff: <span className="font-semibold">staff</span> / <span className="font-semibold">staff123</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}