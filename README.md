# ByteBuddy 🦉

> **The 8-Second Data Structures Tutor**

ByteBuddy is a gamified, AI-powered learning application designed to teach Data Structures and Algorithms in bite-sized, 8-second lessons. Whether you're a beginner just starting out or looking to brush up on specific topics, ByteBuddy adapts to your level and keeps you engaged with streaks, XP, and unlockable themes.

## ✨ Features

- **🎯 Bite-Sized Learning**: Curriculum broken down into manageable chunks.
- **🤖 AI Tutor**: Integrated Chat Tutor powered by Google Gemini to answer your questions instantly.
- **🎮 Gamification**:
  - **Hearts System**: Manage your health as you learn.
  - **XP & Levels**: Gain experience and level up from Beginner to Advanced.
  - **Unlocks**: Progress through modules like *Origin*, *Flow*, and *Loop*.
- **🎨 Themes**: Customize your experience with themes, including a special **Anime** theme with sakura animations.
- **📊 Progress Tracking**: Visual dashboard to track your mastery of different topics.
- **📱 Responsive Design**: Works seamlessly on desktop and mobile.

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Integration**: [Google Gemini AI](https://deepmind.google/technologies/gemini/)

## 🚀 Getting Started

Follow these steps to get ByteBuddy running locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone https://github.com/adithyasrivatsa/copy-of-byte-buddy.git
    cd copy-of-byte-buddy
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    - Create a `.env.local` file in the root directory (or use the existing one).
    - Add your Gemini API Key:
      ```env
      GEMINI_API_KEY=your_api_key_here
      ```

4.  **Run the application**:
    ```bash
    npm run dev
    ```

5.  **Open in Browser**:
    Visit `http://localhost:5173` (or the URL shown in your terminal).

## 📂 Project Structure

- `src/components`: UI components (Dashboard, LessonView, ChatTutor, etc.)
- `src/data`: Curriculum and lesson data.
- `src/utils`: Helper functions and theme definitions.
- `src/types.ts`: TypeScript definitions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
