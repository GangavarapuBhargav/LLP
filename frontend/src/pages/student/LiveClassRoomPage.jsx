import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Video, Mic, MicOff, VideoOff, MessageSquare, Users, 
  Send, Hand, ShieldCheck, ChevronLeft, Download, Volume2
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';

const LiveClassRoomPage = () => {
  const { id } = useParams();

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Dr. Elena Rostova', text: 'Willkommen everyone! Today we practice German B1 modal verbs.', time: '19:01', isTeacher: true },
    { id: 2, sender: 'Bhargav', text: 'Hallo Frau Rostova! Excited for today’s speaking clinic.', time: '19:02', isTeacher: false },
    { id: 3, sender: 'Sophia Chen', text: 'Can we also review Konjunktiv II forms?', time: '19:03', isTeacher: false }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [activeRightTab, setActiveRightTab] = useState('chat');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender: 'Bhargav',
        text: inputMsg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isTeacher: false
      }
    ]);
    setInputMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Top Bar */}
      <header className="h-16 bg-slate-950 border-b border-slate-800 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/student/live-classes" className="text-slate-400 hover:text-white flex items-center gap-1 text-xs font-semibold">
            <ChevronLeft className="w-4 h-4" /> Exit Room
          </Link>
          <div className="h-4 w-px bg-slate-800" />
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h1 className="font-bold text-sm">German B1 Live Speaking Clinic</h1>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400">Jitsi Conference Engine</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800">
            <Users className="w-3.5 h-3.5 text-indigo-400" /> 18 Attending
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono">
            REC 00:24:15
          </span>
        </div>
      </header>

      {/* Main Video & Chat Grid */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left: Main Stage Stream & Controls */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 bg-slate-900 relative">
          
          {/* Main Video Screen */}
          <div className="relative flex-1 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200"
              alt="Teacher Video Stream"
              className="w-full h-full object-cover"
            />

            {/* Teacher Overlay Badge */}
            <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-bold">Dr. Elena Rostova</span>
              <span className="text-[10px] text-indigo-400 font-semibold uppercase">Instructor</span>
            </div>

            {/* Floating Student Self Tile */}
            <div className="absolute bottom-4 right-4 w-44 h-28 rounded-2xl overflow-hidden bg-slate-900 border-2 border-indigo-500 shadow-2xl">
              {videoOn ? (
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
                  alt="Student Video Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500 font-bold text-xs">
                  Camera Off
                </div>
              )}
              <div className="absolute bottom-2 left-2 text-[10px] font-semibold bg-black/60 px-1.5 py-0.5 rounded text-white">
                You (Bhargav)
              </div>
            </div>
          </div>

          {/* Bottom Call Control Bar */}
          <div className="mt-4 flex items-center justify-center gap-4 py-3 px-6 bg-slate-950 rounded-2xl border border-slate-800 max-w-xl mx-auto w-full">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`p-3 rounded-full transition-colors ${
                micOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'
              }`}
              title="Toggle Microphone"
            >
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`p-3 rounded-full transition-colors ${
                videoOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'
              }`}
              title="Toggle Camera"
            >
              {videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setHandRaised(!handRaised)}
              className={`p-3 rounded-full transition-colors ${
                handRaised ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}
              title="Raise Hand"
            >
              <Hand className="w-5 h-5" />
            </button>

            <Link
              to="/student/live-classes"
              className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition-all"
            >
              Leave Class
            </Link>
          </div>
        </div>

        {/* Right Panel: Live Chat & Resources */}
        <div className="w-full lg:w-96 bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between">
          
          {/* Tabs header */}
          <div className="flex items-center border-b border-slate-800 p-2 gap-1">
            <button
              onClick={() => setActiveRightTab('chat')}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                activeRightTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" /> Live Chat
            </button>
            <button
              onClick={() => setActiveRightTab('resources')}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                activeRightTab === 'resources' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Download className="w-3.5 h-3.5" /> Resources
            </button>
          </div>

          {/* Tab Content: Live Chat */}
          {activeRightTab === 'chat' && (
            <div className="flex-1 flex flex-col justify-between p-4 overflow-hidden">
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {chatMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-2xl text-xs space-y-1 ${
                      msg.isTeacher
                        ? 'bg-indigo-950/80 border border-indigo-800 text-indigo-100'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span className={msg.isTeacher ? 'text-indigo-400' : 'text-cyan-400'}>{msg.sender}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{msg.time}</span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="pt-3 border-t border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* Tab Content: Session Resources */}
          {activeRightTab === 'resources' && (
            <div className="p-4 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Class Handouts</h4>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">B1_ModalVerbs_Clinic_Slides.pdf</div>
                    <div className="text-[10px] text-slate-400">2.4 MB</div>
                  </div>
                  <Download className="w-4 h-4 text-indigo-400 cursor-pointer" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveClassRoomPage;
