import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  CheckCircle2, Play, FileText, HelpCircle, Download, 
  ChevronLeft, ChevronRight, Volume2, Sparkles, BookOpen, MessageSquare
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';

const LessonPlayerPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('video');
  const [completed, setCompleted] = useState(false);
  const [activeFlashcard, setActiveFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const modules = [
    {
      id: 1,
      title: 'Module 1: Foundations & Sentence Structure',
      lessons: [
        { id: 1, title: 'Lesson 1: Introduction to Word Order', duration: '12:40', completed: true },
        { id: 2, title: 'Lesson 2: Modal Verbs (Können, Müssen, Wollen)', duration: '15:10', completed: true },
        { id: 3, title: 'Lesson 3: Subordinate Clauses with Weil & Dass', duration: '18:25', completed: false, active: true }
      ]
    },
    {
      id: 2,
      title: 'Module 2: Advanced Grammar & Cases',
      lessons: [
        { id: 4, title: 'Lesson 4: Dative Case & Prepositions', duration: '20:15', completed: false },
        { id: 5, title: 'Lesson 5: Genitive Case in Formal German', duration: '16:30', completed: false },
        { id: 6, title: 'Lesson 6: Konjunktiv II for Polite Requests', duration: '22:00', completed: false }
      ]
    }
  ];

  const flashcards = [
    { word: 'Obwohl', translation: 'Although / Even though', sentence: 'Obwohl es kalt ist, gehe ich schwimmen.' },
    { word: 'Deshalb', translation: 'Therefore / That is why', sentence: 'Ich lerne viel, deshalb spreche ich gut.' },
    { word: 'Trotzdem', translation: 'Nevertheless / In spite of that', sentence: 'Es ist spät, trotzdem arbeite ich.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row min-w-0">
        
        {/* Main Content Area: Player & Tabs */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Top Bar Navigation */}
          <div className="flex items-center justify-between">
            <Link
              to="/student"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Dashboard
            </Link>

            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              Master German B1 • Module 1, Lesson 3
            </span>
          </div>

          {/* Video Player Frame */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 aspect-video shadow-2xl border border-slate-800 flex items-center justify-center group">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
              alt="Lesson Video Thumbnail"
              className="w-full h-full object-cover opacity-60"
            />
            
            {/* Overlay Play UI */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <button
                onClick={() => setCompleted(true)}
                className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group-hover:bg-indigo-500"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
              <div className="text-white">
                <h2 className="text-xl font-bold">Subordinate Clauses with Weil & Dass</h2>
                <p className="text-xs text-slate-300">Dr. Elena Rostova • 18:25 mins</p>
              </div>
            </div>
          </div>

          {/* Player Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-base">Lesson 3: Subordinate Clauses with Weil & Dass</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Learn how word order shifts in German conjunctions.</p>
            </div>

            <button
              onClick={() => setCompleted(!completed)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                completed
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completed ? 'Lesson Completed!' : 'Mark as Complete'}
            </button>
          </div>

          {/* Tabs: Content, Vocabulary, Resources, Quiz */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              {[
                { id: 'video', label: 'Lesson Notes', icon: FileText },
                { id: 'flashcards', label: 'Vocabulary Flashcards', icon: BookOpen },
                { id: 'quiz', label: 'Practice Quiz', icon: HelpCircle }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                      activeTab === tab.id
                        ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Lesson Notes */}
            {activeTab === 'video' && (
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-4 text-sm leading-relaxed">
                <h4 className="font-bold text-base">Key Grammar Rules for Subordinate Clauses</h4>
                <p>
                  In German, subordinate conjunctions such as <code className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded font-mono">weil</code> (because) and <code className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded font-mono">dass</code> (that) kick the conjugated verb directly to the end of the clause.
                </p>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-l-4 border-indigo-500 space-y-2 font-mono text-xs">
                  <div>Main Clause: Ich bleibe zu Hause. (I am staying home.)</div>
                  <div>Subordinate: ..., <b>weil</b> ich krank <b>bin</b>. (..., because I am sick.)</div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 text-xs">
                  <span className="text-slate-500">Download Lesson PDF Materials</span>
                  <a href="#" className="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
                    <Download className="w-3.5 h-3.5" /> Grammar_CheatSheet_B1.pdf
                  </a>
                </div>
              </div>
            )}

            {/* Tab 2: Vocabulary Flashcards */}
            {activeTab === 'flashcards' && (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center space-y-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Card {activeFlashcard + 1} of {flashcards.length}
                </div>

                <div
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="mx-auto max-w-md p-10 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl cursor-pointer hover:scale-[1.02] transition-transform space-y-4"
                >
                  <div className="text-3xl font-extrabold">{flashcards[activeFlashcard].word}</div>
                  {showAnswer ? (
                    <div className="space-y-2 animate-in fade-in">
                      <div className="text-lg font-semibold text-cyan-300">{flashcards[activeFlashcard].translation}</div>
                      <p className="text-xs text-indigo-100 font-mono">"{flashcards[activeFlashcard].sentence}"</p>
                    </div>
                  ) : (
                    <div className="text-xs text-indigo-200 uppercase font-semibold">Tap to flip card</div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => { setShowAnswer(false); setActiveFlashcard(prev => (prev > 0 ? prev - 1 : flashcards.length - 1)); }}
                    className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => { setShowAnswer(false); setActiveFlashcard(prev => (prev < flashcards.length - 1 ? prev + 1 : 0)); }}
                    className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Tab 3: Practice Quiz Launcher */}
            {activeTab === 'quiz' && (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center space-y-4">
                <HelpCircle className="w-12 h-12 text-indigo-500 mx-auto" />
                <h4 className="text-xl font-bold">Ready to test your knowledge?</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Take the 5-question German B1 Modal Verbs & Conjunctions quiz to earn 50 XP.
                </p>
                <button
                  onClick={() => navigate('/student/quizzes/201')}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2"
                >
                  Start Quiz Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Course Curriculum Navigation */}
        <div className="w-full lg:w-96 bg-white dark:bg-[#0d1322] border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div>
            <h3 className="font-bold text-base">Course Curriculum</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">24 of 42 lessons completed</p>
          </div>

          <div className="space-y-4">
            {modules.map(mod => (
              <div key={mod.id} className="space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {mod.title}
                </div>

                <div className="space-y-1">
                  {mod.lessons.map(les => (
                    <div
                      key={les.id}
                      className={`p-3 rounded-xl flex items-center justify-between text-xs cursor-pointer transition-all ${
                        les.active
                          ? 'bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 font-bold text-indigo-600 dark:text-indigo-400'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        {les.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Play className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">{les.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono shrink-0">{les.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default LessonPlayerPage;
