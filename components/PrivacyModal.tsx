import React from 'react';
import { X, Shield, Server, Database, Key, Globe, Trash2 } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const PrivacyModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 font-sans">
      <div className="bg-white text-slate-800 rounded-3xl w-full max-w-lg h-[85vh] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Shield className="w-6 h-6 text-green-600" />
            Full Transparency
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          <section>
            <h3 className="font-bold text-lg mb-2 text-slate-900">🔒 How ByteBuddy Works</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              ByteBuddy is a fully client-side app. This means everything happens inside your browser, on your device, and nowhere else.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We do not have a backend server, database, logging system, or analytics. We physically cannot see your API key, conversations, progress, or personal data.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2 text-green-700">🟩 What We Store</h3>
            <p className="text-slate-600 text-sm mb-2">All data is stored locally on your device using your browser’s <code>localStorage</code>:</p>
            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1 ml-2">
              <li>Your learning progress</li>
              <li>Completed modules</li>
              <li>Hearts, XP, streaks</li>
              <li>Preferences & selected theme</li>
              <li>Personalization (age group, interests, etc.)</li>
              <li>Your Gemini API key</li>
            </ul>
            <p className="text-xs text-slate-500 mt-2 italic">This information never leaves your device unless you manually export it.</p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2 text-red-600">🟥 What We Do NOT Store</h3>
            <p className="text-slate-600 text-sm mb-2">ByteBuddy does not:</p>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Store anything on a server</div>
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Send data to us</div>
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Save logs</div>
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Track analytics</div>
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Use cookies</div>
              <div className="flex items-center gap-2"><X className="w-4 h-4 text-red-400"/> Record chats</div>
            </div>
            <p className="text-sm text-slate-600 mt-2">
              There is no database and no online storage whatsoever.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Globe className="w-5 h-5 text-blue-500"/> External Services</h3>
            <p className="text-slate-600 text-sm mb-2">The only network request made is:</p>
            <div className="bg-slate-100 p-3 rounded-lg font-mono text-xs text-slate-700 mb-3 break-all">
              Your device → Google Gemini API<br/>
              (generativelanguage.googleapis.com)
            </div>
            <p className="text-slate-600 text-sm">
              This call is required for the AI to generate lessons, explanations, and chat responses. Your browser sends the request directly to Google using your API key. ByteBuddy is not in the middle.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Trash2 className="w-5 h-5 text-slate-500"/> Clearing Data</h3>
            <p className="text-slate-600 text-sm">
              If you clear your browser cache/data, all your progress is erased because everything is stored locally. You can use the Backup feature in your Profile to save your data.
            </p>
          </section>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors"
          >
            Understood
          </button>
        </div>

      </div>
    </div>
  );
};