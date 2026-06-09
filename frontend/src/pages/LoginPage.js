import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 relative z-10">
      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <div className="glass rounded-3xl p-10 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl font-black mb-2 text-white tracking-tighter italic">
              LOG<span className="text-blue-500">IN</span>
            </h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-10">
              Access your learning track
            </p>
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-6 py-4 rounded-2xl mb-8 flex items-center gap-3 glass animate-in slide-in-from-top-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                <span className="text-xs font-bold uppercase tracking-tight">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                  Email Architecture
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500 transition-all font-medium"
                  placeholder="name@domain.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                  Security Key
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-blue-500 transition-all font-medium"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-500 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest italic transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? 'Decrypting Access...' : 'Authenticate'}
              </button>
            </form>

            <div className="mt-10 flex flex-col items-center gap-4">
              <span className="text-gray-600 text-[10px] font-bold uppercase tracking-widest hover:text-gray-400 cursor-pointer transition">
                Lost access? Recovery protocols
              </span>
              
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
              
              <p className="text-gray-500 text-xs font-bold uppercase tracking-tight">
                New user?{' '}
                <Link to="/register" className="text-blue-500 hover:text-blue-400 italic underline decoration-blue-500/30 underline-offset-4">
                  Create identity
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
