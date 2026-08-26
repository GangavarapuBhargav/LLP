import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart, Shield, Sparkles } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mt-4">
              Lingora is an AI-enhanced language learning platform bridging global communication through live instruction, interactive lessons, and smart progress analytics.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/80 text-indigo-400 border border-indigo-800">
                <Sparkles className="w-3.5 h-3.5" /> AI-Powered Platform
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
                <Shield className="w-3.5 h-3.5" /> Verified Certificates
              </span>
            </div>
          </div>

          {/* Popular Languages */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Languages</h4>
            <ul className="space-y-2.5 text-sm">
              {['English', 'German', 'French', 'Spanish', 'Japanese', 'Korean', 'Hindi'].map(lang => (
                <li key={lang}>
                  <Link to="/courses" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 opacity-50" /> {lang}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/courses" className="hover:text-indigo-400 transition-colors">Course Catalog</Link></li>
              <li><Link to="/live-classes" className="hover:text-indigo-400 transition-colors">Live Speaking Clinics</Link></li>
              <li><Link to="/student" className="hover:text-indigo-400 transition-colors">Student Dashboard</Link></li>
              <li><Link to="/teacher" className="hover:text-indigo-400 transition-colors">Teach on Lingora</Link></li>
              <li><Link to="/student/certificates" className="hover:text-indigo-400 transition-colors">Verify Certificate</Link></li>
            </ul>
          </div>

          {/* Institution & Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Supabase Data Flow</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy & Terms</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Lingora Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for modern global learners.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
