
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const SKILL_CATEGORIES = [
  "Coding",
  "Design",
  "Marketing",
  "Languages",
  "Music",
  "Photography",
  "Writing",
  "Other"
];

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Expert"];

const ShareSkillPage: React.FC = () => {
  const navigate = useNavigate();
  const [skillName, setSkillName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(SKILL_CATEGORIES[0]);
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[1]);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim() || !description.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar isAuthenticated={true} />
        <main className="flex-grow flex items-center justify-center px-6">
          <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-purple-100 text-[#7C3AED] rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner">
              ✨
            </div>
            <h1 className="text-4xl font-extrabold text-[#1F2937]">Skill Shared!</h1>
            <p className="text-xl text-gray-500 max-w-md">Your expertise has been added to the campus marketplace. Others can now reach out to learn from you.</p>
            <p className="text-sm text-gray-400">Redirecting to dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <Navbar isAuthenticated={true} />
      
      <main className="flex-grow flex items-center justify-center p-6 py-12">
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="bg-[#7C3AED] p-10 text-white relative">
            <button 
              onClick={() => navigate('/dashboard')}
              className="absolute top-10 right-10 text-purple-200 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <h1 className="text-4xl font-extrabold mb-2">Share your expertise</h1>
            <p className="text-purple-100 text-lg">Teach others, learn in return, and build your campus network.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-10">
            {/* Skill Name */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                What can you teach?
              </label>
              <input
                type="text"
                required
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                placeholder="e.g. React.js, UI Design, French Conversation"
                className="w-full p-5 text-xl text-gray-700 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-[#7C3AED] focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Category & Level Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                  Category
                </label>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-[#7C3AED] focus:outline-none transition-all font-medium text-gray-700"
                >
                  {SKILL_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                  Your Level
                </label>
                <div className="flex bg-gray-50 p-1 rounded-xl border-2 border-gray-100">
                  {EXPERIENCE_LEVELS.map(lvl => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setExperience(lvl)}
                      className={`flex-1 py-2 px-3 rounded-lg font-bold text-sm transition-all ${
                        experience === lvl 
                          ? 'bg-white text-[#7C3AED] shadow-sm' 
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                Brief Description
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell others what you can help them with, how you learned this skill, or your teaching style..."
                className="w-full p-5 text-lg text-gray-700 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-[#7C3AED] focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 transition-all placeholder:text-gray-300 resize-none"
              ></textarea>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6">
              <div className="flex items-center gap-3 text-gray-400 text-sm italic">
                <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Your profile will be visible to students interested in this skill.
              </div>
              <button
                type="submit"
                disabled={isSubmitting || !skillName.trim() || !description.trim()}
                className={`w-full md:w-auto px-12 py-5 rounded-2xl font-black text-xl shadow-xl transition-all ${
                  isSubmitting || !skillName.trim() || !description.trim()
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9] hover:-translate-y-1 active:scale-95'
                }`}
              >
                {isSubmitting ? 'Sharing...' : 'Share My Skill'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ShareSkillPage;
