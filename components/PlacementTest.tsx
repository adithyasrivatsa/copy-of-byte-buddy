import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CheckCircle, Brain, Rocket, Code2 } from 'lucide-react';

interface Props {
  onComplete: (level: 'Beginner' | 'Intermediate' | 'Advanced') => void;
}

export const PlacementTest: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: "Have you ever written code before?",
      options: [
        { text: "Nope, never!", points: 0 },
        { text: "A little bit (HTML/CSS)", points: 1 },
        { text: "Yes, I know some Python/JS", points: 2 }
      ]
    },
    {
      question: "What does `x = 10` do in Python?",
      options: [
        { text: "Checks if x equals 10", points: 0 },
        { text: "Stores the value 10 in x", points: 2 },
        { text: "Prints 10", points: 0 }
      ]
    },
    {
      question: "Which of these is a Loop?",
      options: [
        { text: "if x > 5:", points: 0 },
        { text: "print('Hello')", points: 0 },
        { text: "for i in range(5):", points: 2 }
      ]
    }
  ];

  const handleAnswer = (points: number) => {
    const newScore = score + points;
    setScore(newScore);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Finished
      let level: 'Beginner' | 'Intermediate' | 'Advanced' = 'Beginner';
      if (newScore >= 5) level = 'Advanced';
      else if (newScore >= 2) level = 'Intermediate';
      else level = 'Beginner';
      
      onComplete(level);
    }
  };

  const currentQ = questions[step];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
           </div>
           <h1 className="text-2xl font-black mb-2">Quick Check</h1>
           <p className="text-slate-400 text-sm">Let's find the perfect starting point for you.</p>
        </div>

        <div className="mb-6">
           <div className="flex justify-between text-xs font-bold text-slate-500 mb-2 uppercase">
              <span>Question {step + 1}</span>
              <span>{questions.length} Total</span>
           </div>
           <h2 className="text-xl font-bold mb-6">{currentQ.question}</h2>
           
           <div className="space-y-3">
              {currentQ.options.map((opt, idx) => (
                 <button
                   key={idx}
                   onClick={() => handleAnswer(opt.points)}
                   className="w-full text-left p-4 rounded-xl bg-slate-700 hover:bg-slate-600 border-2 border-slate-600 hover:border-indigo-500 transition-all font-medium"
                 >
                    {opt.text}
                 </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};