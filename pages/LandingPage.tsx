
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar isAuthenticated={false} />
      
      {/* Hero Section */}
      <section className="relative flex-grow flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-[#7C3AED] font-bold text-sm mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Join 5,000+ students already collaborating
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-[#1F2937] leading-[1.1] tracking-tight">
            The Digital Heart of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#1E3A8A]">Your Campus.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-500 font-medium max-w-2xl mx-auto">
            A verified, anonymous space to solve doubts, share expertise, and ace your exams together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              to="/dashboard"
              className="w-full sm:w-auto bg-[#7C3AED] text-white text-xl font-bold px-12 py-5 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-[#6D28D9] transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Get Started Free
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
            <a href="#how-it-works" className="text-gray-500 font-bold hover:text-[#1F2937] transition-colors">How it works →</a>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="how-it-works" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-[#1F2937]">Built for the modern student</h2>
            <p className="text-gray-500 text-lg">Everything you need to thrive on campus, in one safe place.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Safe & Anonymous", desc: "Ask sensitive questions about mental health or academics without fear. Your identity is always shielded.", icon: "🔒", color: "blue" },
              { title: "Skill Marketplace", desc: "Trade your coding skills for someone's design expertise. Build your portfolio while helping others.", icon: "✨", color: "purple" },
              { title: "Vault of Notes", desc: "Access the best study materials, curated and rated by students who have already aced the course.", icon: "📚", color: "indigo" }
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-6">{f.icon}</div>
                <h3 className="text-2xl font-bold text-[#1F2937] mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 text-center">
        <div className="text-gray-400 text-sm font-medium">
          © 2024 CampusVerse. Only for verified .edu users.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
