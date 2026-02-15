
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const CATEGORIES = [
  { name: "Academics", emoji: "🎓" },
  { name: "Mental Health", emoji: "🧠" },
  { name: "Campus Life", emoji: "🏢" },
  { name: "Career Advice", emoji: "💼" },
  { name: "Venting", emoji: "📢" },
  { name: "General", emoji: "🌍" }
];

const AskPage: React.FC = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].name);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPosted, setIsPosted] = useState(false);

  const charLimit = 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || question.length > charLimit) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsPosted(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 1500);
  };

  if (isPosted) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center px-6 text-center space-y-10">
          <div className="relative">
            <div className="w-32 h-32 bg-green-50 text-green-500 rounded-[2.5rem] flex items-center justify-center mx-auto text-6xl animate-bounce shadow-inner">
              ✓
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-white text-xl animate-pulse">
              ✨
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-black text-[#1F2937]">Post Shared!</h1>
            <p className="text-xl text-gray-500 font-medium">Your anonymous contribution is now helping the campus community.</p>
          </div>
          <div className="flex items-center gap-3 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
             <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
             <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Returning to Pulse Feed...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <Navbar />
      
      <main className="flex-grow flex flex-col items-center justify-center p-6 py-12">
        <div className="w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden transition-all hover:shadow-purple-100/50">
          <div className="bg-[#1E3A8A] p-12 text-white relative">
            <button 
              onClick={() => navigate('/dashboard')}
              className="absolute top-12 right-12 p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h1 className="text-5xl font-black mb-4">Start a Whisper</h1>
            <p className="text-blue-100 text-xl font-medium">Share thoughts, ask questions, or vent. Your privacy is our priority.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-12 space-y-12">
            <div className="space-y-6">
              <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                Select Pulse Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`flex flex-col items-center justify-center gap-2 p-6 rounded-3xl font-black transition-all border-2 ${
                      selectedCategory === cat.name
                        ? 'bg-[#7C3AED] text-white border-transparent shadow-xl shadow-purple-200 scale-105'
                        : 'bg-gray-50 text-gray-400 border-transparent hover:border-purple-100 hover:text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">{cat.emoji}</span>
                    <span className="text-xs uppercase tracking-widest">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 relative">
              <label htmlFor="question" className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                Your Question / Post
              </label>
              <textarea
                id="question"
                rows={6}
                required
                maxLength={charLimit}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full p-8 text-2xl text-gray-700 bg-gray-50 border-4 border-transparent rounded-[2.5rem] focus:border-purple-100 focus:bg-white focus:outline-none focus:ring-8 focus:ring-purple-50 transition-all placeholder:text-gray-200 resize-none font-bold"
                placeholder="What's the word on campus?..."
              ></textarea>
              <div className={`absolute bottom-6 right-8 text-xs font-black ${
                question.length > charLimit * 0.9 ? 'text-red-400' : 'text-gray-300'
              }`}>
                {question.length} / {charLimit}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-6 border-t border-gray-50">
              <div className="flex items-center gap-4 text-green-600 font-black text-xs uppercase tracking-widest bg-green-50 px-6 py-3 rounded-full border border-green-100">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-sm"></span>
                Encrypted & Anonymous
              </div>
              <button
                type="submit"
                disabled={isSubmitting || !question.trim() || question.length > charLimit}
                className={`w-full sm:w-auto px-16 py-6 rounded-full font-black text-2xl shadow-2xl transition-all active:scale-95 ${
                  isSubmitting || !question.trim() || question.length > charLimit
                    ? 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none'
                    : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9] hover:shadow-purple-200'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-3">
                    <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sharing...
                  </div>
                ) : 'Post Anonymously'}
              </button>
            </div>
          </form>
        </div>

        <p className="mt-12 text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] text-center max-w-xl">
           We use homomorphic encryption to ensure that even we can't link your email to this post.
        </p>
      </main>
    </div>
  );
};

export default AskPage;
