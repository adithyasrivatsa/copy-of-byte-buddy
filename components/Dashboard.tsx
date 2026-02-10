import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CURRICULUM } from '../data/curriculum';
import { ThemeClasses } from '../utils/theme';
import { Zap, Heart, Flame, Lock, Check, ChevronDown, ChevronUp, Swords } from 'lucide-react';

interface Props {
  user: UserProfile;
  theme: ThemeClasses;
  onStartLesson: (topicId: string) => void;
  onUnlockLesson: (topicId: string) => void;
  onRefillHearts: () => void;
}

export const Dashboard: React.FC<Props> = ({ user, theme, onStartLesson, onUnlockLesson, onRefillHearts }) => {
  const lastUnlockedModuleId = user.unlockedModuleIds[user.unlockedModuleIds.length - 1] || 'mod_0';
  const [expandedModule, setExpandedModule] = useState<string>(lastUnlockedModuleId);

  const toggleModule = (modId: string) => {
    if (user.unlockedModuleIds.includes(modId)) {
        setExpandedModule(expandedModule === modId ? '' : modId);
    }
  };

  return (
    <div className={`min-h-full pb-28 ${theme.bgApp}`}>
      {/* Top Stats Bar */}
      <div className={`sticky top-0 z-30 ${theme.cardBg} border-b ${theme.cardBorder} px-4 py-3 flex justify-between items-center shadow-sm`}>
        <div className={`flex items-center gap-1 ${theme.bgApp} px-3 py-1.5 rounded-full border ${theme.cardBorder}`}>
          <Heart className={`w-5 h-5 ${user.hearts > 0 ? 'text-red-500 fill-red-500' : theme.textSub}`} />
          <span className={`font-bold ${user.hearts > 0 ? 'text-red-400' : theme.textSub}`}>
            {user.hearts}
          </span>
          <button onClick={onRefillHearts} className="ml-1 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full hover:bg-red-400 transition-colors">
            +
          </button>
        </div>

        <div className={`flex items-center gap-1 ${theme.bgApp} px-3 py-1.5 rounded-full border ${theme.cardBorder}`}>
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          <span className="font-bold text-orange-400">{user.streak}</span>
        </div>

        <div className={`flex items-center gap-1 ${theme.bgApp} px-3 py-1.5 rounded-full border ${theme.cardBorder}`}>
          <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          <span className="font-bold text-yellow-400">{user.xp}</span>
        </div>
      </div>

      {/* Curriculum List */}
      <div className="flex flex-col items-center pt-6 space-y-4 px-4 w-full max-w-sm mx-auto">
        {CURRICULUM.map((module) => {
          const isUnlocked = user.unlockedModuleIds.includes(module.id);
          const isExpanded = expandedModule === module.id;
          const isCompleted = module.topics.every(t => user.completedTopicIds.includes(t.id));

          return (
            <div key={module.id} className="w-full">
              {/* Module Header Card */}
              <button
                onClick={() => toggleModule(module.id)}
                className={`w-full relative overflow-hidden rounded-2xl p-0 transition-all duration-300 border-2 
                  ${isUnlocked 
                    ? `border-transparent shadow-lg` 
                    : `border-slate-700 opacity-60 bg-slate-800`
                  }`}
              >
                 <div className={`p-4 flex items-center justify-between relative z-10 ${isUnlocked ? module.color : 'bg-slate-800'}`}>
                    <div className="flex items-center gap-3 text-left">
                       <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                          {isUnlocked ? (
                             <span className="text-xl">{module.topics[0]?.icon}</span>
                          ) : (
                             <Lock className="w-5 h-5 text-slate-400" />
                          )}
                       </div>
                       <div>
                          <h3 className={`font-bold text-lg leading-tight ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                            {module.title}
                          </h3>
                          {isExpanded && <p className="text-xs text-white/80 mt-1">{module.description}</p>}
                       </div>
                    </div>
                    {isUnlocked && (
                       <div className="text-white/80">
                         {isExpanded ? <ChevronUp /> : <ChevronDown />}
                       </div>
                    )}
                 </div>
                 
                 {isUnlocked && !isCompleted && (
                    <div className="h-1 bg-black/20 w-full">
                       <div className="h-full bg-white/40" style={{ width: `${(user.completedTopicIds.filter(id => module.topics.find(t => t.id === id)).length / module.topics.length) * 100}%` }}></div>
                    </div>
                 )}
              </button>

              {/* Topics Path */}
              {isExpanded && isUnlocked && (
                 <div className={`mt-4 mb-8 flex flex-col items-center space-y-4 relative ${user.preferredTheme === 'anime' ? 'animate-in slide-in-from-top-4' : ''}`}>
                    {/* Vertical Line */}
                    <div className={`absolute top-0 bottom-0 w-1 ${theme.cardBorder} left-1/2 transform -translate-x-1/2 -z-10 opacity-30`}></div>

                    {module.topics.map((topic, index) => {
                       const isTopicCompleted = user.completedTopicIds.includes(topic.id);
                       // It's next if previous is done OR it's the first one.
                       const isTopicNext = !isTopicCompleted && (index === 0 || user.completedTopicIds.includes(module.topics[index - 1].id));
                       // Or if it IS completed, you can still drill it.
                       const canPlay = isTopicCompleted || isTopicNext;

                       const mastery = user.topicMastery[topic.id] || 0;
                       const offset = Math.sin(index * 1.5) * 20;

                       return (
                          <div 
                            key={topic.id}
                            className="relative"
                            style={{ transform: `translateX(${offset}px)` }}
                          >
                             <button
                               onClick={() => {
                                 if (canPlay) {
                                   onStartLesson(topic.id);
                                 }
                               }}
                               className={`
                                 w-16 h-16 rounded-full flex items-center justify-center border-4 relative transition-all group
                                 ${isTopicCompleted 
                                    ? 'bg-yellow-400 border-yellow-500 text-yellow-900 shadow-sm' 
                                    : isTopicNext 
                                      ? `${module.color} border-white text-white shadow-lg scale-110` 
                                      : 'bg-slate-700 border-slate-600 text-slate-500'}
                               `}
                             >
                                {/* Mastery Ring */}
                                {canPlay && mastery < 10 && (
                                   <svg className="absolute -inset-1.5 w-[76px] h-[76px] rotate-[-90deg]">
                                     <circle cx="38" cy="38" r="36" fill="none" stroke="black" strokeOpacity="0.1" strokeWidth="3" />
                                     <circle 
                                       cx="38" cy="38" r="36" fill="none" stroke="currentColor" strokeWidth="3" 
                                       strokeDasharray="226" strokeDashoffset={226 - (226 * mastery / 10)}
                                       strokeLinecap="round"
                                     />
                                   </svg>
                                )}

                                <span className="text-2xl z-10">{topic.icon || '📜'}</span>
                                
                                {isTopicCompleted && mastery >= 10 && (
                                   <div className="absolute -bottom-1 -right-1 bg-yellow-400 border-2 border-white rounded-full p-0.5 z-20">
                                      <Check className="w-3 h-3 text-black stroke-[3]" />
                                   </div>
                                )}
                                
                                {isTopicNext && mastery === 0 && (
                                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full animate-bounce whitespace-nowrap shadow-md z-20">
                                     START
                                  </div>
                                )}
                                
                                {/* Drill Indicator if completed but not mastered */}
                                {isTopicCompleted && mastery < 10 && (
                                   <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 border-2 border-slate-900 z-20">
                                      <Swords className="w-3 h-3" />
                                   </div>
                                )}
                             </button>
                             
                             <div className={`absolute top-2 left-20 w-32 flex flex-col ${offset > 0 ? 'items-end -left-36 text-right' : 'items-start text-left'}`}>
                                <span className={`text-xs font-bold ${canPlay ? theme.textMain : theme.textSub}`}>
                                    {topic.title}
                                </span>
                                {canPlay && (
                                    <span className="text-[10px] font-mono text-slate-500">
                                        LVL {mastery}/10
                                    </span>
                                )}
                             </div>
                          </div>
                       );
                    })}
                 </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={`text-center mt-8 ${theme.textSub} text-xs`}>
        <p>Complete 10 drills per topic to master it!</p>
      </div>
    </div>
  );
};