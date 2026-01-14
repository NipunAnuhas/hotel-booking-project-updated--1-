import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import { useAuth } from './context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      
      if (isLogin) {
        // Login
        await login({ email, password });
        navigate('/');
      } else {
        // Register
        if (!name) {
          setError('Please enter your name');
          return;
        }
        await register({ 
          name, 
          email, 
          password,
          phone 
        });
        navigate('/');
      }
    } catch (err) {
      setError(err.message || err || 'Authentication failed');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    //  Added 'pt-24' here to push the content down below the navbar
    <div className="bg-[#FDECE8] min-h-screen font-sans text-[#4A3427] flex items-center justify-center p-6 pt-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 
            className="text-5xl font-serif font-bold tracking-tighter mb-4 cursor-pointer"
            onClick={() => navigate('/')}
          >
            {/*Updated name to FinoraReach */}
            FinoraReach
          </h1>
          <p className="text-gray-500 font-medium">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>

        <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-white">
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl font-bold transition ${
                isLogin 
                  ? 'bg-[#4A3427] text-white' 
                  : 'bg-[#FDECE8]/40 text-gray-400'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl font-bold transition ${
                !isLogin 
                  ? 'bg-[#4A3427] text-white' 
                  : 'bg-[#FDECE8]/40 text-gray-400'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#4A3427] transition"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#4A3427] transition"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#4A3427] transition"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl pl-12 pr-12 py-3 outline-none focus:border-[#4A3427] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#4A3427] transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4A3427] text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-sm text-gray-400 hover:text-[#4A3427] transition font-bold"
            >
              Continue as Guest →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;