import React, { useState } from 'react';
import { Lock, Check } from 'lucide-react';
import { PrivacyModal } from './PrivacyModal';

interface Props {
  onContinue: () => void;
}

export const PrivacyScreen: React.FC<Props> = ({ onContinue }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      {/* Container (Centered Card) */}
      <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-8 max-w-sm w-full animate-in fade-in zoom-in duration-500 relative overflow-hidden">
        
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Your Privacy Comes First</h1>
          <p className="text-slate-600 leading-relaxed text-sm">
            ByteBuddy runs fully on your device.<br/>
            Your API key, progress, and personal data never leave your browser.<br/>
            <strong>No servers. No database. No tracking. Ever.</strong>
          </p>
        </div>

        {/* Checklist */}
        <div className="space-y-4 mb-8">
          {[
            "Stored locally on your device",
            "We never receive or view your API key",
            "Only your browser talks to the Gemini API"
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5 bg-green-100 p-1 rounded-full">
                <Check className="w-3 h-3 text-green-600 stroke-[3]" />
              </div>
              <span className="text-sm font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>

        {/* Subtext */}
        <p className="text-xs text-slate-400 text-center mb-6">
          "Clearing your browser data will reset your progress."
        </p>

        {/* Actions */}
        <div className="space-y-3">
          <button 
            onClick={onContinue}
            className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-[4px] transition-all flex items-center justify-center gap-2"
          >
            Continue <span className="opacity-70">→</span> Enter API Key
          </button>
          
          <button 
            onClick={() => setShowModal(true)}
            className="w-full text-slate-500 hover:text-slate-800 text-sm font-semibold py-2"
          >
            Learn More
          </button>
        </div>
      </div>

      {showModal && <PrivacyModal onClose={() => setShowModal(false)} />}
    </div>
  );
};