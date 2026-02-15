
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MOCK_FEED = [
  { id: 1, type: 'ask', user: 'Student#442', content: "Anyone know if Prof. Miller curves the final exam for CS101?", category: "Academics", time: "2m ago", helpful: 12, discusses: 5 },
  { id: 2, type: 'skill', user: 'Student#281', content: "Offering 1-on-1 Figma workshop this Friday at the library! Bring your laptops.", category: "Design", time: "15m ago", helpful: 24, discusses: 8 },
  { id: 3, type: 'notes', user: 'Student#092', content: "Just uploaded my Bio Chem 2 study guide. Includes all diagrams from the midterm!", category: "Chemistry", time: "1h ago", helpful: 45, discusses: 12 },
  { id: 4, type: 'ask', user: 'Student#551', content: "Best quiet corner in the library with actual power outlets? 🔌", category: "Campus Life", time: "2h ago", helpful: 8, discusses: 19 },
];

const TRENDING = ["#FinalsWeek", "#LibraryGrind", "#Hackathon2024", "#CampusFoodReview"];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [feed, setFeed] = useState(MOCK_FEED);

  const handleHelpful = (id: number) => {
    setFeed(feed.map(item => item.id === id ? { ...item, helpful: item.helpful + 1 } : item));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm transition-all hover:shadow-md text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white shadow-xl">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-white text-[10px] font-bold">
                  ON
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#1F2937]">Student#102</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">CS Major • Level 4</p>
              </div>
              <div className="w-full space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                  <span>Progression</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#7C3AED] to-[#1E3A8A] h-full rounded-full w-[75%] transition-all duration-1000"></div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-50 grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-black text-[#1F2937]">12</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Contributions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#1F2937]">480</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Karma</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {TRENDING.map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-xl text-xs font-bold hover:bg-purple-50 hover:text-[#7C3AED] cursor-pointer transition-all">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: Main Feed */}
        <section className="lg:col-span-6 space-y-8">
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#1E3A8A] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-purple-200/50">
            <div className="relative z-10">
              <h1 className="text-3xl font-black mb-2">Hello, Student#102! 👋</h1>
              <p className="text-purple-100 font-medium">Your campus pulse is active with 14 new discussions.</p>
              <button onClick={() => navigate('/ask')} className="mt-6 bg-white text-[#7C3AED] px-6 py-2.5 rounded-xl font-bold hover:scale-105 transition-transform">
                Post Secretly
              </button>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12"></div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-black text-[#1F2937]">Campus Pulse</h2>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-[#7C3AED] bg-purple-50 px-3 py-1.5 rounded-lg">Recent</button>
                <button className="text-xs font-bold text-gray-400 hover:text-[#7C3AED] transition-colors">Popular</button>
              </div>
            </div>

            {feed.map((item) => (
              <div key={item.id} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner ${
                      item.type === 'ask' ? 'bg-blue-50 text-blue-600' : 
                      item.type === 'skill' ? 'bg-purple-50 text-purple-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {item.type === 'ask' ? '❓' : item.type === 'skill' ? '✨' : '📚'}
                    </div>
                    <div>
                      <p className="font-black text-[#1F2937] leading-tight">{item.user}</p>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{item.category} • {item.time}</p>
                    </div>
                  </div>
                </div>
                <p className="text-[#1F2937] text-xl font-bold leading-relaxed mb-8">
                  {item.content}
                </p>
                <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                  <div className="flex items-center gap-8">
                    <button 
                      onClick={() => handleHelpful(item.id)}
                      className="flex items-center gap-2 text-gray-400 hover:text-[#7C3AED] transition-all text-xs font-black uppercase tracking-widest"
                    >
                      <svg className={`w-5 h-5 ${item.helpful > 30 ? 'fill-purple-500 text-purple-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      {item.helpful} Helpful
                    </button>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#1E3A8A] transition-all text-xs font-black uppercase tracking-widest">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      {item.discusses} Discuss
                    </button>
                  </div>
                  <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    Active Discussion
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right Sidebar: Actions */}
        <aside className="lg:col-span-3 space-y-8">
          <div className="space-y-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Anonymity Guaranteed</h3>
            <button 
              onClick={() => navigate('/ask')}
              className="w-full flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group active:scale-95"
            >
              <div className="text-left">
                <p className="font-black text-[#1F2937]">Whisper Ask</p>
                <p className="text-[10px] text-gray-400 font-bold">STAY INVISIBLE</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-xl group-hover:rotate-12 transition-transform">
                🤫
              </div>
            </button>

            <button 
              onClick={() => navigate('/share-skill')}
              className="w-full flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-purple-200 transition-all group active:scale-95"
            >
              <div className="text-left">
                <p className="font-black text-[#1F2937]">Skill Pool</p>
                <p className="text-[10px] text-gray-400 font-bold">PRIVATE MENTORING</p>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                🛡️
              </div>
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-[#1F2937]">Top Contributors</h3>
              <span className="text-[10px] font-black text-[#7C3AED] uppercase">Weekly</span>
            </div>
            <div className="space-y-5">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div className={`absolute -top-1 -left-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white shadow-sm ${
                        i === 1 ? 'bg-yellow-400' : i === 2 ? 'bg-slate-400' : 'bg-orange-400'
                      }`}>
                        {i}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-bold text-gray-700 block group-hover:text-[#7C3AED] transition-colors">Student#{Math.floor(Math.random()*900)+100}</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Master</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-gray-700">{1200 - (i*150)}xp</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Dashboard;
