import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Users, BookOpen, Video, Star, PlusCircle, Calendar, 
  HelpCircle, FileCheck, TrendingUp, ArrowRight, CheckCircle2 
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import TeacherSidebar from '../../components/layout/TeacherSidebar';
import { useAuth } from '../../context/AuthContext';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { title: 'Total Enrolled Students', value: '1,420', change: '+12% this month', icon: Users, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950' },
    { title: 'Active Courses Published', value: '4 Courses', change: '2 Drafts pending', icon: BookOpen, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950' },
    { title: 'Upcoming Live Sessions', value: '3 Scheduled', change: 'Next in 25 mins', icon: Video, color: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-950' },
    { title: 'Average Course Rating', value: '4.95 / 5.0', change: 'Based on 380 reviews', icon: Star, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950' }
  ];

  const studentActivity = [
    { name: 'Bhargav Gangavarapu', course: 'Master German B1 Immersion', progress: 68, status: 'Active', lastSeen: '10 mins ago' },
    { name: 'Sophia Chen', course: 'Master German B1 Immersion', progress: 85, status: 'Quiz Completed', lastSeen: '1 hour ago' },
    { name: 'Marcus Vance', course: 'German Pronunciation Masterclass', progress: 40, status: 'Submitted Assignment', lastSeen: '3 hours ago' },
    { name: 'Hannah Schmidt', course: 'Master German B1 Immersion', progress: 92, status: 'Certificate Ready', lastSeen: 'Yesterday' }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <TeacherSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
          
          {/* Welcome Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Instructor Console • Welcome, {user?.name.split(' ')[0] || 'Dr. Elena'}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Manage your curriculum, conduct live clinics, and monitor student completion rates.
              </p>
            </div>

            <button
              onClick={() => navigate('/teacher/create-course')}
              className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all"
            >
              <PlusCircle className="w-4 h-4" /> Create New Course
            </button>
          </div>

          {/* Stats Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{st.title}</span>
                    <div className={`p-2.5 rounded-xl ${st.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold">{st.value}</div>
                  <div className="text-[11px] text-emerald-500 font-semibold">{st.change}</div>
                </div>
              );
            })}
          </div>

          {/* Quick Action Hub */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">Quick Instructor Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/teacher/create-course')}
                className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-left hover:scale-[1.02] transition-transform space-y-2"
              >
                <PlusCircle className="w-6 h-6 text-indigo-500" />
                <div className="font-bold text-xs">Create Course</div>
                <div className="text-[10px] text-slate-500">Build modules & video lessons</div>
              </button>

              <button
                onClick={() => navigate('/teacher/schedule-class')}
                className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 text-left hover:scale-[1.02] transition-transform space-y-2"
              >
                <Calendar className="w-6 h-6 text-purple-500" />
                <div className="font-bold text-xs">Schedule Live Class</div>
                <div className="text-[10px] text-slate-500">Setup Jitsi speaking session</div>
              </button>

              <button
                onClick={() => navigate('/teacher/quizzes')}
                className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 text-cyan-900 dark:text-cyan-200 text-left hover:scale-[1.02] transition-transform space-y-2"
              >
                <HelpCircle className="w-6 h-6 text-cyan-500" />
                <div className="font-bold text-xs">Create Quiz</div>
                <div className="text-[10px] text-slate-500">Add MCQs & auto-grading</div>
              </button>

              <button
                onClick={() => navigate('/teacher/assignments')}
                className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-left hover:scale-[1.02] transition-transform space-y-2"
              >
                <FileCheck className="w-6 h-6 text-emerald-500" />
                <div className="font-bold text-xs">Grade Assignments</div>
                <div className="text-[10px] text-slate-500">Review student submissions</div>
              </button>
            </div>
          </div>

          {/* Student Analytics & Completion Table */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Recent Student Progress & Activity</h3>
              <Link to="/teacher/students" className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline">
                View All Students
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">Enrolled Course</th>
                    <th className="py-3 px-4">Progress</th>
                    <th className="py-3 px-4">Recent Action</th>
                    <th className="py-3 px-4">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {studentActivity.map((st, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{st.name}</td>
                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">{st.course}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500" style={{ width: `${st.progress}%` }} />
                          </div>
                          <span className="font-bold">{st.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300">
                          {st.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">{st.lastSeen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;
