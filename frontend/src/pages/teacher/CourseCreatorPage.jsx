import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Trash2, Video, FileText, Image as ImageIcon, 
  CheckCircle2, ArrowRight, Save, Globe 
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import TeacherSidebar from '../../components/layout/TeacherSidebar';

const CourseCreatorPage = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('German');
  const [level, setLevel] = useState('Intermediate');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&q=80&w=600');
  const [modules, setModules] = useState([
    { id: 1, title: 'Module 1: Everyday Conversations', lessons: ['Lesson 1: Ordering at a Restaurant', 'Lesson 2: Asking for Directions'] }
  ]);
  const [status, setStatus] = useState('draft');
  const [saved, setSaved] = useState(false);

  const addModule = () => {
    setModules(prev => [
      ...prev,
      { id: Date.now(), title: `Module ${prev.length + 1}: New Curriculum Module`, lessons: ['Lesson 1: Introduction'] }
    ]);
  };

  const addLessonToModule = (modId) => {
    setModules(prev => prev.map(m => {
      if (m.id === modId) {
        return { ...m, lessons: [...m.lessons, `Lesson ${m.lessons.length + 1}: New Video Topic`] };
      }
      return m;
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      navigate('/teacher');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <TeacherSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-10 max-w-5xl mx-auto w-full space-y-8">
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                Course Creator Studio
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight">Build a New Language Course</h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStatus('draft')}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  status === 'draft' ? 'bg-slate-200 dark:bg-slate-800 border-slate-400' : 'border-slate-300'
                }`}
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => setStatus('published')}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  status === 'published' ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-600 text-purple-600'
                }`}
              >
                Publish Live
              </button>
            </div>
          </div>

          {saved && (
            <div className="p-4 rounded-2xl bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5" /> Course successfully created and stored! Redirecting to instructor portal...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Basic Details */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
              <h3 className="font-bold text-base border-b border-slate-100 dark:border-slate-800 pb-3">
                1. Course Overview & Metadata
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Course Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Master German: Complete B1 Immersion"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Target Language
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      {['English', 'German', 'French', 'Spanish', 'Japanese', 'Korean', 'Hindi'].map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Difficulty Level
                    </label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="Beginner">Beginner (A1-A2)</option>
                      <option value="Intermediate">Intermediate (B1-B2)</option>
                      <option value="Advanced">Advanced (C1-C2)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Course Description
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what students will master by completing this course..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Curriculum Builder */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-bold text-base">2. Modules & Lesson Structure</h3>
                <button
                  type="button"
                  onClick={addModule}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Module
                </button>
              </div>

              <div className="space-y-6">
                {modules.map((mod) => (
                  <div key={mod.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                    <div className="font-bold text-sm text-purple-600 dark:text-purple-400">{mod.title}</div>
                    
                    <div className="space-y-2">
                      {mod.lessons.map((les, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs font-semibold">
                          <span className="flex items-center gap-2">
                            <Video className="w-4 h-4 text-purple-500" /> {les}
                          </span>
                          <span className="text-[10px] text-slate-400">Video + PDF Notes</span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => addLessonToModule(mod.id)}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Lesson to {mod.title.split(':')[0]}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Bar */}
            <div className="flex items-center justify-end gap-4">
              <button
                type="submit"
                className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-xl shadow-purple-500/25 flex items-center gap-2 transition-all active:scale-95"
              >
                <Save className="w-4 h-4" /> Save & Submit Course
              </button>
            </div>

          </form>
        </main>
      </div>
    </div>
  );
};

export default CourseCreatorPage;
