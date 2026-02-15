
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem('pendingEmail') || 'student@university.edu';
  
  const handleReset = () => {
    localStorage.clear();
    navigate('/');
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <Navbar />
      
      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
          <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white text-5xl font-black shadow-2xl border-4 border-white">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="text-center md:text-left space-y-2">
            <h1 className="text-4xl font-black text-[#1F2937]">Student#102</h1>
            <p className="text-xl text-gray-400 font-medium">Fully Anonymous Account</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              <span className="px-4 py-1.5 bg-purple-50 text-[#7C3AED] rounded-full text-xs font-bold uppercase tracking-widest border border-purple-100">
                Level 4 Pulse
              </span>
              <span className="px-4 py-1.5 bg-blue-50 text-[#1E3A8A] rounded-full text-xs font-bold uppercase tracking-widest border border-blue-100">
                Trusted Contributor
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm text-center space-y-2">
            <p className="text-4xl font-black text-[#1F2937]">480</p>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Global Karma</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm text-center space-y-2">
            <p className="text-4xl font-black text-[#1F2937]">12</p>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Secret Whispers</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm text-center space-y-2">
            <p className="text-4xl font-black text-[#1F2937]">8</p>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Skills Pooled</p>
          </div>
        </div>

        <div className="space-y-8">
          <section className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#1F2937]">Vault Security</h2>
              <button className="text-sm font-bold text-[#7C3AED] hover:underline">Manage Privacy</button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">University Link</p>
                <div className="flex items-center gap-3 mt-1">
                  <p className="text-lg font-medium text-[#1F2937]">Verified • {email.split('@')[1]}</p>
                </div>
              </div>
              <div className="pt-6 border-t border-gray-50">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Protection Level</p>
                <p className="text-lg font-medium text-green-500 font-black">Maximum (End-to-End)</p>
              </div>
            </div>
          </section>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={handleReset}
              className="w-full sm:w-auto px-10 py-4 bg-red-50 text-red-500 font-black rounded-2xl border border-red-100 hover:bg-red-100 transition-colors"
            >
              Wipe Local Session
            </button>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-[#7C3AED] font-black hover:underline flex items-center justify-center gap-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Pulse
          </button>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
