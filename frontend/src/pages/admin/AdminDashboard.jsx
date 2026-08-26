import React, { useState } from 'react';
import { 
  Users, UserCheck, BookOpen, Video, Activity, 
  CheckCircle2, XCircle, Search, Filter, ShieldCheck, 
  TrendingUp, BarChart2, Star, Trash2 
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import AdminSidebar from '../../components/layout/AdminSidebar';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [pendingTeachers, setPendingTeachers] = useState([
    { id: 10, name: 'Dr. Lucas Vance', email: 'lucas.vance@uni.edu', language: 'French', exp: '8 years', status: 'Pending Review' },
    { id: 11, name: 'Mei Lin Tanaka', email: 'mei.tanaka@tokyo.ac.jp', language: 'Japanese', exp: '5 years', status: 'Pending Review' }
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: 'Bhargav Gangavarapu', email: 'bhargav@lingora.com', role: 'student', active: true, joined: 'Aug 2026' },
    { id: 2, name: 'Dr. Elena Rostova', email: 'elena.rostova@lingora.com', role: 'teacher', active: true, joined: 'Jul 2026' },
    { id: 3, name: 'Sarah Chen', email: 'admin@lingora.com', role: 'admin', active: true, joined: 'Jan 2026' },
    { id: 4, name: 'Carlos Rivera', email: 'carlos@spanishfit.com', role: 'teacher', active: true, joined: 'May 2026' },
    { id: 5, name: 'Aarav Sharma', email: 'aarav@hindi.edu', role: 'student', active: false, joined: 'Aug 2026' }
  ]);

  const approveTeacher = (id) => {
    setPendingTeachers(prev => prev.filter(t => t.id !== id));
  };

  const toggleUserActive = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
          
          {/* Top Bar Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Platform Super Admin
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight">Lingora Telemetry & Control Panel</h1>
            </div>

            <div className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-semibold">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'overview' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Analytics & Growth
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'users' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                User Directory
              </button>
              <button
                onClick={() => setActiveTab('teachers')}
                className={`px-4 py-2 rounded-xl transition-all relative ${
                  activeTab === 'teachers' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Teacher Queue
                {pendingTeachers.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                    {pendingTeachers.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-semibold">
                    <span>Total Registered Users</span>
                    <Users className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="text-3xl font-extrabold">15,420</div>
                  <div className="text-[11px] text-emerald-500 font-semibold">+1,240 this week</div>
                </div>

                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-semibold">
                    <span>Verified Teachers</span>
                    <UserCheck className="w-5 h-5 text-purple-500" />
                  </div>
                  <div className="text-3xl font-extrabold">184 Instructors</div>
                  <div className="text-[11px] text-cyan-500 font-semibold">2 Applications pending</div>
                </div>

                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-semibold">
                    <span>Published Courses</span>
                    <BookOpen className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div className="text-3xl font-extrabold">210 Courses</div>
                  <div className="text-[11px] text-indigo-500 font-semibold">7 Popular featured</div>
                </div>

                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-semibold">
                    <span>Active Live Classes</span>
                    <Video className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="text-3xl font-extrabold">28 Live Sessions</div>
                  <div className="text-[11px] text-emerald-500 font-semibold">Jitsi conference active</div>
                </div>
              </div>

              {/* Graphical Visualizations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* SVG User Growth Chart */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base">User Growth & Enrolment Metric</h3>
                    <span className="text-xs text-cyan-500 font-semibold">2026 Monthly Trend</span>
                  </div>

                  <div className="h-52 w-full pt-4">
                    <svg className="w-full h-full text-cyan-500 overflow-visible" viewBox="0 0 500 150">
                      <path
                        d="M 0 130 Q 100 110, 200 80 T 400 30 T 500 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      {/* Gradient fill underneath */}
                      <path
                        d="M 0 130 Q 100 110, 200 80 T 400 30 T 500 10 L 500 150 L 0 150 Z"
                        fill="url(#chart-grad)"
                        opacity="0.2"
                      />
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Aug (Now)</span>
                  </div>
                </div>

                {/* Language Popularity Distribution */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
                  <h3 className="font-bold text-base">Language Learner Distribution</h3>
                  <div className="space-y-3 pt-2 text-xs">
                    {[
                      { lang: 'Spanish', count: '3.1M', pct: 85, color: 'bg-red-500' },
                      { lang: 'English', count: '2.4M', pct: 70, color: 'bg-blue-500' },
                      { lang: 'French', count: '1.8M', pct: 55, color: 'bg-indigo-500' },
                      { lang: 'Japanese', count: '1.5M', pct: 45, color: 'bg-rose-500' },
                      { lang: 'German', count: '1.2M', pct: 38, color: 'bg-amber-500' }
                    ].map((item) => (
                      <div key={item.lang} className="space-y-1">
                        <div className="flex justify-between font-bold">
                          <span>{item.lang}</span>
                          <span className="text-slate-400">{item.count} learners</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* User Directory Tab */}
          {activeTab === 'users' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by user name or email..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold focus:outline-none"
                  >
                    <option value="all">All Roles</option>
                    <option value="student">Students</option>
                    <option value="teacher">Teachers</option>
                    <option value="admin">Admins</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Account Status</th>
                      <th className="py-3 px-4">Joined Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                          <div className="text-slate-400 text-[11px]">{u.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            u.active
                              ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                              : 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400'
                          }`}>
                            {u.active ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">{u.joined}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => toggleUserActive(u.id)}
                            className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            {u.active ? 'Deactivate' : 'Reactivate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* Teacher Applications Queue */}
          {activeTab === 'teachers' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <h3 className="font-bold text-base">Teacher Applications Needing Approval</h3>
              {pendingTeachers.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  No pending teacher applications in queue.
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingTeachers.map(t => (
                    <div key={t.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-sm">{t.name}</div>
                        <div className="text-xs text-slate-400">{t.email} • Language: {t.language} ({t.exp} teaching exp)</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveTeacher(t.id)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Approve Teacher
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
