import { ThemeOption } from '../types';

export interface ThemeClasses {
  bgApp: string;
  textMain: string;
  textSub: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  accentBg: string;
  buttonPrimary: string;
  buttonSecondary: string;
  font: string;
  navBg: string;
  decor?: string;
}

export const getThemeClasses = (theme: ThemeOption): ThemeClasses => {
  switch (theme) {
    case 'anime':
      return {
        bgApp: 'bg-[#fff0f5]',
        textMain: 'text-slate-700',
        textSub: 'text-slate-500',
        cardBg: 'bg-white/90 backdrop-blur-sm',
        cardBorder: 'border-pink-200 border-2 rounded-3xl',
        accent: 'text-pink-500',
        accentBg: 'bg-pink-400',
        buttonPrimary: 'bg-pink-400 hover:bg-pink-300 text-white shadow-[4px_4px_0px_#fbcfe8]',
        buttonSecondary: 'bg-white text-pink-400 border-2 border-pink-200',
        font: 'font-[Quicksand]',
        navBg: 'bg-white/95 border-t border-pink-100',
        decor: 'bg-[radial-gradient(#ffb7b2_1px,transparent_1px)] [background-size:20px_20px]'
      };
    case 'cyberpunk':
      return {
        bgApp: 'bg-black',
        textMain: 'text-cyan-400',
        textSub: 'text-purple-400',
        cardBg: 'bg-black/80',
        cardBorder: 'border-cyan-500 border rounded-none',
        accent: 'text-yellow-400',
        accentBg: 'bg-yellow-400',
        buttonPrimary: 'bg-cyan-600 hover:bg-cyan-500 text-black font-bold uppercase tracking-widest border border-cyan-300 shadow-[0_0_10px_#06b6d4]',
        buttonSecondary: 'bg-transparent text-cyan-500 border border-cyan-500',
        font: 'font-[VT323] text-xl',
        navBg: 'bg-black border-t border-cyan-800',
      };
    case 'retro':
      return {
        bgApp: 'bg-[#2b213a]',
        textMain: 'text-[#e0c0a0]', // Beige/Orange
        textSub: 'text-[#a080a0]',
        cardBg: 'bg-[#201530]',
        cardBorder: 'border-[#ff0055] border-2 rounded-lg',
        accent: 'text-[#00ffcc]',
        accentBg: 'bg-[#ff0055]',
        buttonPrimary: 'bg-[#ff0055] text-white border-b-4 border-[#990033] active:border-b-0 active:translate-y-[4px]',
        buttonSecondary: 'bg-transparent text-[#e0c0a0] border-2 border-[#e0c0a0]',
        font: 'font-[VT323] text-xl',
        navBg: 'bg-[#201530] border-t border-[#ff0055]',
        decor: 'bg-[linear-gradient(rgba(18,16,20,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] [background-size:100%_2px,3px_100%]'
      };
    case 'forest':
      return {
        bgApp: 'bg-[#1a2f23]',
        textMain: 'text-[#e2e8f0]',
        textSub: 'text-[#94a3b8]',
        cardBg: 'bg-[#243c30]',
        cardBorder: 'border-[#4ade80] rounded-xl',
        accent: 'text-[#4ade80]',
        accentBg: 'bg-[#22c55e]',
        buttonPrimary: 'bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-xl shadow-lg',
        buttonSecondary: 'bg-[#243c30] text-[#4ade80]',
        font: 'font-sans',
        navBg: 'bg-[#1a2f23] border-t border-[#22c55e]',
      };
    case 'sunset':
      return {
        bgApp: 'bg-gradient-to-br from-orange-100 to-rose-100',
        textMain: 'text-rose-900',
        textSub: 'text-orange-800/70',
        cardBg: 'bg-white/80 backdrop-blur-md',
        cardBorder: 'border-white rounded-3xl shadow-lg',
        accent: 'text-orange-500',
        accentBg: 'bg-orange-400',
        buttonPrimary: 'bg-gradient-to-r from-orange-400 to-rose-400 text-white rounded-full shadow-lg',
        buttonSecondary: 'bg-white text-orange-500',
        font: 'font-[Quicksand]',
        navBg: 'bg-white/90 border-t border-orange-100',
      };
    case 'minimal':
      return {
        bgApp: 'bg-[#f5f5f5]',
        textMain: 'text-neutral-800',
        textSub: 'text-neutral-500',
        cardBg: 'bg-white',
        cardBorder: 'border border-neutral-200 rounded-lg shadow-sm',
        accent: 'text-neutral-900',
        accentBg: 'bg-neutral-800',
        buttonPrimary: 'bg-neutral-800 hover:bg-neutral-700 text-white rounded-md',
        buttonSecondary: 'bg-neutral-100 text-neutral-800',
        font: 'font-sans',
        navBg: 'bg-white border-t border-neutral-200',
      };
    case 'standard':
    default:
      return {
        bgApp: 'bg-slate-900',
        textMain: 'text-slate-50',
        textSub: 'text-slate-400',
        cardBg: 'bg-slate-800',
        cardBorder: 'border border-slate-700 rounded-2xl',
        accent: 'text-blue-400',
        accentBg: 'bg-blue-600',
        buttonPrimary: 'bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_4px_0_rgb(29,78,216)] active:shadow-none active:translate-y-[4px]',
        buttonSecondary: 'bg-slate-700 text-white',
        font: 'font-sans',
        navBg: 'bg-slate-900 border-t border-slate-800',
      };
  }
};