import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, Video, FileText, CheckSquare, 
  Award, MessageSquare, Bell, User, Settings, Sparkles, Compass
} from 'lucide-react';
import Logo from '../common/Logo';

const StudentSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/student', icon: LayoutDashboard },
    { label: 'My Learning', path: '/student/my-learning', icon: BookOpen },
    { label: 'Explore Courses', path: '/courses', icon: Compass },
    { label: 'Live Classes', path: '/student/live-classes', icon: Video },
    { label: 'Assignments', path: '/student/assignments', icon: FileText },
    { label: 'Quizzes', path: '/student/quizzes', icon: CheckSquare },
    { label: 'Certificates', path: '/student/certificates', icon: Award },
    { label: 'Messages', path: '/student/messages', icon: MessageSquare },
    { label: 'Settings', path: '/student/settings', icon: Settings }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#0d1322] border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between h-screen sticky top-0 z-30 transition-colors">
      <div className="p-6 space-y-6">
        <Link to="/">
          <Logo size="md" />
        </Link>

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
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/20'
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

      {/* AI Assistant Banner */}
      <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-purple-950 text-white space-y-2 text-xs border border-indigo-800">
        <div className="flex items-center gap-1.5 font-bold text-indigo-300">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Lingora AI Tutor</span>
        </div>
        <p className="text-slate-300 text-[11px] leading-relaxed">
          Need quick grammar or translation help? Ask Lingora AI inside any lesson!
        </p>
      </div>
    </aside>
  );
};

export default StudentSidebar;
