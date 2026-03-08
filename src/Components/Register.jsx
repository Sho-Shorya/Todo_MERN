import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../Context/authContext.jsx';
import { Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock } from 'lucide-react';
import Navigation from './Navigation.jsx';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await API.post('/auth/register', form);
      const res = await API.post('/auth/login', { email: form.email, password: form.password });
      login(res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <Navigation/>
      <div className='flex items-center justify-center px-4 py-12'>
        <div className='max-w-md w-full bg-white rounded-lg shadow-lg overflow-hidden'>
          <div className='bg-indigo-600 p-6 text-center'>
            <UserPlus className='w-12 h-12 text-white mx-auto mb-2' />
            <h2 className='text-2xl font-bold text-white'>Create Account</h2>
            <p className='text-indigo-100'>Join us and start organizing</p>
          </div>
          <div className='p-8'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Full Name</label>
                <div className='relative'>
                  <User className='w-5 h-5 text-gray-400 absolute left-3 top-3' />
                  <input
                    type="text"
                    className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    placeholder="Enter your full name"
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Email</label>
                <div className='relative'>
                  <Mail className='w-5 h-5 text-gray-400 absolute left-3 top-3' />
                  <input
                    type="email"
                    className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    placeholder="Enter your email"
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Password</label>
                <div className='relative'>
                  <Lock className='w-5 h-5 text-gray-400 absolute left-3 top-3' />
                  <input
                    type="password"
                    className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    placeholder="Create a password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className='w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium'
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
            <div className='mt-6 text-center'>
              <p className='text-gray-600'>
                Already have an account?{' '}
                <Link to='/login' className='text-indigo-600 hover:text-indigo-800 font-medium'>
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;