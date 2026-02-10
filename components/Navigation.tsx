import React from 'react';
import { AppView } from '../types';
import { ThemeClasses } from '../utils/theme';
import { Home, MessageSquare, Terminal, User } from 'lucide-react';

interface Props {
  currentView: AppView;
  onChange: (view: AppView) => void;
  theme: ThemeClasses;
}

export const Navigation: React.FC<Props> = ({ currentView, onChange, theme }) => {
  const navItems = [
    { id: AppView.HOME, icon: Home, label: 'Home' },
    { id: AppView.LEARN, icon: Terminal, label: 'Learn' },
    { id: AppView.CHAT, icon: MessageSquare, label: 'Chat' },
    { id: AppView.PROFILE, icon: User, label: 'Profile' },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 w-full ${theme.navBg} pb-safe z-40 transition-colors duration-500`}>
      <div className="flex justify-around items-center h-20 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex-1 flex flex-col items-center justify-center h-full group active:scale-95 transition-transform"
            >
              <div className={`p-1.5 rounded-xl mb-1 transition-colors ${
                  isActive ? theme.accentBg + ' bg-opacity-10' : 'bg-transparent'
              }`}>
                <item.icon 
                  className={`w-7 h-7 transition-colors ${
                    isActive 
                      ? theme.accent + ' fill-current' 
                      : theme.textSub + ' group-hover:' + theme.textMain
                  }`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-[10px] font-bold tracking-wide transition-colors ${
                isActive ? theme.accent : theme.textSub
              }`}>
                {item.label.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};