import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  Clock, CheckCircle2, XCircle, ArrowRight, ArrowLeft, 
  Sparkles, Award, RefreshCw, ChevronLeft 
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import { MOCK_QUIZZES } from '../../services/api';

const QuizTakePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const quiz = MOCK_QUIZZES.find(q => q.id === Number(id)) || MOCK_QUIZZES[0];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(quiz.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleQuizSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  const handleSelectOption = (questionId, optionIndex) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleQuizSubmit = () => {
    let totalCorrect = 0;
    quiz.questions.forEach(q => {
      if (selectedAnswers[q.id] === q.answerIndex) {
        totalCorrect += 1;
      }
    });
    const calculatedScore = Math.round((totalCorrect / quiz.questions.length) * 100);
    setScore(calculatedScore);
    setSubmitted(true);

    if (calculatedScore >= quiz.passScore) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const currentQ = quiz.questions[currentIdx];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Quiz Header & Timer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Quiz Assessment
            </span>
            <h1 className="text-xl font-bold">{quiz.title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-mono font-bold text-sm">
              <Clock className="w-4 h-4" />
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>

            {!submitted && (
              <button
                onClick={handleQuizSubmit}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-500">
            <span>Question {currentIdx + 1} of {quiz.questions.length}</span>
            <span>{Math.round(((currentIdx + 1) / quiz.questions.length) * 100)}% Progress</span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-md space-y-6">
          <div className="text-lg font-bold">
            {currentIdx + 1}. {currentQ.question}
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentQ.id] === optIdx;
              const isCorrect = currentQ.answerIndex === optIdx;

              let optionStyle = 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-slate-50 dark:bg-slate-900';

              if (isSelected) {
                optionStyle = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20 font-bold';
              }

              if (submitted) {
                if (isCorrect) {
                  optionStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (isSelected && !isCorrect) {
                  optionStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                }
              }

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(currentQ.id, optIdx)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between text-sm ${optionStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-slate-200/60 dark:bg-slate-800 flex items-center justify-center font-bold text-xs">
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{option}</span>
                  </div>

                  {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                  {submitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                </div>
              );
            })}
          </div>

          {/* Explanation if submitted */}
          {submitted && (
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200 space-y-1">
              <span className="font-bold">Explanation:</span>
              <p>{currentQ.explanation}</p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={() => setCurrentIdx(prev => Math.min(quiz.questions.length - 1, prev + 1))}
              disabled={currentIdx === quiz.questions.length - 1}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 flex items-center gap-1"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Result Score Modal */}
        {submitted && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-6 shadow-2xl animate-in zoom-in-95">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 mx-auto flex items-center justify-center text-white text-3xl shadow-xl">
                {score >= quiz.passScore ? '🎉' : '📚'}
              </div>

              <div>
                <h3 className="text-2xl font-extrabold">
                  {score >= quiz.passScore ? 'Congratulations!' : 'Keep Practicing!'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  You scored <span className="font-bold text-indigo-600 dark:text-indigo-400 text-base">{score}%</span> (Pass requirement: {quiz.passScore}%)
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Correct Answers:</span>
                  <span className="font-bold text-emerald-500">{Math.round((score / 100) * quiz.questions.length)} / {quiz.questions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">XP Earned:</span>
                  <span className="font-bold text-amber-500">+{score >= quiz.passScore ? 50 : 15} XP</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => { setSubmitted(false); setSelectedAnswers({}); setCurrentIdx(0); setTimeLeft(quiz.durationMinutes * 60); }}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" /> Retake
                </button>
                <button
                  onClick={() => navigate('/student')}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
                >
                  Return Dashboard
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default QuizTakePage;
