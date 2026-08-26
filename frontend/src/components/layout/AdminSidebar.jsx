import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, Users, UserCheck, BookOpen, Globe, 
  BarChart3, Settings, Database, Activity, Sparkles 
} from 'lucide-react';
import Logo from '../common/Logo';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: 'Platform Control Panel', path: '/admin', icon: ShieldCheck },
    { label: 'User Directory', path: '/admin/users', icon: Users },
    { label: 'Teacher Approvals', path: '/admin/teachers', icon: UserCheck },
    { label: 'Course Moderation', path: '/admin/courses', icon: BookOpen },
    { label: 'Platform Telemetry', path: '/admin/analytics', icon: BarChart3 },
    { label: 'System Settings', path: '/admin/settings', icon: Settings }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#0d1322] border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between h-screen sticky top-0 z-30 transition-colors">
      <div className="p-6 space-y-6">
        <Link to="/">
          <Logo size="md" />
        </Link>

        <div className="px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
          <Activity className="w-4 h-4 text-cyan-500 animate-pulse" />
          <span>Super Admin Access</span>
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
                    ? 'bg-cyan-600 text-white font-bold shadow-lg shadow-cyan-500/20'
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

      <div className="p-4 m-4 rounded-2xl bg-slate-900 text-slate-400 border border-slate-800 text-[11px] space-y-1">
        <div className="font-bold text-white flex items-center gap-1">
          <Database className="w-3.5 h-3.5 text-cyan-400" /> PostgreSQL & Supabase
        </div>
        <div>System Health: 99.99%</div>
        <div>JWT Secret: Active</div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
