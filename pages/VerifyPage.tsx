
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const VerifyPage: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const email = localStorage.getItem('pendingEmail') || 'your student email';

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      localStorage.setItem('isVerified', 'true');
      setIsLoading(false);
      navigate('/dashboard');
      window.location.reload(); // Refresh to update protected route logic in App.tsx
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar isAuthenticated={false} />
      
      <main className="flex-grow flex items-center justify-center p-6 bg-gray-50/50">
        <div className="w-full max-w-lg text-center space-y-10">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-purple-100 text-[#7C3AED] rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-inner rotate-3">
              ✉️
            </div>
            <h1 className="text-4xl font-black text-[#1F2937]">Check your inbox!</h1>
            <p className="text-xl text-gray-500 font-medium max-w-md mx-auto">
              We've sent a 6-digit verification code to <span className="text-[#7C3AED] font-bold">{email}</span>.
            </p>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 space-y-8">
            <div className="flex justify-center gap-3 md:gap-4">
              {code.map((digit, idx) => (
                <input
                  key={idx}
                  id={`code-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  className="w-12 h-16 md:w-16 md:h-20 text-center text-3xl font-black text-[#7C3AED] bg-gray-50 border-2 border-transparent focus:border-[#7C3AED] rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-50 transition-all"
                />
              ))}
            </div>

            <button
              onClick={handleVerify}
              disabled={isLoading || code.some(d => !d)}
              className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all flex items-center justify-center gap-2 ${
                isLoading || code.some(d => !d)
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-[#1E3A8A] text-white hover:bg-[#254ab3] hover:-translate-y-1'
              }`}
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </button>
            
            <p className="text-gray-400 text-sm font-medium">
              Didn't receive a code? <button className="text-[#7C3AED] font-bold hover:underline">Resend email</button>
            </p>
          </div>

          <button 
            onClick={() => navigate('/auth')}
            className="text-gray-400 font-bold hover:text-gray-600 transition-colors"
          >
            ← Back to email entry
          </button>
        </div>
      </main>
    </div>
  );
};

export default VerifyPage;
