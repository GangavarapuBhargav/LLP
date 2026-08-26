import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, PlusCircle, Video, Users, 
  HelpCircle, FileCheck, BarChart3, Settings, ShieldCheck 
} from 'lucide-react';
import Logo from '../common/Logo';

const TeacherSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: 'Instructor Overview', path: '/teacher', icon: LayoutDashboard },
    { label: 'Create New Course', path: '/teacher/create-course', icon: PlusCircle },
    { label: 'Manage Courses', path: '/teacher/courses', icon: BookOpen },
    { label: 'Schedule Live Class', path: '/teacher/schedule-class', icon: Video },
    { label: 'Student Analytics', path: '/teacher/students', icon: Users },
    { label: 'Quizzes & Tests', path: '/teacher/quizzes', icon: HelpCircle },
    { label: 'Assignments', path: '/teacher/assignments', icon: FileCheck },
    { label: 'Settings', path: '/teacher/settings', icon: Settings }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#0d1322] border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between h-screen sticky top-0 z-30 transition-colors">
      <div className="p-6 space-y-6">
        <Link to="/">
          <Logo size="md" />
        </Link>

        <div className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300">
          <ShieldCheck className="w-4 h-4 text-purple-500" />
          <span>Verified Educator Portal</span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white font-bold shadow-lg shadow-purple-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default TeacherSidebar;
