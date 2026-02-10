import { CourseModule } from '../types';

export const CURRICULUM: CourseModule[] = [
  {
    id: 'mod_origin',
    title: 'Module 0: Absolute Origins',
    description: 'What is Python and why does it exist?',
    color: 'bg-indigo-600',
    topics: [
      { id: '0.0.1', title: 'What is Coding?', type: 'theory', icon: '💻' },
      { id: '0.0.2', title: 'Meet Python (History)', type: 'theory', icon: '📜' },
      { id: '0.0.3', title: 'Why Python?', type: 'theory', icon: '🚀' },
      { id: '0.0.4', title: 'Hello World', type: 'practical', icon: '👋' },
      { id: '0.0.5', title: 'Comments (#)', type: 'practical', icon: '🤫' }
    ]
  },
  {
    id: 'mod_0',
    title: 'Module 1: Setup & Environment',
    description: 'Getting your tools ready.',
    color: 'bg-slate-600',
    topics: [
      { id: '0.1', title: 'Install Python', type: 'practical', icon: '⬇️' },
      { id: '0.2', title: 'Code Editors (VS Code)', type: 'theory', icon: '📝' },
      { id: '0.3', title: 'The Terminal', type: 'practical', icon: '🖥️' },
      { id: '0.4', title: 'Setup Quiz', type: 'exam', icon: '✅' }
    ]
  },
  {
    id: 'mod_1',
    title: 'Module 2: Basic Data',
    description: 'Strings, Numbers, and Variables.',
    color: 'bg-blue-500',
    topics: [
      { id: '1.1', title: 'Variables (The Box)', type: 'theory', icon: '📦' },
      { id: '1.2', title: 'Strings (Text)', type: 'practical', icon: '💬' },
      { id: '1.3', title: 'Integers & Floats', type: 'practical', icon: '🔢' },
      { id: '1.4', title: 'Booleans (True/False)', type: 'theory', icon: '💡' },
      { id: '1.5', title: 'Basic Math (+ - * /)', type: 'practical', icon: '➗' },
      { id: '1.6', title: 'Type Conversion', type: 'practical', icon: '🔄' },
      { id: '1.7', title: 'Data Types Exam', type: 'exam', icon: '🏆' }
    ]
  },
  {
    id: 'mod_flow',
    title: 'Module 3: Control Flow',
    description: 'Making decisions in code.',
    color: 'bg-teal-500',
    topics: [
      { id: 'flow.1', title: 'Comparison (==, >)', type: 'theory', icon: '⚖️' },
      { id: 'flow.2', title: 'If Statements', type: 'practical', icon: '❓' },
      { id: 'flow.3', title: 'Else & Elif', type: 'practical', icon: '🔀' },
      { id: 'flow.4', title: 'Logical And/Or', type: 'theory', icon: '🔗' },
      { id: 'flow.5', title: 'Flow Exam', type: 'exam', icon: '🚧' }
    ]
  },
  {
    id: 'mod_loop',
    title: 'Module 4: Loops',
    description: 'Doing things over and over.',
    color: 'bg-orange-500',
    topics: [
      { id: 'loop.1', title: 'What is a Loop?', type: 'theory', icon: '🔄' },
      { id: 'loop.2', title: 'For Loops', type: 'practical', icon: '🔢' },
      { id: 'loop.3', title: 'While Loops', type: 'practical', icon: '⏳' },
      { id: 'loop.4', title: 'Break & Continue', type: 'practical', icon: '🛑' },
      { id: 'loop.5', title: 'Loops Exam', type: 'exam', icon: '🎢' }
    ]
  },
  {
    id: 'mod_2',
    title: 'Module 5: Data Structures I',
    description: 'Lists and Dictionaries.',
    color: 'bg-indigo-500',
    topics: [
      { id: '2.0', title: 'Lists (Arrays)', type: 'practical', icon: '📚' },
      { id: '2.1', title: 'List Methods (Append)', type: 'practical', icon: '➕' },
      { id: '2.2', title: 'Dictionaries (Key/Value)', type: 'theory', icon: '📖' },
      { id: '2.3', title: 'Sets & Tuples', type: 'theory', icon: '🎒' },
      { id: '2.4', title: 'Data Structures Exam', type: 'exam', icon: '🏆' }
    ]
  },
  {
    id: 'mod_3',
    title: 'Module 6: Functions',
    description: 'Reusable code blocks.',
    color: 'bg-purple-500',
    topics: [
      { id: '3.1', title: 'Defining Functions', type: 'practical', icon: 'ƒ' },
      { id: '3.2', title: 'Parameters & Args', type: 'practical', icon: '📥' },
      { id: '3.3', title: 'Return Values', type: 'practical', icon: '📤' },
      { id: '3.4', title: 'Scope (Global/Local)', type: 'theory', icon: '🔭' },
      { id: '3.5', title: 'Functions Exam', type: 'exam', icon: '⚔️' }
    ]
  },
  {
    id: 'mod_adv',
    title: 'Module 7: Advanced Concepts',
    description: 'OOP and Libraries.',
    color: 'bg-pink-500',
    topics: [
      { id: '4.1', title: 'Classes & Objects', type: 'theory', icon: '🏗️' },
      { id: '4.2', title: 'Inheritance', type: 'practical', icon: '👪' },
      { id: '4.3', title: 'Modules & Imports', type: 'practical', icon: '📦' },
      { id: '4.4', title: 'Pip & Packages', type: 'theory', icon: '🚚' },
      { id: '4.5', title: 'Final Boss Exam', type: 'exam', icon: '🎓' }
    ]
  }
];