import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Generates a therapeutic healing story dynamically using Google Gemini API.
 * 
 * @param {string} emotion - High-level emotion category.
 * @param {string} subEmotion - Detailed sub-state selection.
 * @param {string} language - Locale code ('en', 'hi', 'bn', or 'es').
 * @param {string} userName - Custom name of the user.
 * @returns {Promise<string>} Generated story text.
 */
export async function generateStory(emotion, subEmotion, language, userName = "Friend") {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is not configured in .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  let langLabel = "English";
  if (language === 'hi') langLabel = "Hindi (हिन्दी)";
  else if (language === 'bn') langLabel = "Bengali (বাংলা)";
  else if (language === 'es') langLabel = "Spanish (Español)";

  const prompt = `You are an AI therapeutic storyteller.

Generate an immersive, calming, and detailed therapeutic story based on:
Emotion: ${emotion}
Sub Emotion: ${subEmotion}
User Name: ${userName}
Language: ${langLabel}

Rules:
- Generate the story entirely in the selected language: ${langLabel}
- Do NOT translate word-for-word.
- Write naturally as if the story was originally written in that language.
- Use culturally appropriate names, expressions, and storytelling style:
  * For English: Simple, comforting storytelling.
  * For Hindi: Warm, family-oriented storytelling using natural Hindi.
  * For Bengali: Gentle storytelling inspired by Bengali culture, nature, and nostalgia.
  * For Spanish: Natural conversational Spanish with a comforting and hopeful tone.
- Story must be emotionally calming and supportive.
- Must help ADHD, anxiety, stress, or loneliness depending on input.
- Use nature-based metaphors (rain, river, stars, trees, mountains, ocean).
- Avoid medical or clinical language.
- The story must be comforting, and have a word count between 90 and 140 words.
- The story MUST have a minimum of 5 distinct lines/paragraphs and a maximum of 7 distinct lines/paragraphs. Separate each stage/line with a newline character. Each line should contain 1 complete, therapeutic sentence.
- End with a hopeful or grounding message on the final line.`;

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.7
    }
  });

  const response = await result.response;
  const text = response.text();

  if (!text) {
    throw new Error("Empty response received from Gemini API.");
  }

  return text.trim();
}

/**
 * Analyzes raw user text to classify the main emotion, sub-emotion, and intensity.
 * Returns structured JSON matching the platform data keys.
 * 
 * @param {string} userInput - The user's input text describing how they feel.
 * @returns {Promise<Object>} Object containing { emotion, subEmotion, intensity }.
 */
export async function analyzeEmotionText(userInput) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is not configured in .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  
  const model = genAI.getGenerativeModel({ 
    model: "gemini-flash-latest",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.1
    }
  });

  const allowedSubEmotions = [
    // ADHD States
    "cantFocus", "easilyDistracted", "mindWandering", "taskAvoidance", "procrastinating",
    "feelingRestless", "tooMuchEnergy", "cantSitStill", "impulsive",
    "easilyFrustrated", "feelingOverwhelmed", "emotionalOutburst", "feelingIrritated", "moodSwings",
    "troubleStartingTasks", "troubleFinishingTasks", "poorTimeManagement", "forgetfulness", "disorganization",
    "needFocus", "needStructure", "needMotivation", "needABreak", "needCalming",
    // Anxiety States
    "feelingAnxious", "constantWorry", "feelingUneasy", "nervous", "feelingUnsafe",
    "fearOfJudgment", "fearOfEmbarrassment", "fearOfPublicSpeaking", "fearOfMeetingNewPeople", "socialOverthinking",
    "examAnxiety", "performanceAnxiety", "deadlineStress", "fearOfFailure", "interviewAnxiety",
    "worryAboutHealth", "fearOfIllness", "fearOfMedicalProblems",
    "fearOfRejection", "fearOfAbandonment", "relationshipStress", "trustIssues",
    "uncertaintyAboutFuture", "careerAnxiety", "financialWorry", "lifeDirectionConfusion",
    "racingThoughts", "rapidHeartbeat", "troubleBreathing", "feelingTense", "feelingPanicked",
    "fearAtNight", "cantSleepDueToWorry", "nighttimeOverthinking", "fearOfUnknown",
    // Emergency States
    "panicAttack", "severeAnxiety", "emotionalBreakdown", "intenseFear", "completelyOverwhelmed",
    "uncontrollableCrying", "extremeStress", "suddenEmotionalShock", "feelingOutOfControl",
    "helpMeCalmDown", "helpMeBreathe", "helpMeFeelSafe", "groundMe", "helpMeSleep"
  ];

  const prompt = `Analyze the following user text. It may be written in English, Hindi, Bengali, or Spanish.
Detect:
1. Main Emotion (Must be one of: "adhd", "anxiety", "emergency")
2. Sub Emotion (Must be one of these exact allowed sub-state strings: ${JSON.stringify(allowedSubEmotions)})
3. Emotional Intensity (Must be one of: "Low", "Medium", "High")

You MUST return ONLY a valid JSON object matching this schema:
{
  "emotion": "adhd" | "anxiety" | "emergency",
  "subEmotion": "one of the allowed sub-state strings listed above",
  "intensity": "Low" | "Medium" | "High"
}

User Text: "${userInput}"`;

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }]
  });

  const response = await result.response;
  const text = response.text();

  if (!text) {
    throw new Error("Empty response received from emotion classifier API.");
  }

  const payload = JSON.parse(text.trim());

  if (!payload.emotion || !payload.subEmotion || !payload.intensity) {
    throw new Error("Invalid JSON structure received from Gemini classifier.");
  }

  if (!allowedSubEmotions.includes(payload.subEmotion)) {
    if (payload.emotion === 'emergency') payload.subEmotion = 'panicAttack';
    else if (payload.emotion === 'adhd') payload.subEmotion = 'cantFocus';
    else payload.subEmotion = 'feelingAnxious';
  }

  return payload;
}
