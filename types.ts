export type ThemeOption = 'standard' | 'anime' | 'cyberpunk' | 'minimal' | 'retro' | 'forest' | 'sunset';
export type VibeType = 'gen_alpha' | 'gen_z' | 'millennial' | 'professional';
export type Language = 'english' | 'hindi' | 'telugu';

export interface UserProfile {
  name: string;
  age: number;
  ageGroup: string;
  interests: string[];
  profilePicture?: string; // Base64 string
  
  // Enhanced Personalization Fields
  vibe: VibeType;
  isProfessionalMode: boolean; // Toggle for strict mode
  preferredTheme: ThemeOption;
  language: Language; // Latin script Hindi/Telugu
  
  // Pluralized Favorites
  favoriteArtists: string[]; // "Artists/Bands"
  favoritePersons: string[]; 
  favoriteMovies: string[];
  favoriteSongs: string[];
  favoriteShows: string[];
  hobbies: string[];
  
  languageStyle: string;
  
  // Curriculum Fields
  experienceLevel: string;
  primaryGoal: string;
  
  apiKey: string;
  xp: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  lastHeartRegen: string;
  lastLoginDate: string;
  hasSeenOnboardingTour: boolean; // New flag for the tour
  
  // Progress Tracking
  topicMastery: Record<string, number>; 
  completedTopicIds: string[]; 
  unlockedModuleIds: string[]; 
  badges: string[];
}

export interface Lesson {
  id: string;
  type: 'theory' | 'drill';
  topic: string;
  concept: string;
  explanation: string;
  pythonCode: string;
  // For Theory:
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
  };
  // For Drills:
  challenge?: {
    instructions: string;
    starterCode: string;
    solutionKeyword: string; // Internal hint for validation
  };
}

export interface ChatMessage {
  id: string; // Unique ID for keying
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum AppView {
  PRIVACY = 'PRIVACY', // New view
  ONBOARDING = 'ONBOARDING',
  PLACEMENT = 'PLACEMENT', 
  HOME = 'HOME',      
  LEARN = 'LEARN',    
  CHAT = 'CHAT',      
  PROFILE = 'PROFILE', 
  LESSON = 'LESSON'   
}

export interface CourseTopic {
  id: string;
  title: string;
  type: 'theory' | 'practical' | 'quiz' | 'exam';
  icon?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  color: string; // Tailwind class
  topics: CourseTopic[];
}