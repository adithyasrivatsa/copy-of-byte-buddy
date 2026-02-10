import React, { useEffect, useState } from 'react';
import { Lesson, UserProfile } from '../types';
import { CURRICULUM } from '../data/curriculum';
import { ThemeClasses } from '../utils/theme';
import { generateLesson, evaluateCodeSubmission } from '../services/geminiService';
import { CheckCircle, XCircle, Heart, X, Play, Loader2, RotateCcw } from 'lucide-react';

interface Props {
  user: UserProfile;
  theme: ThemeClasses;
  topicId: string;
  onComplete: (xpGained: number, success: boolean) => void;
  onExit: () => void;
}

export const LessonView: React.FC<Props> = ({ user, theme, topicId, onComplete, onExit }) => {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Quiz State
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // Coding State
  const [userCode, setUserCode] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Determine mastery to decide mode
  const currentMastery = user.topicMastery[topicId] || 0;
  // If mastery is 0, do Theory. If mastery > 0, do Drill.
  const mode: 'theory' | 'drill' = currentMastery > 0 ? 'drill' : 'theory';

  let topicTitle = topicId;
  for (const mod of CURRICULUM) {
    const found = mod.topics.find(t => t.id === topicId);
    if (found) {
      topicTitle = found.title;
      break;
    }
  }

  useEffect(() => {
    let mounted = true;
    const fetchLesson = async () => {
      try {
        const data = await generateLesson(user, topicTitle, mode);
        if (mounted) {
          setLesson(data);
          if (data.type === 'drill' && data.challenge) {
            setUserCode(data.challenge.starterCode || "# Type your code here");
          }
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.error(err);
          setLoading(false);
        }
      }
    };
    fetchLesson();
    return () => { mounted = false; };
  }, [user, topicTitle, mode]);

  // Quiz Answer Handler
  const handleQuizAnswer = (index: number) => {
    if (selectedOption !== null || !lesson?.quiz) return;
    setSelectedOption(index);
    const correct = index === lesson.quiz.correctIndex;
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  // Code Submit Handler
  const handleCodeSubmit = async () => {
    if (!lesson?.challenge) return;
    setEvaluating(true);
    try {
        const result = await evaluateCodeSubmission(user.apiKey, userCode, lesson.challenge.instructions, lesson.topic);
        setIsCorrect(result.correct);
        setFeedback(result.feedback);
        setShowFeedback(true);
    } catch (e) {
        setFeedback("Error checking code. Please try again.");
    } finally {
        setEvaluating(false);
    }
  };

  const handleContinue = () => {
    // XP calculation: 15 base. +5 bonus if drill.
    const xp = isCorrect ? (mode === 'drill' ? 20 : 15) : 0;
    onComplete(xp, !!isCorrect);
  };

  if (loading) {
    return (
      <div className={`fixed inset-0 ${theme.bgApp} z-50 flex flex-col items-center justify-center space-y-6`}>
        <div className={`w-16 h-16 border-4 ${user.preferredTheme === 'anime' ? 'border-pink-400' : 'border-blue-500'} border-t-transparent rounded-full animate-spin`}></div>
        <p className={`${theme.textSub} animate-pulse font-medium`}>
           {mode === 'drill' ? 'Preparing Coding Challenge...' : 'Crafting Lesson...'}
        </p>
      </div>
    );
  }

  if (!lesson) return null;

  return (
    <div className={`fixed inset-0 ${theme.bgApp} z-50 flex flex-col`}>
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-white/5">
        <button onClick={onExit} className={`${theme.textSub} hover:${theme.textMain} transition-colors`}>
          <X className="w-6 h-6" />
        </button>
        
        {/* Progress */}
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${theme.cardBorder}`}>
           <span className={`text-xs font-bold uppercase ${mode === 'drill' ? 'text-orange-400' : 'text-blue-400'}`}>
             {mode === 'drill' ? 'Coding Mode' : 'Learn Mode'}
           </span>
        </div>

        <div className="flex items-center gap-1 text-red-500 font-bold">
          <Heart className="w-6 h-6 fill-current" />
          <span>{user.hearts}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-48 pt-4">
        <h1 className={`text-xl font-black ${theme.textMain} mb-2 leading-tight`}>{lesson.concept}</h1>
        
        {/* Explanation Bubble */}
        <div className="flex gap-3 mb-6">
            <div className={`min-w-[4px] rounded-full ${mode === 'drill' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
            <p className={`${theme.textSub} text-lg leading-relaxed`}>{lesson.explanation}</p>
        </div>

        {/* --- THEORY MODE: Code Example + Quiz --- */}
        {mode === 'theory' && (
          <>
            <div className={`rounded-xl p-4 border shadow-md mb-8 relative overflow-hidden ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="flex justify-between items-center mb-2">
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Example</span>
              </div>
              <pre className={`font-mono text-sm overflow-x-auto whitespace-pre-wrap leading-relaxed ${theme.textMain}`}>
                {lesson.pythonCode}
              </pre>
            </div>

            {lesson.quiz && (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className={`font-bold ${theme.textMain}`}>
                    Quiz: {lesson.quiz.question}
                </h2>
                <div className="space-y-3">
                    {lesson.quiz.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrectAnswer = idx === lesson.quiz?.correctIndex;
                    const showStatus = selectedOption !== null;

                    let borderClass = `${theme.cardBorder} border-b-4 active:border-b-0 active:translate-y-[4px]`;
                    let bgClass = `${theme.cardBg} hover:opacity-90`;
                    let textClass = theme.textMain;

                    if (showStatus) {
                        if (isSelected && isCorrectAnswer) {
                            bgClass = 'bg-green-500/20';
                            borderClass = 'border-green-500 border-2 border-b-4';
                            textClass = 'text-green-600 font-bold';
                        } else if (isSelected && !isCorrectAnswer) {
                            bgClass = 'bg-red-500/20';
                            borderClass = 'border-red-500 border-2 border-b-4';
                            textClass = 'text-red-600 font-bold';
                        } else if (isCorrectAnswer) {
                            borderClass = 'border-green-500 border-2 border-b-4 border-dashed opacity-70';
                        } else {
                            bgClass = 'opacity-50';
                            borderClass = 'border-transparent';
                        }
                    }

                    return (
                        <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        disabled={selectedOption !== null}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-200 border ${bgClass} ${borderClass} ${textClass}`}
                        >
                        <span>{option}</span>
                        </button>
                    );
                    })}
                </div>
                </div>
            )}
          </>
        )}

        {/* --- DRILL MODE: Coding Challenge --- */}
        {mode === 'drill' && lesson.challenge && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className={`${theme.cardBg} border ${theme.cardBorder} p-4 rounded-xl`}>
                    <p className={`font-bold ${theme.textMain} text-sm mb-2`}>YOUR MISSION:</p>
                    <p className={`${theme.textSub} text-sm`}>{lesson.challenge.instructions}</p>
                </div>

                <div className={`relative rounded-xl overflow-hidden border-2 ${showFeedback && isCorrect ? 'border-green-500' : (showFeedback && !isCorrect ? 'border-red-500' : theme.cardBorder)}`}>
                    <div className="bg-[#1e1e1e] px-4 py-2 flex justify-between items-center border-b border-white/10">
                        <span className="text-[10px] text-slate-400 font-mono">main.py</span>
                        <button onClick={() => setUserCode(lesson.challenge?.starterCode || "")} className="text-slate-400 hover:text-white">
                            <RotateCcw className="w-3 h-3" />
                        </button>
                    </div>
                    <textarea
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        className="w-full h-40 bg-[#0f0f0f] text-blue-200 font-mono text-sm p-4 focus:outline-none resize-none"
                        spellCheck={false}
                    />
                </div>

                <button 
                    onClick={handleCodeSubmit}
                    disabled={evaluating || showFeedback}
                    className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-lg transition-all ${
                        evaluating ? 'bg-slate-600' : 'bg-green-600 hover:bg-green-500 active:scale-95'
                    }`}
                >
                    {evaluating ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Checking...</>
                    ) : (
                        <><Play className="w-5 h-5 fill-current" /> RUN CODE</>
                    )}
                </button>
            </div>
        )}
      </div>

      {/* Bottom Sheet Feedback */}
      <div 
        className={`fixed bottom-0 left-0 w-full p-6 border-t-2 transform transition-transform duration-300 z-50 ${
          showFeedback ? 'translate-y-0' : 'translate-y-full'
        } ${isCorrect ? `bg-slate-900 border-green-500` : `bg-slate-900 border-red-500`}`}
      >
        <div className="max-w-md mx-auto">
          <div className="flex items-start gap-3 mb-4">
            {isCorrect ? (
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                <XCircle className="w-5 h-5 text-white" />
              </div>
            )}
            <div>
                <span className={`text-xl font-bold block ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {isCorrect ? 'Awesome!' : 'Oops!'}
                </span>
                {mode === 'drill' && feedback && (
                    <p className="text-sm text-slate-300 mt-1">{feedback}</p>
                )}
            </div>
          </div>
          
          <button
            onClick={handleContinue}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg active:scale-95 transition-transform ${
              isCorrect ? 'bg-green-500 hover:bg-green-400 shadow-green-900/20' : 'bg-red-500 hover:bg-red-400 shadow-red-900/20'
            }`}
          >
            {isCorrect ? 'CONTINUE' : 'TRY AGAIN'}
          </button>
        </div>
      </div>
    </div>
  );
};