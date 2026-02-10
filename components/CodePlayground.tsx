import React, { useState } from 'react';
import { UserProfile } from '../types';
import { simulateCodeExecution } from '../services/geminiService';
import { Play, Terminal, RotateCcw } from 'lucide-react';

interface Props {
  user: UserProfile;
}

const DEFAULT_CODE = `# Write Python code here
stack = []
stack.append(10)
stack.append(20)
print("Popped:", stack.pop())
print("Stack:", stack)`;

export const CodePlayground: React.FC<Props> = ({ user }) => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Analyzing...');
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
    <div className="flex flex-col h-[calc(100vh-80px)] p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-white font-bold flex items-center gap-2">
          <Terminal className="w-5 h-5 text-pink-400" />
          Python Sandbox
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCode(DEFAULT_CODE)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold transition-all"
          >
            {isRunning ? 'Running...' : 'Run Code'}
            {!isRunning && <Play className="w-4 h-4 fill-current" />}
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 w-full bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-sm text-blue-200 focus:outline-none focus:border-blue-500 resize-none"
        spellCheck={false}
      />

      <div className="h-1/3 bg-black rounded-xl border border-slate-800 p-4 overflow-y-auto font-mono text-sm">
        <div className="text-slate-500 text-xs mb-2 uppercase tracking-wide">Output</div>
        <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
      </div>
      
      <p className="text-xs text-slate-500 text-center">
        *Code is simulated by AI. Do not use for production logic.
      </p>
    </div>
  );
};