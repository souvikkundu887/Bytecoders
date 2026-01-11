import React, { useState } from 'react';
import { Brain, Eye, EyeOff } from 'lucide-react';
import QuickLoginButtons from './QuickLoginButtons';

const LoginForm = ({ onLogin, onQuickLogin }) => {
  const [authMode, setAuthMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password, authMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4">
              <Brain size={40} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">LearnVerse</h1>
            <p className="text-gray-300">Interactive Learning Platform</p>
          </div>

          <div className="flex gap-2 mb-6">
            <button 
              onClick={() => setAuthMode('login')} 
              className={`flex-1 py-2 rounded-lg font-medium ${authMode === 'login' ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-300'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setAuthMode('signup')} 
              className={`flex-1 py-2 rounded-lg font-medium ${authMode === 'signup' ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-300'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2 text-sm">Username</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" 
                placeholder="Enter username" 
              />
            </div>
            
            <div>
              <label className="block text-gray-300 mb-2 text-sm">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" 
                  placeholder="Enter password" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            
            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700"
            >
              {authMode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          <QuickLoginButtons onQuickLogin={onQuickLogin} />

          <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
            <p className="text-xs text-yellow-200 text-center">Enter ANY username/password or use quick login</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;