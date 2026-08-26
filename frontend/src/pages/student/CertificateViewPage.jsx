import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Printer, ChevronLeft, ShieldCheck, Award, Download } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Logo from '../../components/common/Logo';
import { MOCK_CERTIFICATES } from '../../services/api';

const CertificateViewPage = () => {
  const { code } = useParams();
  const cert = MOCK_CERTIFICATES.find(c => c.id === code) || MOCK_CERTIFICATES[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#090d16] text-slate-900 dark:text-white flex flex-col">
      <div className="print:hidden">
        <Navbar />
      </div>

      <div className="max-w-5xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6 flex-1 flex flex-col justify-center">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between print:hidden">
          <Link to="/student/certificates" className="text-xs font-semibold text-slate-500 hover:text-indigo-600 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Back to Certificates
          </Link>

          <button
            onClick={handlePrint}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4" /> Print or Download PDF
          </button>
        </div>

        {/* Printable Accredited Certificate Template */}
        <div className="bg-white text-slate-900 rounded-3xl p-8 sm:p-14 shadow-2xl border-8 border-indigo-900/10 relative overflow-hidden font-serif">
          
          {/* Subtle Watermark Mesh */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-indigo-900" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-indigo-900" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-indigo-900" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-indigo-900" />

          <div className="text-center space-y-6 relative z-10">
            
            {/* Header Logo */}
            <div className="inline-block">
              <Logo size="lg" />
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-widest text-indigo-950 font-sans">
                Certificate of Completion
              </h1>
              <p className="text-xs text-slate-500 tracking-wider uppercase font-sans">
                This accredited document certifies that
              </p>
            </div>

            {/* Recipient Name */}
            <div className="py-2 border-b-2 border-slate-200 max-w-xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-indigo-900 font-sans">
                {cert.studentName}
              </h2>
            </div>

            <p className="text-sm text-slate-600 max-w-2xl mx-auto font-sans leading-relaxed">
              has successfully fulfilled all curriculum requirements, practical examinations, and oral proficiency evaluations for the course:
            </p>

            {/* Course Name */}
            <div className="py-1">
              <h3 className="text-2xl font-bold text-slate-900 font-sans">
                {cert.courseName}
              </h3>
              <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider mt-1 font-sans">
                Grade Achieved: {cert.grade} ({cert.score})
              </p>
            </div>

            {/* Signatures & Seal Section */}
            <div className="pt-10 grid grid-cols-3 gap-6 items-end font-sans">
              
              <div className="text-center space-y-1">
                <div className="font-serif italic text-lg text-indigo-950 font-bold">{cert.instructor}</div>
                <div className="border-t border-slate-300 pt-1 text-[11px] text-slate-500 font-semibold uppercase">
                  Lead Instructor
                </div>
              </div>

              {/* Gold Seal */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-500 mx-auto shadow-lg flex flex-col items-center justify-center text-indigo-950 border-4 border-white ring-2 ring-amber-400">
                  <Award className="w-8 h-8" />
                  <span className="text-[8px] font-black uppercase tracking-tighter">VERIFIED</span>
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="font-sans font-bold text-sm text-slate-900">{cert.issueDate}</div>
                <div className="border-t border-slate-300 pt-1 text-[11px] text-slate-500 font-semibold uppercase">
                  Date of Issue
                </div>
              </div>

            </div>

            {/* Verification Footer */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400 font-mono font-semibold">
              <div>Certificate ID: {cert.id}</div>
              <div>Authenticated at: lingora.edu/verify</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CertificateViewPage;
