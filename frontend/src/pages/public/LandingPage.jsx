import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, Play, Globe, CheckCircle2, ArrowRight, 
  Users, BookOpen, Video, TrendingUp, Award, Smartphone,
  Zap, Star, Volume2, MessageSquare, ShieldCheck
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { MOCK_COURSES } from '../../services/api';

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeAudioLang, setActiveAudioLang] = useState(null);

  const audioPhrases = {
    German: 'Hallo! Wie geht es dir heute?',
    Japanese: 'こんにちは！お元気ですか？',
    Spanish: '¡Hola! ¿Cómo estás hoy?',
    French: 'Bonjour! Comment allez-vous?'
  };

  const playAudioSim = (lang) => {
    setActiveAudioLang(lang);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(audioPhrases[lang] || 'Hello!');
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => setActiveAudioLang(null), 3000);
  };

  const languages = [
    { name: 'English', flag: '🇬🇧', learners: '2.4M+', courses: 48, color: 'from-blue-500 to-indigo-600', description: 'Business, Academic & Everyday Fluency' },
    { name: 'German', flag: '🇩🇪', learners: '1.2M+', courses: 34, color: 'from-amber-500 to-red-600', description: 'Grammar, B1/B2 Immersion & Work Visa' },
    { name: 'French', flag: '🇫🇷', learners: '1.8M+', courses: 38, color: 'from-indigo-500 to-blue-600', description: 'Parisian Pronunciation & Culture' },
    { name: 'Spanish', flag: '🇪🇸', learners: '3.1M+', courses: 52, color: 'from-red-500 to-amber-500', description: 'Conversational Spanish & Travel' },
    { name: 'Japanese', flag: '🇯🇵', learners: '1.5M+', courses: 40, color: 'from-rose-500 to-red-600', description: 'Hiragana, Katakana, Kanji & Business' },
    { name: 'Korean', flag: '🇰🇷', learners: '980K+', courses: 26, color: 'from-blue-600 to-cyan-500', description: 'Hangul, K-Culture & Conversation' },
    { name: 'Hindi', flag: '🇮🇳', learners: '750K+', courses: 20, color: 'from-orange-500 to-emerald-600', description: 'Devanagari Script & Daily Dialogue' }
  ];

  const features = [
    {
      title: 'Interactive Learning',
      description: 'Learn through structured lessons, exercises, flashcards, and real-time pronunciation feedback.',
      icon: BookOpen,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
    },
    {
      title: 'Live Classes',
      description: 'Join real-time interactive video sessions with certified expert native teachers.',
      icon: Video,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
    },
    {
      title: 'Track Your Progress',
      description: 'Monitor your learning journey with detailed analytics, daily streak goals, and XP points.',
      icon: TrendingUp,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
    },
    {
      title: 'Expert Teachers',
      description: 'Learn directly from top-rated language instructors dedicated to your fluency.',
      icon: Users,
      color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
    },
    {
      title: 'Learn Anywhere',
      description: 'Seamless access across desktop, tablet, and mobile with auto-synchronized progress.',
      icon: Smartphone,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
    },
    {
      title: 'Personalized AI Learning',
      description: 'Receive smart course recommendations tailored precisely to your speed and goals.',
      icon: Sparkles,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
    }
  ];

  const timelineSteps = [
    { step: '01', title: 'Choose a Language', desc: 'Select from 7+ popular languages tailored for beginners to advanced speakers.' },
    { step: '02', title: 'Select a Course', desc: 'Pick structured tracks or live speaking clinics taught by certified teachers.' },
    { step: '03', title: 'Learn and Practice', desc: 'Complete interactive bite-sized lessons, quizzes, and live voice practice.' },
    { step: '04', title: 'Track Your Progress', desc: 'Earn verified certificates, maintain your daily streak, and unlock new levels.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-500/15 dark:bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-40 right-10 w-[400px] h-[300px] bg-purple-500/15 dark:bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-300"
              >
                <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
                <span>Next-Gen AI Language Platform</span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span className="text-slate-500 dark:text-slate-400">Duolingo + Coursera Experience</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]"
              >
                Master New Languages.{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Unlock New Worlds.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Learn languages through interactive lessons, live classes with expert instructors, real-time voice AI practice, and verifiable certification.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <Link
                  to="/auth/register"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Start Learning Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/courses"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Play className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                  Explore Courses
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-center lg:justify-start gap-8 text-xs text-slate-500 dark:text-slate-400 font-medium"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>4.9/5 Rating (12,000+ Reviews)</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Premium Animated Visual */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Globe backdrop svg */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-70" />

                {/* Main Card Console */}
                <div className="relative glass-card rounded-3xl p-6 shadow-2xl border border-white/40 dark:border-slate-700/50 space-y-6">
                  
                  {/* Top Bar with Live Class Badge */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Live German Clinic</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                      18 Participants Active
                    </span>
                  </div>

                  {/* Interactive Audio Preview Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🇩🇪</span>
                        <div>
                          <div className="text-xs font-medium text-indigo-200">German B1 Immersion</div>
                          <div className="text-sm font-bold">Conversational Dialogue</div>
                        </div>
                      </div>
                      <button
                        onClick={() => playAudioSim('German')}
                        className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all active:scale-95"
                        title="Listen to native audio"
                      >
                        <Volume2 className={`w-5 h-5 ${activeAudioLang === 'German' ? 'animate-bounce' : ''}`} />
                      </button>
                    </div>

                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm text-xs font-mono">
                      "{audioPhrases.German}"
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold text-indigo-200">
                        <span>Daily Goal</span>
                        <span>45 / 60 Mins (75%)</span>
                      </div>
                      <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 w-[75%] rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Speech Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700 text-left space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                        <span>🇯🇵</span> Japanese
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">こんにちは (Hello)</p>
                      <div className="text-[10px] text-emerald-500 font-semibold">98% Accuracy</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700 text-left space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                        <span>🇪🇸</span> Spanish
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">¡Buen viaje!</p>
                      <div className="text-[10px] text-indigo-500 font-semibold">Level B2 Unlocked</div>
                    </div>
                  </div>

                  {/* Achievement Badge Mini Widget */}
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
                        🔥 7
                      </div>
                      <div>
                        <div className="text-xs font-bold text-emerald-950 dark:text-emerald-200">7-Day Streak Active</div>
                        <div className="text-[10px] text-emerald-700 dark:text-emerald-400">Keep up your daily habit!</div>
                      </div>
                    </div>
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-20 bg-white dark:bg-[#0d1322] border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950">
              Global Languages
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Explore Popular World Languages
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base">
              Choose your language and start speaking with confidence from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {languages.map((lang, idx) => (
              <motion.div
                key={lang.name}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                onClick={() => navigate('/courses')}
                className="group cursor-pointer p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-indigo-500/50 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{lang.flag}</span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                    {lang.courses} Courses
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {lang.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                  {lang.description}
                </p>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-indigo-500" />
                    {lang.learners} Learners
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Start <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950">
            Why Lingora
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Designed for Speed, Retention & Real Fluency
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Everything you need to go from beginner basics to confident native-level conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-8 rounded-3xl bg-white dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 hover:shadow-xl transition-all duration-300 space-y-4"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${feat.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              How Your Journey Unfolds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {timelineSteps.map((item, idx) => (
              <div key={item.step} className="space-y-4 relative">
                <div className="text-5xl font-black text-indigo-500/40 font-mono">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher Promotion Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 lg:p-14 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-indigo-200">
              Join Our Educator Network
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Share Your Knowledge. Teach the World.
            </h2>
            <p className="text-indigo-100 text-base leading-relaxed">
              Create structured courses, conduct live speaking sessions, grade student assignments, and reach thousands of learners worldwide.
            </p>
            <div>
              <Link
                to="/auth/register?role=teacher"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-indigo-950 font-bold text-base hover:bg-indigo-50 transition-all shadow-lg active:scale-95"
              >
                Become a Teacher
                <ArrowRight className="w-5 h-5 text-indigo-600" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
          Your Language Journey Starts Today.
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-xl mx-auto">
          Join over 10 million learners mastering new languages on Lingora. Start free today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/auth/register"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/25 transition-all"
          >
            Start Learning Free
          </Link>
          <Link
            to="/courses"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Explore Courses
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
