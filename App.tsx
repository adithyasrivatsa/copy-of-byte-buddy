import React, { useState, useEffect } from 'react';
import { UserProfile, AppView } from './types';
import { CURRICULUM } from './data/curriculum';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { LessonView } from './components/LessonView';
import { ChatTutor } from './components/ChatTutor';
import { Learn } from './components/Learn';
import { Profile } from './components/Profile';
import { Navigation } from './components/Navigation';
import { AdModal } from './components/AdModal';
import { PlacementTest } from './components/PlacementTest';
import { GuidedTour } from './components/GuidedTour';
import { PrivacyScreen } from './components/PrivacyScreen';
import { getThemeClasses } from './utils/theme';

const STORAGE_KEY = 'bytebuddy_user';
const AD_TIMER_INTERVAL = 1000 * 60 * 10; // 10 minutes

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  
  // Initialize view based on whether user exists in storage
  const [view, setView] = useState<AppView>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? AppView.HOME : AppView.PRIVACY;
  });
  
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [showTour, setShowTour] = useState(false);
  
  // Ad State
  const [showAd, setShowAd] = useState(false);
  const [adType, setAdType] = useState<'timer' | 'reward'>('timer');
  const [adRewardCallback, setAdRewardCallback] = useState<() => void>(() => {});

  // Initialize & Heart Regen
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsedUser = JSON.parse(saved);
      // Data migrations for existing users
      if (!parsedUser.hearts) parsedUser.hearts = 5;
      if (!parsedUser.topicMastery) parsedUser.topicMastery = {};
      if (!parsedUser.unlockedModuleIds) parsedUser.unlockedModuleIds = ['mod_origin', 'mod_0'];
      if (!parsedUser.completedTopicIds) parsedUser.completedTopicIds = [];
      if (typeof parsedUser.hasSeenOnboardingTour === 'undefined') parsedUser.hasSeenOnboardingTour = false;

      // Favorites Migration (Singular to Plural)
      if (parsedUser.favoritePerson && !Array.isArray(parsedUser.favoritePersons)) {
         parsedUser.favoritePersons = [parsedUser.favoritePerson];
         delete parsedUser.favoritePerson;
      } else if (!parsedUser.favoritePersons) parsedUser.favoritePersons = [];

      if (parsedUser.favoriteArtist && !Array.isArray(parsedUser.favoriteArtists)) {
         parsedUser.favoriteArtists = [parsedUser.favoriteArtist];
         delete parsedUser.favoriteArtist;
      } else if (!parsedUser.favoriteArtists) parsedUser.favoriteArtists = [];

      if (parsedUser.favoriteMovie && !Array.isArray(parsedUser.favoriteMovies)) {
         parsedUser.favoriteMovies = [parsedUser.favoriteMovie];
         delete parsedUser.favoriteMovie;
      } else if (!parsedUser.favoriteMovies) parsedUser.favoriteMovies = [];

      if (parsedUser.favoriteSong && !Array.isArray(parsedUser.favoriteSongs)) {
         parsedUser.favoriteSongs = [parsedUser.favoriteSong];
         delete parsedUser.favoriteSong;
      } else if (!parsedUser.favoriteSongs) parsedUser.favoriteSongs = [];

      if (parsedUser.favoriteShow && !Array.isArray(parsedUser.favoriteShows)) {
         parsedUser.favoriteShows = [parsedUser.favoriteShow];
         delete parsedUser.favoriteShow;
      } else if (!parsedUser.favoriteShows) parsedUser.favoriteShows = [];

      if (!parsedUser.profilePicture) parsedUser.profilePicture = undefined;
      if (typeof parsedUser.isProfessionalMode === 'undefined') parsedUser.isProfessionalMode = false;
      
      // Language Migration
      if (!parsedUser.language) parsedUser.language = 'english';

      // Ensure mod_origin is unlocked for everyone
      if (!parsedUser.unlockedModuleIds.includes('mod_origin')) {
          parsedUser.unlockedModuleIds = ['mod_origin', ...parsedUser.unlockedModuleIds];
      }

      // Heart Regen Logic
      const today = new Date();
      const lastRegen = new Date(parsedUser.lastHeartRegen || today.toISOString());
      const hoursPassed = Math.abs(today.getTime() - lastRegen.getTime()) / 36e5;
      if (hoursPassed >= 1 && parsedUser.hearts < parsedUser.maxHearts) {
         const recovered = Math.min(parsedUser.maxHearts, parsedUser.hearts + Math.floor(hoursPassed));
         parsedUser.hearts = recovered;
         parsedUser.lastHeartRegen = today.toISOString();
      }

      setUser(parsedUser);
      // View is already set by lazy initialization state, but if we found user later we ensure Home
      if (view === AppView.PRIVACY) {
          setView(AppView.HOME);
      }
    }
  }, []);

  // Show tour if user hasn't seen it and we are home
  useEffect(() => {
    if (user && !user.hasSeenOnboardingTour && view === AppView.HOME) {
       setShowTour(true);
    }
  }, [user, view]);

  // Ad Timer Logic
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
        if (!showAd && view !== AppView.LESSON && view !== AppView.ONBOARDING && view !== AppView.PLACEMENT && view !== AppView.PRIVACY) {
             triggerTimerAd();
        }
    }, AD_TIMER_INTERVAL);
    return () => clearInterval(interval);
  }, [user, showAd, view]);

  const saveUser = (u: UserProfile) => {
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  const triggerTimerAd = () => {
    setAdType('timer');
    setAdRewardCallback(() => {});
    setShowAd(true);
  };

  const triggerRewardAd = (callback: () => void) => {
    setAdType('reward');
    setAdRewardCallback(() => callback);
    setShowAd(true);
  };

  const handleLessonStart = (topicId: string) => {
    if (user && user.hearts > 0) {
      setActiveLessonId(topicId);
      setView(AppView.LESSON);
    } else {
      triggerRewardAd(() => {
        if(user) saveUser({ ...user, hearts: user.maxHearts });
      });
    }
  };

  const handleUnlockLesson = (topicId: string) => {
     triggerRewardAd(() => {
        if (!user) return;
     });
  };

  const handleLessonComplete = (xpGained: number, success: boolean) => {
    if (!user) return;
    let updatedUser = { ...user };
    
    if (success) {
      updatedUser.xp += xpGained;
      
      // Mark as completed first time
      if (!updatedUser.completedTopicIds.includes(activeLessonId!)) {
        updatedUser.completedTopicIds = [...updatedUser.completedTopicIds, activeLessonId!];
      }
      
      // Increment mastery
      const currentMastery = updatedUser.topicMastery[activeLessonId!] || 0;
      if (currentMastery < 10) {
          updatedUser.topicMastery = {
              ...updatedUser.topicMastery,
              [activeLessonId!]: currentMastery + 1
          };
      }
      
      // Check Module Completion
      const parentModuleIndex = CURRICULUM.findIndex(m => m.topics.some(t => t.id === activeLessonId));
      const parentModule = CURRICULUM[parentModuleIndex];
      
      if (parentModule) {
           const allTopicsDone = parentModule.topics.every(t => updatedUser.completedTopicIds.includes(t.id));
           if (allTopicsDone) {
               const nextModule = CURRICULUM[parentModuleIndex + 1];
               if (nextModule && !updatedUser.unlockedModuleIds.includes(nextModule.id)) {
                   updatedUser.unlockedModuleIds = [...updatedUser.unlockedModuleIds, nextModule.id];
               }
           }
      }
    } else {
       updatedUser.hearts = Math.max(0, updatedUser.hearts - 1);
    }

    saveUser(updatedUser);
    setTimeout(() => {
      setActiveLessonId(null);
      setView(AppView.HOME);
    }, 500);
  };

  const handlePlacementComplete = (level: 'Beginner' | 'Intermediate' | 'Advanced') => {
      if (!user) return;
      let unlocked = ['mod_origin', 'mod_0'];
      
      if (level === 'Intermediate') {
          unlocked = [...unlocked, 'mod_1', 'mod_flow'];
      } else if (level === 'Advanced') {
          unlocked = [...unlocked, 'mod_1', 'mod_flow', 'mod_loop'];
      }
      
      const updatedUser = { 
          ...user, 
          experienceLevel: level, 
          unlockedModuleIds: unlocked 
      };
      
      saveUser(updatedUser);
      setView(AppView.HOME);
  };

  const handleTourFinish = () => {
     if(user) {
         saveUser({ ...user, hasSeenOnboardingTour: true });
     }
     setShowTour(false);
  };

  // Render Logic

  if (view === AppView.PRIVACY) {
      return <PrivacyScreen onContinue={() => setView(AppView.ONBOARDING)} />;
  }

  if (!user || view === AppView.ONBOARDING) {
    return <Onboarding onComplete={(u) => { saveUser(u); setView(AppView.PLACEMENT); }} />;
  }

  if (view === AppView.PLACEMENT) {
      return <PlacementTest onComplete={handlePlacementComplete} />;
  }

  const theme = getThemeClasses(user.preferredTheme);

  return (
    <div className={`h-screen flex flex-col font-sans overflow-hidden transition-colors duration-500 ${theme.bgApp} ${theme.textMain} ${theme.font} ${theme.decor || ''}`}>
      
      {/* Sakura Animation for Anime Theme */}
      {user.preferredTheme === 'anime' && (
        <>
            <div className="sakura" style={{ left: '10%', animationDelay: '0s' }}></div>
            <div className="sakura" style={{ left: '30%', animationDelay: '2s' }}></div>
            <div className="sakura" style={{ left: '70%', animationDelay: '4s' }}></div>
            <div className="sakura" style={{ left: '50%', animationDelay: '7s' }}></div>
        </>
      )}

      {/* Guided Tour Overlay */}
      {showTour && <GuidedTour onFinish={handleTourFinish} />}

      <main className="flex-1 overflow-y-auto no-scrollbar relative w-full max-w-md mx-auto shadow-2xl z-10">
        {view === AppView.HOME && (
          <Dashboard 
            user={user} 
            theme={theme}
            onStartLesson={handleLessonStart}
            onUnlockLesson={handleUnlockLesson}
            onRefillHearts={() => triggerRewardAd(() => saveUser({...user, hearts: 5}))}
          />
        )}
        
        {view === AppView.LEARN && <Learn user={user} theme={theme} />}
        {view === AppView.CHAT && <ChatTutor user={user} theme={theme} />}
        {view === AppView.PROFILE && (
           <Profile 
             user={user} 
             theme={theme}
             onLogout={() => { localStorage.removeItem(STORAGE_KEY); setUser(null); setView(AppView.PRIVACY); }} 
             onUpdateUser={saveUser}
           />
        )}

        {view === AppView.LESSON && activeLessonId && (
          <LessonView 
            user={user} 
            theme={theme}
            topicId={activeLessonId} 
            onComplete={handleLessonComplete}
            onExit={() => { setActiveLessonId(null); setView(AppView.HOME); }}
          />
        )}
      </main>

      {view !== AppView.LESSON && (
        <Navigation currentView={view} onChange={setView} theme={theme} />
      )}

      <AdModal 
        isOpen={showAd} 
        type={adType} 
        onClose={() => setShowAd(false)} 
        onReward={adRewardCallback} 
        message={adType === 'reward' ? "Watch this short ad to get your reward!" : undefined}
      />
    </div>
  );
};

export default App;