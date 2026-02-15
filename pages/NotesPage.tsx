
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

interface Note {
  id: string;
  title: string;
  subject: string;
  author: string;
  date: string;
  pages: number;
  rating: number;
  downloads: number;
  fileType: 'pdf' | 'docx' | 'images';
}

const MOCK_NOTES: Note[] = [
  { id: '1', title: 'Calculus III - Complete Semester Notes', subject: 'Mathematics', author: 'Student#992', date: 'Feb 12, 2024', pages: 42, rating: 4.8, downloads: 1250, fileType: 'pdf' },
  { id: '2', title: 'Intro to UI/UX Design Principles', subject: 'Design', author: 'Student#412', date: 'Jan 28, 2024', pages: 15, rating: 4.9, downloads: 840, fileType: 'pdf' },
  { id: '3', title: 'Organic Chemistry II - Midterm Prep', subject: 'Chemistry', author: 'Student#221', date: 'Mar 05, 2024', pages: 28, rating: 4.5, downloads: 520, fileType: 'pdf' },
  { id: '4', title: 'Macroeconomics - Key Formulae Sheet', subject: 'Economics', author: 'Student#881', date: 'Feb 15, 2024', pages: 4, rating: 4.7, downloads: 310, fileType: 'docx' },
  { id: '5', title: 'Data Structures and Algorithms Summary', subject: 'Computer Science', author: 'Student#112', date: 'Mar 10, 2024', pages: 35, rating: 4.9, downloads: 2100, fileType: 'pdf' },
  { id: '6', title: 'Ancient Greek Philosophy Overview', subject: 'Philosophy', author: 'Student#005', date: 'Dec 20, 2023', pages: 12, rating: 4.2, downloads: 120, fileType: 'images' },
];

const SUBJECTS = ["All", "Mathematics", "Design", "Chemistry", "Economics", "Computer Science", "Philosophy", "Physics", "Biology"];

const NotesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');

  const filteredNotes = useMemo(() => {
    return MOCK_NOTES.filter(note => {
      const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           note.subject.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSubject = selectedSubject === 'All' || note.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [searchQuery, selectedSubject]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto w-full px-6 py-12">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/dashboard')}
                className="p-3 bg-white hover:bg-gray-50 rounded-2xl shadow-sm border border-gray-100 transition-all text-gray-500"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-4xl font-black text-[#1F2937]">The Vault</h1>
            </div>
            <p className="text-xl text-gray-500 font-medium max-w-xl">Curated anonymous study materials. Your privacy is baked into every download.</p>
          </div>
          <button className="bg-[#7C3AED] text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-purple-200 hover:-translate-y-1 transition-all flex items-center gap-2">
            <span>Contribute Notes</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          </button>
        </header>

        <section className="mb-12 space-y-8 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-gray-300 group-focus-within:text-[#7C3AED] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search subjects or materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-16 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/5 text-xl transition-all font-medium"
            />
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {SUBJECTS.map(subject => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
                  selectedSubject === subject 
                    ? 'bg-[#7C3AED] text-white shadow-lg' 
                    : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNotes.length > 0 ? (
            filteredNotes.map(note => (
              <div 
                key={note.id}
                className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group flex flex-col relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col gap-1">
                    <span className="px-3 py-1.5 bg-purple-50 text-[#7C3AED] rounded-lg text-[10px] font-black uppercase tracking-widest border border-purple-100">
                      {note.subject}
                    </span>
                    <span className="text-[10px] text-gray-300 font-bold mt-1 uppercase tracking-widest">
                      {note.fileType} • {note.pages} pages
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 text-yellow-500 font-black">
                      <span>★</span>
                      <span className="text-sm">{note.rating}</span>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-[#1F2937] mb-6 group-hover:text-[#7C3AED] transition-colors leading-tight">
                  {note.title}
                </h3>
                
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-gray-500">{note.author}</span>
                  </div>
                  <button className="bg-[#1E3A8A] text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-[#254ab3] transition-all shadow-lg active:scale-95">
                    View
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center">
              <h2 className="text-4xl font-black text-[#1F2937]">No results found.</h2>
              <p className="text-gray-500 max-w-md mx-auto font-medium mt-4">Try checking another discipline or searching for keywords.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default NotesPage;
