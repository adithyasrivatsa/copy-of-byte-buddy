import React, { useState } from 'react';
import { User, MessageSquare, Terminal, Map, ArrowRight, X } from 'lucide-react';

interface Props {
  onFinish: () => void;
}

export const GuidedTour: React.FC<Props> = ({ onFinish }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to ByteBuddy!",
      text: "I'm your AI Tutor. I'm here to teach you Python from scratch in bite-sized pieces.",
      icon: <span className="text-4xl">👋</span>,
      position: "center"
    },
    {
      title: "Your Curriculum",
      text: "This is your map. Tap a module to expand it and start a lesson. We start with the absolute basics!",
      icon: <Map className="w-8 h-8 text-blue-400" />,
      position: "top"
    },
    {
      title: "Stuck? Ask Chat!",
      text: "Go to the Chat tab anytime to ask doubts. I'm personalized to your interests!",
      icon: <MessageSquare className="w-8 h-8 text-green-400" />,
      position: "bottom-chat"
    },
    {
      title: "Practice Code",
      text: "Use the 'Learn' tab to write and run your own Python code experiments.",
      icon: <Terminal className="w-8 h-8 text-yellow-400" />,
      position: "bottom-learn"
    },
    {
      title: "Settings & API Key",
      text: "Visit your Profile to change your API Key or switch themes.",
      icon: <User className="w-8 h-8 text-purple-400" />,
      position: "bottom-profile"
    }
  ];

  const currentStep = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto flex flex-col">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onFinish} />

      {/* Content Container - Positioning logic */}
      <div className={`relative z-50 flex-1 flex flex-col p-6
         ${currentStep.position === 'center' ? 'items-center justify-center' : ''}
         ${currentStep.position === 'top' ? 'items-center justify-start pt-32' : ''}
         ${currentStep.position.startsWith('bottom') ? 'items-center justify-end pb-32' : ''}
      `}>
         
         <div className="bg-white text-slate-900 p-6 rounded-3xl max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-300 relative">
            <button onClick={onFinish} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">
               <X className="w-5 h-5" />
            </button>

            <div className="mb-4 flex justify-center">
               <div className="bg-slate-100 p-4 rounded-full">
                  {currentStep.icon}
               </div>
            </div>

            <h3 className="text-xl font-black text-center mb-2">{currentStep.title}</h3>
            <p className="text-center text-slate-600 mb-6 leading-relaxed">
               {currentStep.text}
            </p>

            <div className="flex justify-between items-center">
               <div className="flex gap-1">
                  {steps.map((_, i) => (
                     <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === step ? 'bg-indigo-600 w-4' : 'bg-slate-300'} transition-all`} />
                  ))}
               </div>
               <button 
                 onClick={handleNext}
                 className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all"
               >
                 {step === steps.length - 1 ? 'Let\'s Go!' : 'Next'} <ArrowRight className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};