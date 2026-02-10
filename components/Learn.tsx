import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ThemeClasses } from '../utils/theme';
import { simulateCodeExecution } from '../services/geminiService';
import { Terminal, RotateCcw, Box } from 'lucide-react';

interface Props {
  user: UserProfile;
  theme: ThemeClasses;
}

const DEFAULT_CODE = `# Practice your Python skills here!
# Try creating a list or a loop.

my_list = ["Byte", "Buddy", "AI"]
for item in my_list:
    print(f"Hello {item}!")
`;

export const Learn: React.FC<Props> = ({ user, theme }) => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Byte is thinking...');
    try {
      const result = await simulateCodeExecution(user.apiKey, code);
      setOutput(result);
    } catch (error) {
      setOutput('Error: Could not connect to AI service.');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${theme.bgApp} pb-20`}>
       <div className={`${theme.cardBg} p-4 border-b ${theme.cardBorder} flex justify-between items-center sticky top-0`}>
          <div className="flex items-center gap-2">
            <Box className={`w-6 h-6 ${theme.accent}`} />
            <h1 className={`font-bold ${theme.textMain} text-lg`}>Playground</h1>
          </div>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className={`${theme.buttonPrimary} py-2 px-6 font-bold disabled:opacity-50`}
          >
            {isRunning ? 'RUNNING...' : 'RUN'}
          </button>
       </div>

       <div className="flex-1 flex flex-col p-4 gap-4">
          <div className={`flex-1 ${theme.cardBg} rounded-2xl border ${theme.cardBorder} overflow-hidden flex flex-col shadow-xl`}>
             <div className="bg-opacity-50 border-b border-opacity-10 border-white px-4 py-2 text-xs opacity-70 font-mono flex justify-between items-center">
                <span className={theme.textSub}>main.py</span>
                <button onClick={() => setCode(DEFAULT_CODE)} className={`${theme.textSub} hover:${theme.textMain}`}>
                   <RotateCcw className="w-3 h-3" />
                </button>
             </div>
             <textarea
               value={code}
               onChange={(e) => setCode(e.target.value)}
               className={`flex-1 w-full bg-transparent p-4 font-mono text-sm ${theme.textMain} focus:outline-none resize-none`}
               spellCheck={false}
             />
          </div>

          <div className={`h-1/3 ${user.preferredTheme === 'standard' ? 'bg-slate-950 border-slate-800' : 'bg-black/90 border-black'} rounded-2xl border p-4 font-mono text-sm shadow-inner overflow-y-auto`}>
             <div className="text-slate-500 text-[10px] uppercase tracking-wider mb-2 font-bold">Terminal Output</div>
             <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
          </div>
       </div>
    </div>
  );
};