import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import logo from '../img/image.png';
import { login } from '../services/authApi';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage = ({ onLoginSuccess }: LoginPageProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setError('');

    if (!formData.username.trim()) {
      setError('Masukkan username atau email.');
      return;
    }
    if (!formData.password) {
      setError('Masukkan password.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await login(formData.username, formData.password);
      sessionStorage.setItem('access_token', data.access_token);
      sessionStorage.setItem('pln_energy_monitor_logged_in', 'true');
      onLoginSuccess();
    } catch (err: any) {
      console.error("Login failed", err);
      setError('Username atau password salah. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-600 via-teal-700 to-emerald-800 flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Dynamic Background Glass Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-cyan-400 rounded-full mix-blend-overlay filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-teal-300 rounded-full mix-blend-overlay filter blur-3xl opacity-40"></div>
      
      {/* Header Section */}
      <div className="text-center mb-8 z-10 transition-transform hover:scale-105 duration-500">
        <div className="flex items-center justify-center gap-3 mb-2 bg-white/10 backdrop-blur-md px-8 py-4 rounded-[2rem] border border-white/20 shadow-2xl">
          <img src={logo} alt="PLN Logo" className="h-12 w-auto object-contain drop-shadow-lg" />
          <h1 className="text-3xl font-black text-white tracking-tight drop-shadow-md">
            Energy Monitor<span className="text-cyan-300">.</span>
          </h1>
        </div>
        <p className="text-cyan-50 mt-3 text-sm font-semibold tracking-widest uppercase opacity-90 drop-shadow-sm">
          Executive Analytics Dashboard UP3
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-[400px] bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-8 text-slate-800 border node border-white/50 z-10 relative overflow-hidden">
        {/* Subtle top highlight gradient */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 via-teal-500 to-emerald-500"></div>
        
        <div className="mb-8 text-center pt-2">
          <h2 className="text-2xl font-extrabold text-slate-800">Selamat Datang</h2>
          <p className="text-slate-500 text-sm mt-1.5 font-medium">Silakan masuk menggunakan kredensial pimpinan</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username Input */}
          <div className="space-y-1.5">
            <label className="block text-[11px] text-slate-500 font-bold ml-1 uppercase tracking-wider">Username</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                <User size={18} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Masukkan username Anda"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 rounded-2xl text-sm text-slate-800 placeholder-slate-400 transition-all outline-none font-semibold"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="block text-[11px] text-slate-500 font-bold ml-1 uppercase tracking-wider">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                <Lock size={18} strokeWidth={2.5} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Masukkan kata sandi"
                className="w-full pl-12 pr-12 py-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 rounded-2xl text-sm text-slate-800 placeholder-slate-400 transition-all outline-none font-semibold"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-teal-600 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} strokeWidth={2.5} /> : <Eye size={18} strokeWidth={2.5} />}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="animate-pulse flex items-start gap-2.5 text-sm text-red-600 bg-red-50 border border-red-100 px-4 py-3 rounded-xl mt-4">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
              <p className="font-semibold leading-snug">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full text-white font-bold py-4 rounded-2xl transition-all duration-300 mt-8 shadow-xl flex justify-center items-center group relative overflow-hidden ${
              isLoading 
              ? 'bg-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 hover:shadow-cyan-500/40 hover:-translate-y-1'
            }`}
          >
            {/* Subtle button glare effect */}
            {!isLoading && <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />}
            
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </>
            ) : (
              <span className="flex items-center gap-2 text-[15px] tracking-wide relative z-10">
                Log In
                <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            )}
          </button>
        </form>
      </div>
      
      {/* Footer Branding */}
      <p className="mt-8 text-[11px] text-teal-50/60 font-semibold tracking-wider z-10 uppercase">
        © {new Date().getFullYear()} PT. PLN (Persero) UP3. All rights reserved.
      </p>
    </div>
  );
};

export default LoginPage;
