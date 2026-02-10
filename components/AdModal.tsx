import React, { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  type: 'timer' | 'reward'; // 'timer' = forced every 10m, 'reward' = voluntary
  message?: string;
  onClose: () => void;
  onReward?: () => void;
}

export const AdModal: React.FC<Props> = ({ isOpen, type, message, onClose, onReward }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2; // 50 ticks * ~60ms = ~3 seconds ad
        });
      }, 60);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (progress >= 100) {
      if (onReward) onReward();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative">
        {/* Ad Content */}
        <div className="h-64 bg-gradient-to-br from-indigo-500 to-purple-600 flex flex-col items-center justify-center text-white p-6 text-center">
          <h2 className="text-2xl font-black mb-2 tracking-tight">ADVERTISEMENT</h2>
          <p className="text-indigo-100 text-sm mb-6">
            {message || "Support ByteBuddy to keep learning for free!"}
          </p>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
            <span className="text-3xl">🚀</span>
          </div>
        </div>

        {/* Footer / Actions */}
        <div className="p-6 bg-slate-50">
          <div className="w-full h-2 bg-slate-200 rounded-full mb-4 overflow-hidden">
            <div 
              className="h-full bg-indigo-600 transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <button
            onClick={handleClose}
            disabled={progress < 100}
            className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${
              progress < 100 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-green-500 hover:bg-green-600 text-white shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-[4px]'
            }`}
          >
            {progress < 100 ? `Watching... ${Math.floor(progress)}%` : 'Collect Reward'}
          </button>
        </div>
        
        {/* Fake close for timer ads (optional, usually ads are unskippable) */}
        {type === 'timer' && progress >= 100 && (
           <button onClick={handleClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
             <X className="w-6 h-6" />
           </button>
        )}
      </div>
    </div>
  );
};