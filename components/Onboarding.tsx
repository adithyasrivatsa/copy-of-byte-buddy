import React, { useState } from 'react';
import { UserProfile, VibeType, ThemeOption, Language } from '../types';
import { Key, Bot, Palette, Music, Tv, Target, User, Film, Globe, Mic2 } from 'lucide-react';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    vibe: 'gen_z' as VibeType,
    language: 'english' as Language,
    hobbies: '',
    favoritePersons: '',
    favoriteArtists: '',
    favoriteMovies: '',
    favoriteSongs: '',
    favoriteShows: '',
    theme: 'standard' as ThemeOption,
    experienceLevel: 'Beginner',
    primaryGoal: 'Web Dev',
    apiKey: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectTheme = (theme: ThemeOption) => {
    setFormData({ ...formData, theme });
  };

  // Helper to split comma separated strings into arrays
  const parseList = (str: string) => str.split(',').map(s => s.trim()).filter(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const age = parseInt(formData.age) || 18;
    
    let ageGroup = 'Young Adult';
    if (age < 14) ageGroup = 'Child';
    else if (age < 18) ageGroup = 'Teen';
    else if (age > 40) ageGroup = 'Professional';

    const profile: UserProfile = {
      name: formData.name,
      age: age,
      ageGroup,
      interests: parseList(formData.hobbies),
      hobbies: parseList(formData.hobbies),
      vibe: formData.vibe,
      isProfessionalMode: false,
      language: formData.language,
      
      // Save as arrays
      favoritePersons: parseList(formData.favoritePersons),
      favoriteArtists: parseList(formData.favoriteArtists),
      favoriteMovies: parseList(formData.favoriteMovies),
      favoriteSongs: parseList(formData.favoriteSongs),
      favoriteShows: parseList(formData.favoriteShows),
      
      preferredTheme: formData.theme,
      experienceLevel: formData.experienceLevel,
      primaryGoal: formData.primaryGoal,
      languageStyle: formData.vibe === 'gen_alpha' ? 'slang-heavy' : 'casual',
      apiKey: formData.apiKey,
      xp: 0,
      streak: 1,
      hearts: 5,
      maxHearts: 5,
      lastHeartRegen: new Date().toISOString(),
      lastLoginDate: new Date().toISOString(),
      hasSeenOnboardingTour: false,
      topicMastery: {},
      completedTopicIds: [],
      unlockedModuleIds: ['mod_0', 'mod_1'],
      badges: ['Newbie']
    };
    onComplete(profile);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900 text-white font-sans">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

        <div className="text-center mb-6 relative z-10">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg rotate-3">
             <Bot className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            ByteBuddy Setup
          </h1>
          <div className="flex justify-center gap-1 mt-4">
             {[1,2,3,4,5].map(i => (
                <div key={i} className={`h-1 w-8 rounded-full ${step >= i ? 'bg-blue-500' : 'bg-slate-700'}`} />
             ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          
          {/* STEP 1: BASICS */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right duration-300">
              <h2 className="text-xl font-bold text-center">Who are you?</h2>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Name</label>
                <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl py-3 px-4 focus:border-blue-500 focus:outline-none font-bold" placeholder="Byte Fan" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Age</label>
                    <input required type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl py-3 px-4 focus:border-blue-500 focus:outline-none font-bold" placeholder="20" />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Language</label>
                    <div className="relative">
                        <Globe className="absolute left-2 top-3 w-4 h-4 text-slate-500" />
                        <select name="language" value={formData.language} onChange={handleChange} className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl py-3 pl-8 px-2 text-sm focus:border-blue-500 focus:outline-none font-bold">
                            <option value="english">English</option>
                            <option value="hindi">Hindi (Latin)</option>
                            <option value="telugu">Telugu (Latin)</option>
                        </select>
                    </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Vibe</label>
                <select name="vibe" value={formData.vibe} onChange={handleChange} className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl py-3 px-4 focus:border-blue-500 focus:outline-none font-bold">
                  <option value="gen_z">Gen Z (Memes & Chill)</option>
                  <option value="gen_alpha">Gen Alpha (High Energy)</option>
                  <option value="millennial">Millennial (Coffee & Code)</option>
                  <option value="professional">Professional (Straight Facts)</option>
                </select>
              </div>
              <button type="button" onClick={nextStep} className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 rounded-xl shadow-[0_4px_0_rgb(29,78,216)] active:translate-y-[4px] active:shadow-none transition-all">NEXT</button>
            </div>
          )}

          {/* STEP 2: PERSONALITY & FAVORITES */}
          {step === 2 && (
            <div className="space-y-3 animate-in fade-in slide-in-from-right duration-300">
              <h2 className="text-xl font-bold text-center">Your Favorites</h2>
              <p className="text-xs text-center text-slate-400 mb-2">Separate multiple items with commas!</p>
              
              <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Fav Persons</label>
                    <div className="relative">
                        <User className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                        <input name="favoritePersons" value={formData.favoritePersons} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-8 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Elon, Mom" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Fav Artists/Bands</label>
                    <div className="relative">
                        <Mic2 className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                        <input name="favoriteArtists" value={formData.favoriteArtists} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-8 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Taylor Swift, Drake" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Fav Movies</label>
                    <div className="relative">
                        <Film className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                        <input name="favoriteMovies" value={formData.favoriteMovies} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-8 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Inception, Matrix" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Fav Songs</label>
                    <div className="relative">
                        <Music className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                        <input name="favoriteSongs" value={formData.favoriteSongs} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-8 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Starboy, Numb" />
                    </div>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Fav Shows</label>
                    <div className="relative">
                        <Tv className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                        <input name="favoriteShows" value={formData.favoriteShows} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-8 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Arcane, Friends" />
                    </div>
                  </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Hobbies</label>
                <input name="hobbies" value={formData.hobbies} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-3 text-sm focus:border-blue-500 outline-none" placeholder="Gaming, Skateboarding" />
              </div>
              
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={prevStep} className="w-1/3 bg-slate-700 rounded-xl font-bold">Back</button>
                <button type="button" onClick={nextStep} className="w-2/3 bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 rounded-xl">Next</button>
              </div>
            </div>
          )}

          {/* STEP 3: GOALS & EXPERIENCE */}
          {step === 3 && (
             <div className="space-y-4 animate-in fade-in slide-in-from-right duration-300">
                <h2 className="text-xl font-bold text-center">Your Path</h2>
                
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Experience Level</label>
                  <div className="grid grid-cols-3 gap-2">
                     {['Newbie', 'Beginner', 'Coder'].map(lvl => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setFormData({...formData, experienceLevel: lvl})}
                          className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${formData.experienceLevel === lvl ? 'border-blue-500 bg-blue-500/20 text-white' : 'border-slate-700 text-slate-400'}`}
                        >
                           {lvl}
                        </button>
                     ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Primary Goal</label>
                  <div className="grid grid-cols-2 gap-2">
                     {['Web Dev', 'AI & ML', 'Hacking', 'Data'].map(goal => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setFormData({...formData, primaryGoal: goal})}
                          className={`p-3 rounded-xl border-2 text-xs font-bold transition-all flex items-center gap-2 ${formData.primaryGoal === goal ? 'border-blue-500 bg-blue-500/20 text-white' : 'border-slate-700 text-slate-400'}`}
                        >
                           <Target className="w-4 h-4" />
                           {goal}
                        </button>
                     ))}
                  </div>
                </div>
                
                <div className="flex gap-3 mt-4">
                  <button type="button" onClick={prevStep} className="w-1/3 bg-slate-700 rounded-xl font-bold">Back</button>
                  <button type="button" onClick={nextStep} className="w-2/3 bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 rounded-xl">Next</button>
                </div>
             </div>
          )}

          {/* STEP 4: THEME */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right duration-300">
               <h2 className="text-xl font-bold text-center">Pick Your Aesthetic</h2>
               <div className="grid grid-cols-2 gap-3">
                  {[
                      { id: 'standard', label: 'Dark Mode', color: 'bg-slate-800' },
                      { id: 'anime', label: 'Anime / Pastel', color: 'bg-pink-200 text-pink-900' },
                      { id: 'cyberpunk', label: 'Cyberpunk', color: 'bg-black border border-cyan-400 text-cyan-400' },
                      { id: 'retro', label: 'Retro', color: 'bg-[#2b213a] border-[#ff0055]' },
                  ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleSelectTheme(t.id as ThemeOption)}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                            formData.theme === t.id ? 'border-blue-500 scale-105 shadow-xl' : 'border-slate-700 opacity-70 hover:opacity-100'
                        } ${t.color}`}
                      >
                         <Palette className="w-6 h-6" />
                         <span className="font-bold text-sm">{t.label}</span>
                      </button>
                  ))}
               </div>
               <div className="flex gap-3 mt-4">
                <button type="button" onClick={prevStep} className="w-1/3 bg-slate-700 rounded-xl font-bold">Back</button>
                <button type="button" onClick={nextStep} className="w-2/3 bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 rounded-xl">Next</button>
              </div>
            </div>
          )}

          {/* STEP 5: API KEY */}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right duration-300">
              <h2 className="text-xl font-bold text-center">Final Step</h2>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Gemini API Key</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input required type="password" name="apiKey" value={formData.apiKey} onChange={handleChange} className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl py-3 pl-10 px-4 focus:border-blue-500 focus:outline-none font-mono text-sm" placeholder="AIzaSy..." />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-medium">We don't store this. <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline ml-1">Get Free Key</a></p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={prevStep} className="w-1/3 bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 rounded-xl transition-all">BACK</button>
                <button type="submit" className="w-2/3 bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-xl shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-[4px] active:shadow-none transition-all">START</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
