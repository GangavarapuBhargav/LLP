import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ShieldCheck, Download, Search, CheckCircle2 } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import StudentSidebar from '../../components/layout/StudentSidebar';
import { MOCK_CERTIFICATES } from '../../services/api';

const CertificatesPage = () => {
  const navigate = useNavigate();
  const [searchCode, setSearchCode] = useState('');
  const [verifiedCert, setVerifiedCert] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const found = MOCK_CERTIFICATES.find(c => c.id.toLowerCase() === searchCode.trim().toLowerCase());
    if (found) setVerifiedCert(found);
    else setVerifiedCert('not-found');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
      <StudentSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Verified Achievements
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight">Certificates & Credentials</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Download and verify your accredited course completion certificates.
            </p>
          </div>

          {/* Certificate Search & Verification Widget */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 to-purple-900 text-white space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              <h3 className="font-bold text-lg">Public Certificate Verification</h3>
            </div>
            <p className="text-xs text-indigo-200">
              Enter any Lingora Certificate ID (e.g., <code className="font-mono bg-white/10 px-1.5 py-0.5 rounded">CERT-LINGORA-8821</code>) to authenticate student credentials.
            </p>

            <form onSubmit={handleVerify} className="flex gap-2 max-w-lg">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  placeholder="Enter Certificate ID..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md"
              >
                Verify ID
              </button>
            </form>

            {verifiedCert && verifiedCert !== 'not-found' && (
              <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-xs space-y-1 text-emerald-200 animate-in fade-in">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Certificate Authenticated & Valid
                </div>
                <div>Issued to: <b>{verifiedCert.studentName}</b> for <b>{verifiedCert.courseName}</b> on {verifiedCert.issueDate}</div>
              </div>
            )}

            {verifiedCert === 'not-found' && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-xs text-rose-200">
                No certificate record found for "{searchCode}".
              </div>
            )}
          </div>

          {/* Earned Certificates List */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">Your Earned Certificates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_CERTIFICATES.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base">{cert.courseName}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Instructor: {cert.instructor}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400">
                      {cert.id}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span>Issued: {cert.issueDate}</span>
                    <span className="font-bold text-emerald-500">Grade: {cert.grade} ({cert.score})</span>
                  </div>

                  <button
                    onClick={() => navigate(`/student/certificates/view/${cert.id}`)}
                    className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                  >
                    <Download className="w-4 h-4" /> View & Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CertificatesPage;
