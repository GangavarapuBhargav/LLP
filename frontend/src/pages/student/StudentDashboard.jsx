import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Flame, Clock, BookOpen, Award, ArrowRight, Play, 
  Video, Calendar, CheckCircle2, Zap, Sparkles, Star
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/common/Navbar';
import StudentSidebar from '../../components/layout/StudentSidebar';
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from '../../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const activeCourses = MOCK_COURSES.slice(0, 3);
  const nextLiveClass = MOCK_LIVE_CLASSES[0];

  const achievements = [
    { id: 1, title: '7 Day Streak', icon: '🔥', desc: 'Practiced 7 days in a row', date: 'Earned yesterday', color: 'border-amber-500/30 bg-amber-500/10 text-amber-500' },
    { id: 2, title: 'Fast Learner', icon: '⚡', desc: 'Completed 5 lessons in 1 day', date: 'Earned Aug 22', color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-500' },
    { id: 3, title: 'Quiz Master', icon: '🎯', desc: 'Scored 100% on German Grammar', date: 'Earned Aug 20', color: 'border-purple-500/30 bg-purple-500/10 text-purple-500' },
    { id: 4, title: 'First Course Completed', icon: '🎓', desc: 'Graduated Spanish B1 Business', date: 'Earned Aug 15', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <StudentSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
          
          {/* Welcome Header & Stats Grid */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight">
                  Good morning, {user?.name.split(' ')[0] || 'Bhargav'} 👋
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Ready to continue your language learning journey?
                </p>
              </div>

              {/* Goal Streak Pill */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold text-sm">
                <Flame className="w-6 h-6 text-amber-500 animate-bounce" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Current Learning Streak</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">7 Days Active</div>
                </div>
              </div>
            </div>

            {/* Quick Overview Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Learning Streak</div>
                  <div className="text-2xl font-bold">7 Days</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Learning Time</div>
                  <div className="text-2xl font-bold">4.8 Hours</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Completed Lessons</div>
                  <div className="text-2xl font-bold">24 Lessons</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Overall Progress</div>
                  <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">68% Avg</div>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Goal Component & Live Class Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Daily Goal Card */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-xl space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base">Daily Goal Progress</h3>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20">
                  Target: 60 mins/day
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-3xl font-extrabold">45 / 60 <span className="text-sm font-normal text-indigo-200">minutes</span></span>
                  <span className="text-sm font-bold text-emerald-400">75% Completed</span>
                </div>

                <div className="h-3 w-full bg-black/30 rounded-full overflow-hidden p-0.5">
                  <div className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 rounded-full w-[75%] transition-all duration-1000 shadow-sm" />
                </div>
              </div>

              <p className="text-xs text-indigo-200 pt-1">
                🔥 Complete 15 more minutes of German lesson practice today to keep your 7-day streak intact!
              </p>
            </div>

            {/* Upcoming Live Class Mini Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  Live Session
                </span>
                <span className="text-xs text-slate-400">{nextLiveClass.date}</span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {nextLiveClass.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Instructor: {nextLiveClass.instructor}
                </p>
              </div>

              <button
                onClick={() => navigate('/student/live-classes/room/101')}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <Video className="w-4 h-4" />
                Join Live Class ({nextLiveClass.countdownMinutes}m left)
              </button>
            </div>
          </div>

          {/* Continue Learning Active Courses */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-tight">Continue Learning</h3>
              <Link to="/student/my-learning" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                View all enrolled <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 text-2xl">{course.flag}</span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white backdrop-blur-sm">
                        {course.progress}% Completed
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <h4 className="font-bold text-base line-clamp-1">{course.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Teacher: <span className="font-semibold text-slate-700 dark:text-slate-300">{course.instructor}</span>
                      </p>
                      
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs space-y-1">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Current Lesson</div>
                        <div className="font-medium truncate text-indigo-600 dark:text-indigo-400">
                          {course.nextLesson}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => navigate(`/student/lessons/${course.slug}`)}
                      className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-all flex items-center justify-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Continue Lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">Your Badges & Achievements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-5 rounded-2xl border ${ach.color} space-y-2 relative overflow-hidden`}
                >
                  <div className="text-3xl">{ach.icon}</div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{ach.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{ach.desc}</p>
                  <span className="block text-[10px] font-semibold opacity-75">{ach.date}</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
