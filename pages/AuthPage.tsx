
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.endsWith('.edu')) {
      setError('Please use a valid university (.edu) email address.');
      return;
    }

    setIsLoading(true);
    // Simulate sending verification email
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('pendingEmail', email);
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/verify');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar isAuthenticated={false} />
      
      <main className="flex-grow flex items-center justify-center p-6 bg-gray-50/50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-purple-100 p-10 border border-gray-100">
            <div className="text-center mb-10 space-y-2">
              <h1 className="text-3xl font-black text-[#1F2937]">Verify your status</h1>
              <p className="text-gray-500 font-medium">To keep CampusVerse safe, we only allow students with verified .edu emails.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
                  University Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className={`w-full px-6 py-4 bg-gray-50 border-2 rounded-2xl focus:outline-none transition-all text-lg ${
                      error ? 'border-red-100 bg-red-50 text-red-600' : 'border-transparent focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-50'
                    }`}
                  />
                  {error && (
                    <p className="mt-2 text-sm text-red-500 font-bold flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                      {error}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !email}
                className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all flex items-center justify-center gap-2 ${
                  isLoading || !email
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9] hover:-translate-y-1 active:scale-95'
                }`}
              >
                {isLoading ? (
                  <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  'Send Verification Link'
                )}
              </button>
            </form>
          </div>
          
          <p className="mt-8 text-center text-xs text-gray-400 font-medium px-6">
            By continuing, you agree to the CampusVerse Community Guidelines. We never share your email with third parties or link it to your anonymous posts.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AuthPage;
