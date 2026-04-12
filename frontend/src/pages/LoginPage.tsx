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
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">
      
      {/* Header Section */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <img src={logo} alt="PLN Logo" className="h-14 w-auto object-contain" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight mt-4">Energy Monitor UP3</h1>
        <p className="text-gray-500 text-sm mt-1">Sistem Analisis Pelanggan & Tren Pemakaian Listrik</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800">Masuk ke Dasbor</h2>
          <p className="text-gray-500 text-sm mt-1">Gunakan akun admin atau pimpinan Anda.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Username Input */}
          <div className="space-y-1">
            <label className="block text-xs text-gray-600 font-semibold mb-1">USERNAME / EMAIL</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <User size={18} />
              </div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Masukkan username"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm text-gray-800 placeholder-gray-400 transition-colors outline-none"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="block text-xs text-gray-600 font-semibold mb-1">PASSWORD</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Masukkan password"
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm text-gray-800 placeholder-gray-400 transition-colors outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2.5 rounded-lg mt-2 border border-red-100">
              <p>{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full text-white font-medium py-2.5 rounded-lg transition-colors mt-6 flex justify-center items-center ${
              isLoading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </>
            ) : (
              'Log In'
            )}
          </button>
        </form>
      </div>
      
      {/* Footer */}
      <p className="mt-8 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} PT. PLN (Persero) UP3. All rights reserved.
      </p>
    </div>
  );
};

export default LoginPage;
