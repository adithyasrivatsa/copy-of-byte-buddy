import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { ThemeClasses } from '../utils/theme';
import { getChatResponseStream } from '../services/geminiService';
import { Send, Bot, Loader2, User } from 'lucide-react';
import { GenerateContentResponse } from '@google/genai';

interface Props {
  user: UserProfile;
  theme: ThemeClasses;
}

export const ChatTutor: React.FC<Props> = ({ user, theme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: `Hi ${user.name}! I'm ByteBuddy! 🤖 Ready to talk code in ${user.vibe} style? Ask me anything about Python!`,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    const userMsgId = `user-${Date.now()}`;
    
    // 1. Clear input & set loading
    setInput('');
    setIsLoading(true);

    // 2. Add USER message to state
    const newUserMsg: ChatMessage = { 
        id: userMsgId, 
        role: 'user', 
        text: userText, 
        timestamp: Date.now() 
    };

    setMessages(prev => [...prev, newUserMsg]);

    try {
      // 3. Prepare history for the model (excluding the message we just added to UI state to avoid duplicates if needed, 
      // but actually the model needs the history BEFORE this new turn usually, or we handle the new turn via sendMessage)
      
      // We convert our internal message format to Gemini's history format
      // Note: We don't include the very last user message in 'history' because 'sendMessageStream' takes the new message as argument.
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // 4. Create a placeholder for the MODEL response
      const modelMsgId = `model-${Date.now()}`;
      setMessages(prev => [...prev, { 
          id: modelMsgId, 
          role: 'model', 
          text: '', // Start empty
          timestamp: Date.now() 
      }]);

      // 5. Call API
      const responseStream = await getChatResponseStream(user, history, userText);
      
      let fullResponseText = '';

      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        const newText = c.text || '';
        fullResponseText += newText;

        // 6. Update the LAST message (which is the model placeholder) with accumulated text
        setMessages(prev => {
           const updated = [...prev];
           const lastMsgIndex = updated.findIndex(m => m.id === modelMsgId);
           if (lastMsgIndex !== -1) {
             updated[lastMsgIndex] = {
               ...updated[lastMsgIndex],
               text: fullResponseText
             };
           }
           return updated;
        });
      }

    } catch (error) {
      console.error("Chat Error", error);
      setMessages(prev => [...prev, { 
        id: `err-${Date.now()}`, 
        role: 'model', 
        text: "Oops! I tripped over a wire. Please try asking again.", 
        timestamp: Date.now() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${theme.bgApp} pb-20`}>
      {/* Header */}
      <div className={`${theme.cardBg} p-4 border-b ${theme.cardBorder} flex items-center gap-3 shadow-md z-10`}>
         <div className={`w-10 h-10 rounded-full ${theme.accentBg} flex items-center justify-center`}>
            <Bot className="text-white w-6 h-6" />
         </div>
         <div>
            <h1 className={`font-bold ${theme.textMain}`}>AI Tutor</h1>
            <p className={`text-xs ${theme.textSub}`}>Online • {user.isProfessionalMode ? 'Pro Mode' : 'Casual Mode'}</p>
         </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
           const isUser = msg.role === 'user';
           return (
             <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm animate-in zoom-in-95 duration-200 ${
                   isUser 
                     ? `${theme.accentBg} text-white rounded-br-none`
                     : `${theme.cardBg} ${theme.textMain} border ${theme.cardBorder} rounded-bl-none`
                }`}>
                   {!isUser && (
                      <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] font-bold uppercase">
                         <Bot className="w-3 h-3" /> ByteBuddy
                      </div>
                   )}
                   <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                </div>
             </div>
           );
        })}
        {isLoading && (
           <div className="flex justify-start animate-pulse">
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl rounded-bl-none p-3 flex items-center gap-2`}>
                 <Loader2 className={`w-4 h-4 animate-spin ${theme.textSub}`} />
                 <span className={`text-xs ${theme.textSub}`}>Thinking...</span>
              </div>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className={`p-4 ${theme.bgApp}`}>
         <form onSubmit={handleSend} className="relative flex items-center">
            <input 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="Ask about code..."
               className={`w-full ${theme.cardBg} ${theme.textMain} border ${theme.cardBorder} rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-blue-500 shadow-lg transition-all`}
               disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`absolute right-2 p-2 rounded-full transition-all ${
                 !input.trim() || isLoading 
                   ? 'bg-slate-700 text-slate-500' 
                   : `${theme.accentBg} text-white hover:scale-110 active:scale-95`
              }`}
            >
               <Send className="w-5 h-5 ml-0.5" />
            </button>
         </form>
      </div>
    </div>
  );
};