import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      const result = await login(email, password);

      if (result.success) {
        navigate('/posts');
      } else {
        setError(result.message);
      }

    } catch (err) {
      console.error('Login error:', err);
      setError(
        err.message ||
        'Terjadi kesalahan saat login. Pastikan server sudah berjalan.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col">

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">

        <a
          href="#"
          className="flex items-center mb-8 text-2xl font-semibold text-gray-900"
        >
          Blog Posts
        </a>

        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200 p-8">

          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Sign in to your account
          </h1>

          {error && (
            <div
              className="mb-6 p-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200"
              role="alert"
            >
              {error}
            </div>
          )}

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >

            <div>

              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Your email
              </label>

              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full text-black-700 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg"
                placeholder="name@company.com"
                required
              />

            </div>

            <div>

              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Password
              </label>

              <input
                type="password"
                name="password"
                id="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg"
                required
              />

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Login;