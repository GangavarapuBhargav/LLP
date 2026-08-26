import React from 'react';

const Logo = ({ size = 'md', className = '' }) => {
  const dimensions = {
    sm: { icon: 'w-7 h-7', text: 'text-lg', badge: 'text-[10px] px-1.5 py-0.5' },
    md: { icon: 'w-9 h-9', text: 'text-xl', badge: 'text-xs px-2 py-0.5' },
    lg: { icon: 'w-12 h-12', text: 'text-3xl', badge: 'text-xs px-2.5 py-1' }
  }[size] || { icon: 'w-9 h-9', text: 'text-xl', badge: 'text-xs px-2 py-0.5' };

  return (
    <div className={`inline-flex items-center gap-2.5 group cursor-pointer select-none ${className}`}>
      <div className={`relative ${dimensions.icon} flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-0.5 shadow-md shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105`}>
        <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center overflow-hidden relative">
          {/* Subtle animated globe grid effect inside logo */}
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:6px_6px]" />
          
          <svg className="w-5/6 h-5/6 text-white relative z-10" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Globe line */}
            <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" className="opacity-40" />
            {/* Stylized L speech bubble */}
            <path
              d="M10 8C10 6.89543 10.8954 6 12 6H20C21.1046 6 22 6.89543 22 8V16C22 17.1046 21.1046 18 20 18H14L10 22V8Z"
              fill="url(#logo-grad)"
              className="drop-shadow-sm"
            />
            {/* Connection node dot */}
            <circle cx="21" cy="21" r="3" fill="#22d3ee" className="animate-pulse" />
            <defs>
              <linearGradient id="logo-grad" x1="10" y1="6" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#818cf8" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      <div className="flex items-center gap-1.5">
        <span className={`font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent ${dimensions.text}`}>
          Lingora
        </span>
        <span className={`rounded-full font-semibold bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-400/20 dark:to-purple-400/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 ${dimensions.badge}`}>
          AI
        </span>
      </div>
    </div>
  );
};

export default Logo;
