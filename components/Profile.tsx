import React, { useState, useRef } from 'react';
import { UserProfile, ThemeOption } from '../types';
import { ThemeClasses } from '../utils/theme';
import { User, Settings, Zap, Clock, Camera, Briefcase, Key, Palette, X, Download, Upload, AlertTriangle } from 'lucide-react';

interface Props {
  user: UserProfile;
  theme: ThemeClasses;
  onLogout: () => void;
  onUpdateUser: (u: UserProfile) => void;
}

export const Profile: React.FC<Props> = ({ user, theme, onLogout, onUpdateUser }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [editingKey, setEditingKey] = useState(false);
  const [newKey, setNewKey] = useState(user.apiKey);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 500000) { // 500KB limit
        alert("Image too large! Please pick one under 500KB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ ...user, profilePicture: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleProfessional = () => {
    onUpdateUser({ ...user, isProfessionalMode: !user.isProfessionalMode });
  };

  const saveKey = () => {
    if (newKey.trim()) {
       onUpdateUser({ ...user, apiKey: newKey.trim() });
       setEditingKey(false);
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(user));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `bytebuddy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(event.target?.result as string);
                if (parsed.name && parsed.apiKey) {
                    if(confirm("This will overwrite your current progress. Are you sure?")) {
                        onUpdateUser(parsed);
                        alert("Data loaded successfully!");
                    }
                } else {
                    alert("Invalid backup file.");
                }
            } catch (err) {
                alert("Could not read file.");
            }
        };
        reader.readAsText(file);
    }
  };

  const themes: {id: ThemeOption, label: string, color: string}[] = [
    { id: 'standard', label: 'Standard', color: 'bg-slate-800' },
    { id: 'anime', label: 'Anime', color: 'bg-pink-300' },
    { id: 'cyberpunk', label: 'Cyber', color: 'bg-cyan-900 border-cyan-400 border' },
    { id: 'retro', label: 'Retro', color: 'bg-[#2b213a] border-[#ff0055] border' },
    { id: 'forest', label: 'Forest', color: 'bg-[#1a2f23] border-[#4ade80] border' },
    { id: 'sunset', label: 'Sunset', color: 'bg-orange-300' },
    { id: 'minimal', label: 'Minimal', color: 'bg-gray-200 text-black' },
  ];

  return (
    <div className={`p-6 pb-28 ${theme.bgApp} min-h-full space-y-8 animate-in fade-in duration-500`}>
      {/* Header / PFP */}
      <div className="text-center relative">
        <div className="relative inline-block">
            <div className={`w-24 h-24 ${theme.accentBg} rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg overflow-hidden border-4 ${theme.cardBorder}`}>
            {user.profilePicture ? (
                <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
            ) : (
                <User className="w-10 h-10 text-white" />
            )}
            </div>
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-4 right-0 bg-white text-black p-1.5 rounded-full shadow-md hover:scale-110 transition-transform"
            >
                <Camera className="w-4 h-4" />
            </button>
            <input 
                ref={fileInputRef} 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileChange}
            />
        </div>

        <h1 className={`text-2xl font-black ${theme.textMain}`}>{user.name}</h1>
        <p className={`${theme.textSub} text-sm`}>Joined {new Date(user.lastLoginDate).toLocaleDateString()}</p>
        
        <div className="flex justify-center gap-2 mt-2">
            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded bg-opacity-20 ${theme.accentBg} ${theme.accent}`}>
                {user.vibe}
            </span>
            {user.isProfessionalMode && (
                <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-slate-700 text-white flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> PRO
                </span>
            )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
         <div className={`${theme.cardBg} rounded-2xl p-4 border ${theme.cardBorder}`}>
            <div className={`flex items-center gap-2 mb-2 ${theme.textSub}`}>
               <Zap className="w-4 h-4" />
               <span className="text-xs font-bold uppercase">Total XP</span>
            </div>
            <p className={`text-2xl font-black ${theme.textMain}`}>{user.xp}</p>
         </div>
         <div className={`${theme.cardBg} rounded-2xl p-4 border ${theme.cardBorder}`}>
            <div className={`flex items-center gap-2 mb-2 ${theme.textSub}`}>
               <Clock className="w-4 h-4" />
               <span className="text-xs font-bold uppercase">Streak</span>
            </div>
            <p className={`text-2xl font-black ${theme.textMain}`}>{user.streak} Days</p>
         </div>
      </div>

      {/* Settings Section */}
      <div className={`${theme.cardBg} rounded-2xl p-6 border ${theme.cardBorder} space-y-6`}>
         <h2 className={`text-lg font-bold ${theme.textMain} flex items-center gap-2`}>
            <Settings className="w-5 h-5" /> Settings
         </h2>

         {/* Professional Mode Toggle */}
         <div className="flex items-center justify-between">
            <div>
                <p className={`font-bold ${theme.textMain}`}>Professional Mode</p>
                <p className={`text-xs ${theme.textSub}`}>Disable slang & pop culture.</p>
            </div>
            <button 
                onClick={toggleProfessional}
                className={`w-12 h-6 rounded-full transition-colors relative ${user.isProfessionalMode ? 'bg-green-500' : 'bg-slate-600'}`}
            >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${user.isProfessionalMode ? 'left-7' : 'left-1'}`} />
            </button>
         </div>

         {/* Theme Selector */}
         <div>
            <p className={`font-bold ${theme.textMain} mb-3 flex items-center gap-2`}>
                <Palette className="w-4 h-4" /> Themes
            </p>
            <div className="grid grid-cols-4 gap-2">
                {themes.map(t => (
                    <button
                        key={t.id}
                        onClick={() => onUpdateUser({...user, preferredTheme: t.id})}
                        className={`aspect-square rounded-xl ${t.color} flex items-center justify-center border-2 transition-all ${user.preferredTheme === t.id ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60'}`}
                        title={t.label}
                    />
                ))}
            </div>
         </div>

         {/* API Key */}
         <div>
            <div className="flex justify-between items-center mb-2">
                <p className={`font-bold ${theme.textMain} flex items-center gap-2`}>
                    <Key className="w-4 h-4" /> API Key
                </p>
                {!editingKey && (
                    <button onClick={() => setEditingKey(true)} className={`text-xs ${theme.accent} font-bold`}>EDIT</button>
                )}
            </div>
            
            {editingKey ? (
                <div className="flex gap-2">
                    <input 
                        value={newKey}
                        onChange={(e) => setNewKey(e.target.value)}
                        className={`flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono`}
                    />
                    <button onClick={saveKey} className="bg-green-600 text-white px-3 rounded-lg text-xs font-bold">SAVE</button>
                    <button onClick={() => setEditingKey(false)} className="bg-slate-700 text-white px-3 rounded-lg text-xs"><X className="w-3 h-3"/></button>
                </div>
            ) : (
                <div className={`w-full bg-black/20 rounded-lg px-3 py-2 text-xs font-mono truncate ${theme.textSub}`}>
                    {user.apiKey.substring(0, 8)}...****************
                </div>
            )}
         </div>
      </div>
      
      {/* Backup Section */}
      <div className={`${theme.cardBg} rounded-2xl p-6 border ${theme.cardBorder} space-y-4`}>
        <h2 className={`text-lg font-bold ${theme.textMain} flex items-center gap-2`}>
            <AlertTriangle className="w-5 h-5 text-yellow-500" /> Backup Data
        </h2>
        <p className={`text-xs ${theme.textSub}`}>
            Your data is local. Download a backup to move to another device.
        </p>
        <div className="flex gap-3">
            <button 
                onClick={handleExport}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
            >
                <Download className="w-4 h-4" /> Export
            </button>
            <button 
                onClick={() => importInputRef.current?.click()}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
            >
                <Upload className="w-4 h-4" /> Import
            </button>
            <input 
                ref={importInputRef} 
                type="file" 
                accept=".json" 
                className="hidden" 
                onChange={handleImport}
            />
        </div>
      </div>

      <button onClick={onLogout} className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 py-4 rounded-xl font-bold transition-colors">
        Sign Out
      </button>
    </div>
  );
};