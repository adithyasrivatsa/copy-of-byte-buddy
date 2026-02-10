import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, Lesson } from "../types";

// Helper to get AI instance with user's key
const getAI = (apiKey: string) => new GoogleGenAI({ apiKey });

// Helper to pick ONE random interest to focus on from lists
const getRandomInterestContext = (user: UserProfile) => {
  if (user.isProfessionalMode) {
    return "User prefers strict, academic, and professional examples. No pop culture references.";
  }

  // Collection of all possible interest arrays
  const interestCategories = [
    { label: 'Favorite Person', items: user.favoritePersons },
    { label: 'Favorite Artist/Band', items: user.favoriteArtists },
    { label: 'Favorite Movie', items: user.favoriteMovies },
    { label: 'Favorite Show', items: user.favoriteShows },
    { label: 'Favorite Song', items: user.favoriteSongs },
    { label: 'Hobby', items: user.hobbies },
  ];

  // Filter out categories that are empty
  const availableCategories = interestCategories.filter(
    cat => cat.items && cat.items.length > 0 && cat.items[0] !== ''
  );
  
  // Fallback if user skipped everything
  if (availableCategories.length === 0) return "User likes general technology.";

  // 1. Pick a random category
  const randomCat = availableCategories[Math.floor(Math.random() * availableCategories.length)];
  
  // 2. Pick a random item from that category
  const randomItem = randomCat.items[Math.floor(Math.random() * randomCat.items.length)];

  return `
    PERSONALIZATION FOCUS (Use this ONE reference):
    - Category: ${randomCat.label}
    - Value: "${randomItem}"
    - Metaphor: Explain the concept using *only* this reference.
  `;
};

// Helper to construct persona context string
const getPersonaContext = (user: UserProfile, specificInterest: string) => `
    Student Profile:
    - Age Group: ${user.ageGroup} (${user.age} years old)
    - Experience: Absolute Beginner (Needs ELI5 / Toddler explanations)
    - Goal: ${user.primaryGoal}
    - Vibe: ${user.isProfessionalMode ? 'Professional/Academic' : user.vibe}
    - Language Preference: ${user.language} (LATIN SCRIPT ONLY)
    ${specificInterest}
`;

// Helper to get language specific instruction
const getLanguageInstruction = (lang: string) => {
  if (lang === 'hindi') {
    return `
    CRITICAL LANGUAGE RULE: HINDI (LATIN SCRIPT / HINGLISH) ONLY.
    - Do NOT use Devanagari script.
    - Write explanations like: "Variables ek container ki tarah hote hain."
    - Python code and keywords remain in English.
    `;
  }
  if (lang === 'telugu') {
    return `
    CRITICAL LANGUAGE RULE: TELUGU (LATIN SCRIPT / TANGLISH) ONLY.
    - Do NOT use Telugu script.
    - Write explanations like: "Variables oka container laga untayi."
    - Python code and keywords remain in English.
    `;
  }
  return "Language: English";
};

export const generateLesson = async (
  user: UserProfile,
  topic: string,
  mode: 'theory' | 'drill' = 'theory'
): Promise<Lesson> => {
  const ai = getAI(user.apiKey);
  
  const specificInterest = getRandomInterestContext(user);
  const context = getPersonaContext(user, specificInterest);
  const langRules = getLanguageInstruction(user.language);
  
  let promptInstructions = "";
  
  // Theory: ELI5 Explanation + MCQ
  if (mode === 'theory') {
    promptInstructions = `
    TASK: Create a BEGINNER CODING LESSON (Theory).
    1. EXPLAIN ${topic} as if teaching a 5-year-old.
    2. Define ANY technical word (like "syntax", "variable", "integer") simply.
    3. Use the PERSONALIZATION FOCUS to make a concrete analogy.
    4. Code: 3-4 lines of very simple Python.
    5. Quiz: 1 simple multiple choice question to check understanding.
    `;
  } 
  // Drill: Interactive Coding Challenge
  else {
    promptInstructions = `
    TASK: Create a CODING CHALLENGE (Drill).
    1. Brief scenario involving the PERSONALIZATION FOCUS.
    2. Ask the user to write code to solve a problem (e.g., "Create a variable named X", "Print the name of Y").
    3. Provide "starterCode" with comments or empty variables.
    4. Do NOT provide the full solution in the 'pythonCode' field, just an example.
    `;
  }

  const prompt = `
    Topic: ${topic}
    ${context}
    ${langRules}
    ${promptInstructions}
    
    Output JSON format only.
  `;

  // Define Schema based on mode
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      topic: { type: Type.STRING },
      type: { type: Type.STRING, enum: ["theory", "drill"] },
      concept: { type: Type.STRING, description: "Simple title" },
      explanation: { type: Type.STRING, description: "The ELI5 lesson text or scenario" },
      pythonCode: { type: Type.STRING, description: "Example code" },
      // Optional Quiz (Theory)
      quiz: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER }
        },
        nullable: true
      },
      // Optional Challenge (Drill)
      challenge: {
        type: Type.OBJECT,
        properties: {
          instructions: { type: Type.STRING, description: "What the user must type" },
          starterCode: { type: Type.STRING, description: "Code to appear in editor" },
          solutionKeyword: { type: Type.STRING, description: "Keyword to check for internally" }
        },
        nullable: true
      }
    },
    required: ["topic", "concept", "explanation", "pythonCode"]
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    const data = JSON.parse(text);
    return {
      id: Date.now().toString(),
      type: mode,
      ...data
    };
  } catch (error) {
    console.error("Lesson generation failed:", error);
    throw error;
  }
};

export const evaluateCodeSubmission = async (
  apiKey: string,
  userCode: string,
  instructions: string,
  topic: string
): Promise<{ correct: boolean; feedback: string }> => {
  const ai = getAI(apiKey);
  const prompt = `
    You are a friendly Python tutor.
    User Task: ${instructions}
    Topic: ${topic}
    
    User's Code:
    ${userCode}
    
    Did the user solve the task correctly? 
    Ignore minor syntax errors if the logic is right.
    If wrong, explain simply like they are 5.
    
    Output JSON: { "correct": boolean, "feedback": string }
  `;
  
  try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      return JSON.parse(response.text || '{"correct": false, "feedback": "Error"}');
  } catch (e) {
      return { correct: false, feedback: "Could not evaluate code." };
  }
};

export const simulateCodeExecution = async (
  apiKey: string,
  code: string
): Promise<string> => {
  const ai = getAI(apiKey);
  const prompt = `
    Read the following Python code and describe its output as if you executed it.
    Do NOT run untrusted code. Just analyze logic and print statements.
    
    Code:
    ${code}
    
    Output format:
    Output: <simulated output>
    Explanation: <1 sentence analysis>
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text || "No output generated.";
};

export const getChatResponseStream = async (
  user: UserProfile,
  history: { role: string; parts: { text: string }[] }[],
  message: string
) => {
  const ai = getAI(user.apiKey);
  const specificInterest = getRandomInterestContext(user);
  const context = getPersonaContext(user, specificInterest);
  const langRules = getLanguageInstruction(user.language);
  
  const systemInstruction = `
    You are ByteBuddy, a personalized Python tutor for BEGINNERS.
    ${context}
    ${langRules}
    
    Style Guide:
    - Explain things like I am 5 years old.
    - Break down every definition.
    - If I ask for code, give me code but explain it simply.
    - Use the PERSONALIZATION FOCUS for analogies.
    - STRICTLY follow the Latin-script rule for Hindi/Telugu.
  `;

  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: { systemInstruction },
    history: history
  });

  return chat.sendMessageStream({ message });
};