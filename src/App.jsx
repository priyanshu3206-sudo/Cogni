import React, { useState, useEffect, useRef } from 'react';
import { stories, quotes, uiTranslations, sections, stateToThemeMap, voiceProfiles } from './data/stories';
import EmotionSelector from './components/EmotionSelector';
import StoryCard from './components/StoryCard';
import QuoteFooter from './components/QuoteFooter';
import { startAmbientDrone, stopAmbientDrone, setAmbientDroneVolume } from './utils/audio-ambient';
import { generateStory, analyzeEmotionText } from './utils/gemini';
import { generateTTS } from './utils/elevenlabs';

// Reusable SVG Leaf logo component
const IconLeaf = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 20c8 0 14-6 15-15-9 1-14 6-15 15z" />
    <path d="M9 15c2-2 4-4 9-9" />
  </svg>
);

export default function App() {
  const [language, setLanguage] = useState(
    localStorage.getItem('memora_lang') || 'en'
  );
  
  // Platform navigation views: 'home', 'category', 'player'
  const [currentView, setCurrentView] = useState('home');
  const [selectedSection, setSelectedSection] = useState(null); // 'adhd', 'anxiety', 'emergency'
  const [activeState, setActiveState] = useState(null); // e.g., 'panicAttack'
  
  // Custom user name for personalization
  const [userName, setUserName] = useState(
    localStorage.getItem('memora_username') || 'Friend'
  );

  // Text-input emotion detection states
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedIntensity, setDetectedIntensity] = useState(null);
  const [detectedStateLabel, setDetectedStateLabel] = useState(null);

  // Gemini story generator states
  const [activeStory, setActiveStory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);

  // ElevenLabs and Narration player states
  const [narratorStyle, setNarratorStyle] = useState('comforting');
  const [ttsLoading, setTtsLoading] = useState(false);
  const [usingElevenLabsFallback, setUsingElevenLabsFallback] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ambientMusicActive, setAmbientMusicActive] = useState(false);
  
  const [voices, setVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState(null);
  
  const [rate, setRate] = useState(0.9);
  const [volume, setVolume] = useState(
    parseFloat(localStorage.getItem('memora_volume')) || 0.9
  );
  const [quote, setQuote] = useState('');
  const [themeMode, setThemeMode] = useState(
    localStorage.getItem('memora_theme') || 'light'
  );

  const utteranceRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // ElevenLabs HTML5 Audio element and Blob URL cache
  const audioRef = useRef(null);
  const audioCacheRef = useRef({});
  const storyCacheRef = useRef({}); // cache for Gemini generated stories

  const trans = uiTranslations['en'];

  // Initialize HTML5 Audio and attach event listeners on mount
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handlePlay = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    const handlePause = () => {
      setIsPaused(true);
    };

    const handleEnded = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(100);
    };

    const handleTimeUpdate = () => {
      if (audio.duration) {
        const pct = Math.round((audio.currentTime / audio.duration) * 100);
        setProgress(pct || 0);
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);

      // Revoke object URLs to clear browser memory cache
      Object.values(audioCacheRef.current).forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, []);

  // Update HTML5 audio properties live when adjusted
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Initialize background quote based on language & emotion
  useEffect(() => {
    const activeQuotes = quotes[language] || quotes.en;
    const randomQuote = activeQuotes[Math.floor(Math.random() * activeQuotes.length)];
    setQuote(randomQuote);
  }, [currentView, language]);

  // Handle Dark/Light Theme toggling
  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('memora_theme', themeMode);
  }, [themeMode]);

  // Save customized user name to local storage
  useEffect(() => {
    localStorage.setItem('memora_username', userName);
  }, [userName]);

  // Sync volume changes with synthesized ambient music
  useEffect(() => {
    if (ambientMusicActive) {
      setAmbientDroneVolume(volume);
    }
    localStorage.setItem('memora_volume', volume.toString());
  }, [volume, ambientMusicActive]);

  // Fetch and filter browser voices (for system fallback mode)
  useEffect(() => {
    if (!synthRef.current) return;

    const loadVoices = () => {
      const allVoices = synthRef.current.getVoices();
      const localePrefix = language === 'en' ? 'en' 
                         : language === 'hi' ? 'hi'
                         : language === 'bn' ? 'bn'
                         : 'es';
                         
      const filtered = allVoices.filter(v => v.lang.startsWith(localePrefix));
      const finalVoicesList = filtered.length > 0 ? filtered : allVoices;
      setVoices(finalVoicesList);

      const savedVoiceKey = `memora_voice_${language}`;
      const savedVoiceName = localStorage.getItem(savedVoiceKey);

      if (savedVoiceName && finalVoicesList.some(v => v.name === savedVoiceName)) {
        setSelectedVoiceName(savedVoiceName);
      } else if (finalVoicesList.length > 0) {
        let defaultChoice = finalVoicesList.find(v => v.name.includes('Natural') || v.name.includes('Google') || v.default);
        if (!defaultChoice && (language === 'hi' || language === 'bn')) {
          defaultChoice = finalVoicesList.find(v => v.lang.includes('IN'));
        } else if (!defaultChoice && language === 'es') {
          defaultChoice = finalVoicesList.find(v => v.lang.includes('ES') || v.lang.includes('MX'));
        }
        const choice = defaultChoice ? defaultChoice.name : finalVoicesList[0].name;
        setSelectedVoiceName(choice);
      }
    };

    loadVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }
  }, [language]);

  // Stop narration helper (handles both ElevenLabs and SpeechSynthesis fallback)
  const stopNarration = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setProgress(0);
  };

  // Browser SpeechSynthesis fallback generator
  const startBrowserFallbackSpeech = (storyObject, activeLang) => {
    if (!synthRef.current) return;

    const utterance = new SpeechSynthesisUtterance(storyObject.text);
    utteranceRef.current = utterance;
    
    utterance.lang = activeLang === 'en' ? 'en-US' 
                   : activeLang === 'hi' ? 'hi-IN'
                   : activeLang === 'bn' ? 'bn-IN'
                   : 'es-ES';

    if (selectedVoiceName) {
      const activeVoice = voices.find(v => v.name === selectedVoiceName);
      if (activeVoice) {
        utterance.voice = activeVoice;
      }
    }

    utterance.rate = rate;
    utterance.volume = volume;
    utterance.pitch = storyObject.voiceProfile === 'reassuring' ? 0.95 
                    : storyObject.voiceProfile === 'calming' ? 0.98 
                    : storyObject.voiceProfile === 'motivational' ? 1.05 
                    : 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(100);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onpause = () => {
      setIsPaused(true);
    };

    utterance.onresume = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const charIndex = event.charIndex;
        const totalChars = storyObject.text.length;
        setProgress(Math.min(100, Math.round((charIndex / totalChars) * 100)));
      }
    };

    synthRef.current.speak(utterance);
  };

  // Main narration playback coordinator
  const startNarration = async (storyObject = activeStory, activeLang = language, forceStyle = narratorStyle) => {
    if (!storyObject) return;

    stopNarration();

    if (usingElevenLabsFallback) {
      startBrowserFallbackSpeech(storyObject, activeLang);
      return;
    }

    const cacheKey = `${activeLang}_${forceStyle}_${storyObject.text}`;

    if (audioCacheRef.current[cacheKey]) {
      if (audioRef.current) {
        audioRef.current.src = audioCacheRef.current[cacheKey];
        audioRef.current.volume = volume;
        audioRef.current.playbackRate = rate;
        audioRef.current.play().catch(err => {
          console.warn("Audio play interrupted or failed: ", err);
        });
      }
    } else {
      setTtsLoading(true);
      try {
        const audioBlob = await generateTTS(storyObject.text, forceStyle);
        const blobUrl = URL.createObjectURL(audioBlob);
        
        audioCacheRef.current[cacheKey] = blobUrl;
        setTtsLoading(false);

        if (audioRef.current) {
          audioRef.current.src = blobUrl;
          audioRef.current.volume = volume;
          audioRef.current.playbackRate = rate;
          audioRef.current.play().catch(err => {
            console.warn("Audio play failed: ", err);
          });
        }

      } catch (err) {
        console.error("ElevenLabs narration failed, activating browser speech fallback: ", err);
        setUsingElevenLabsFallback(true);
        setTtsLoading(false);
        startBrowserFallbackSpeech(storyObject, activeLang);
      }
    }
  };

  // Navigation handlers
  const handleSelectQuickEmotion = (emotionId, targetSection) => {
    setSelectedSection(targetSection);
    setCurrentView('category');
    setActiveState(null);
  };

  // Trigger Gemini API storytelling generation
  const handleSelectSubState = async (stateId, forceRefresh = false) => {
    stopNarration();
    setActiveState(stateId);
    setProgress(0);
    setOfflineMode(false);

    const themeKey = stateToThemeMap[stateId] || "needCalming";
    const cacheKey = `${language}_${stateId}_${userName}`;

    // Load from cache if available and not a forced regeneration
    if (!forceRefresh && storyCacheRef.current[cacheKey]) {
      const cachedStory = storyCacheRef.current[cacheKey];
      setActiveStory(cachedStory);
      setCurrentView('player');
      setIsLoading(false);

      const profile = voiceProfiles[cachedStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);

      let initialStyle = "comforting";
      if (cachedStory.voiceProfile === "reassuring") initialStyle = "emergency";
      else if (cachedStory.voiceProfile === "calming") initialStyle = "calming";
      else if (cachedStory.voiceProfile === "motivational") initialStyle = "motivational";
      setNarratorStyle(initialStyle);

      setTimeout(() => {
        startNarration(cachedStory, language, initialStyle);
      }, 300);
      return;
    }

    setIsLoading(true);
    setCurrentView('player');

    const fallbackStories = (stories[language] && stories[language][themeKey]) 
                         || stories['en'][themeKey] 
                         || stories['en']["needCalming"];
    const fallbackStaticStory = fallbackStories[Math.floor(Math.random() * fallbackStories.length)];

    let enStateLabel = stateId;
    let transStateLabel = stateId;
    const sectionData = sections.find(s => s.categories.some(c => c.states.some(st => st.id === stateId)));
    if (sectionData) {
      const category = sectionData.categories.find(c => c.states.some(st => st.id === stateId));
      const stateObj = category.states.find(st => st.id === stateId);
      if (stateObj) {
        enStateLabel = stateObj.label['en'];
        transStateLabel = stateObj.label['en']; // ALWAYS IN ENGLISH FOR UI
      }
    }

    const emotionLabel = uiTranslations['en'].emotions[themeKey] || themeKey;

    let initialStyle = "comforting";
    if (fallbackStaticStory.voiceProfile === "reassuring") initialStyle = "emergency";
    else if (fallbackStaticStory.voiceProfile === "calming") initialStyle = "calming";
    else if (fallbackStaticStory.voiceProfile === "motivational") initialStyle = "motivational";
    
    setNarratorStyle(initialStyle);

    try {
      const generatedText = await generateStory(emotionLabel, enStateLabel, language, userName);

      const apiStory = {
        title: `Healing Story for ${userName}`, // ALWAYS IN ENGLISH FOR UI
        tagline: `${enStateLabel} • AI Generated`, // ALWAYS IN ENGLISH FOR UI
        text: generatedText,
        voiceProfile: fallbackStaticStory.voiceProfile || "calming",
        theme: fallbackStaticStory.theme,
        emoji: fallbackStaticStory.emoji,
        emotion: fallbackStaticStory.emotion,
        themeKey: themeKey
      };

      // Save to cache
      storyCacheRef.current[cacheKey] = apiStory;

      const profile = voiceProfiles[apiStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);
      setActiveStory(apiStory);
      setIsLoading(false);
      
      setTimeout(() => {
        startNarration(apiStory, language, initialStyle);
      }, 300);

    } catch (err) {
      console.warn("Gemini story generation failed, reverting to local fallback: ", err);
      const isQuota = err.message && (err.message.includes('429') || err.message.toLowerCase().includes('quota') || err.message.toLowerCase().includes('limit'));
      setOfflineMode(isQuota ? 'quota' : 'offline');

      const fallbackStory = {
        ...fallbackStaticStory,
        title: fallbackStaticStory.title,
        tagline: `${fallbackStaticStory.tagline} (${trans.offlineToast})`,
        emotion: fallbackStaticStory.emotion,
        emoji: fallbackStaticStory.emoji,
        themeKey: themeKey
      };

      const profile = voiceProfiles[fallbackStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);
      setActiveStory(fallbackStory);
      setIsLoading(false);

      setTimeout(() => {
        startNarration(fallbackStory, language, initialStyle);
      }, 300);
    }
  };

  // Text Emotion Analyzer Trigger
  const handleAnalyzeEmotion = async (forceRefresh = false) => {
    if (!inputText.trim()) return;

    stopNarration();
    setOfflineMode(false);

    const cacheKey = `analyze_${language}_${inputText.trim()}_${userName}`;

    // Load from cache if available and not a forced regeneration
    if (!forceRefresh && storyCacheRef.current[cacheKey]) {
      const cachedStory = storyCacheRef.current[cacheKey];
      setDetectedIntensity(cachedStory.detectedIntensity || 'Medium');
      setDetectedStateLabel(cachedStory.detectedStateLabel || cachedStory.tagline);
      setActiveState(cachedStory.activeState || 'needCalming');
      setActiveStory(cachedStory);
      setCurrentView('player');
      setIsLoading(false);
      setIsAnalyzing(false);

      const profile = voiceProfiles[cachedStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);

      let initialStyle = "comforting";
      if (cachedStory.voiceProfile === "reassuring") initialStyle = "emergency";
      else if (cachedStory.voiceProfile === "calming") initialStyle = "calming";
      else if (cachedStory.voiceProfile === "motivational") initialStyle = "motivational";
      setNarratorStyle(initialStyle);

      setTimeout(() => {
        startNarration(cachedStory, language, initialStyle);
      }, 300);
      return;
    }

    setIsAnalyzing(true);
    setDetectedIntensity(null);
    setDetectedStateLabel(null);
    setCurrentView('player'); 
    setIsLoading(true);

    try {
      const analysis = await analyzeEmotionText(inputText);
      setDetectedIntensity(analysis.intensity);
      
      let labelVal = analysis.subEmotion;
      const sectionData = sections.find(s => s.categories.some(c => c.states.some(st => st.id === analysis.subEmotion)));
      if (sectionData) {
        const category = sectionData.categories.find(c => c.states.some(st => st.id === analysis.subEmotion));
        const stateObj = category.states.find(st => st.id === analysis.subEmotion);
        if (stateObj) {
          labelVal = stateObj.label['en']; // ALWAYS IN ENGLISH FOR UI
        }
      }
      setDetectedStateLabel(labelVal);
      setActiveState(analysis.subEmotion);

      const themeKey = stateToThemeMap[analysis.subEmotion] || "needCalming";
      const fallbackStories = stories['en'][themeKey] || stories['en']["needCalming"];
      const fallbackStaticStory = fallbackStories[Math.floor(Math.random() * fallbackStories.length)];

      let enStateLabel = analysis.subEmotion;
      if (sectionData) {
        const category = sectionData.categories.find(c => c.states.some(st => st.id === analysis.subEmotion));
        const stateObj = category.states.find(st => st.id === analysis.subEmotion);
        if (stateObj) enStateLabel = stateObj.label['en'];
      }

      const emotionLabel = uiTranslations['en'].emotions[themeKey] || themeKey;
      
      let initialStyle = "comforting";
      if (fallbackStaticStory.voiceProfile === "reassuring") initialStyle = "emergency";
      else if (fallbackStaticStory.voiceProfile === "calming") initialStyle = "calming";
      else if (fallbackStaticStory.voiceProfile === "motivational") initialStyle = "motivational";
      
      setNarratorStyle(initialStyle);

      const generatedText = await generateStory(emotionLabel, enStateLabel, language, userName);

      const apiStory = {
        title: `Healing Story for ${userName}`, // ALWAYS IN ENGLISH FOR UI
        tagline: `${labelVal} • AI Generated`, // ALWAYS IN ENGLISH FOR UI
        text: generatedText,
        voiceProfile: fallbackStaticStory.voiceProfile || "calming",
        theme: fallbackStaticStory.theme,
        emoji: fallbackStaticStory.emoji,
        emotion: fallbackStaticStory.emotion,
        themeKey: themeKey,
        detectedIntensity: analysis.intensity,
        detectedStateLabel: labelVal,
        activeState: analysis.subEmotion
      };

      // Save to cache
      storyCacheRef.current[cacheKey] = apiStory;

      const profile = voiceProfiles[apiStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);
      setActiveStory(apiStory);
      setIsLoading(false);
      setIsAnalyzing(false);

      setTimeout(() => {
        startNarration(apiStory, language, initialStyle);
      }, 300);

    } catch (err) {
      console.error("Text emotion detection failed: ", err);
      const isQuota = err.message && (err.message.includes('429') || err.message.toLowerCase().includes('quota') || err.message.toLowerCase().includes('limit'));
      setOfflineMode(isQuota ? 'quota' : 'offline');
      
      setDetectedIntensity('Medium');
      const fallbackState = 'needCalming';
      const fallbackLabel = trans.emotions.anxious;
      setDetectedStateLabel(fallbackLabel);
      setActiveState(fallbackState);

      const themeKey = stateToThemeMap[fallbackState];
      const fallbackStories = (stories[language] && stories[language][themeKey]) || stories['en'][themeKey];
      const fallbackStaticStory = fallbackStories[Math.floor(Math.random() * fallbackStories.length)];

      const fallbackStory = {
        ...fallbackStaticStory,
        title: fallbackStaticStory.title,
        tagline: `${fallbackStaticStory.tagline} (${trans.offlineToast})`,
        emotion: fallbackStaticStory.emotion,
        emoji: fallbackStaticStory.emoji,
        themeKey: themeKey
      };

      let initialStyle = "comforting";
      if (fallbackStaticStory.voiceProfile === "reassuring") initialStyle = "emergency";
      else if (fallbackStaticStory.voiceProfile === "calming") initialStyle = "calming";
      setNarratorStyle(initialStyle);

      const profile = voiceProfiles[fallbackStory.voiceProfile] || voiceProfiles.calming;
      setRate(profile.rate);
      setActiveStory(fallbackStory);
      setIsLoading(false);
      setIsAnalyzing(false);

      setTimeout(() => {
        startNarration(fallbackStory, language, initialStyle);
      }, 300);
    }
  };

  const handleBackToHome = () => {
    stopNarration();
    stopAmbientDrone();
    setAmbientMusicActive(false);
    setCurrentView('home');
    setSelectedSection(null);
    setActiveState(null);
    setActiveStory(null);
    setInputText('');
    setDetectedIntensity(null);
    setDetectedStateLabel(null);
    setIsAnalyzing(false);
    setUsingElevenLabsFallback(false);
  };

  const handleBackToCategories = () => {
    stopNarration();
    setCurrentView('category');
    setActiveState(null);
    setActiveStory(null);
    setUsingElevenLabsFallback(false);
  };

  // Re-trigger generation for current active state (always bypass cache)
  const handleRegenerate = () => {
    if (activeState) {
      if (inputText) {
        handleAnalyzeEmotion(true);
      } else {
        handleSelectSubState(activeState, true);
      }
    }
  };

  // Ambient music LFO synthesizer toggle
  const handleToggleAmbientMusic = () => {
    const nextState = !ambientMusicActive;
    setAmbientMusicActive(nextState);

    if (nextState) {
      startAmbientDrone(volume);
    } else {
      stopAmbientDrone();
    }
  };

  // Handle language switch mid-session
  const handleLanguageChange = (newLang) => {
    if (newLang === language) return;
    
    stopNarration();
    setLanguage(newLang);
    localStorage.setItem('memora_lang', newLang);

    if (activeState) {
      setTimeout(() => {
        if (inputText) {
          handleAnalyzeEmotion();
        } else {
          handleSelectSubState(activeState);
        }
      }, 100);
    }
  };

  const handlePlayResume = () => {
    if (usingElevenLabsFallback) {
      if (synthRef.current && isPaused) {
        synthRef.current.resume();
        setIsPaused(false);
      } else {
        startBrowserFallbackSpeech(activeStory, language);
      }
      return;
    }

    if (audioRef.current) {
      if (isPaused) {
        audioRef.current.play().catch(err => {
          console.warn("Audio resume interrupted: ", err);
        });
        setIsPaused(false);
      } else {
        startNarration(activeStory, language, narratorStyle);
      }
    }
  };

  const handlePause = () => {
    if (usingElevenLabsFallback) {
      if (synthRef.current && isSpeaking && !isPaused) {
        synthRef.current.pause();
        setIsPaused(true);
      }
      return;
    }

    if (audioRef.current && isSpeaking && !isPaused) {
      audioRef.current.pause();
      setIsPaused(true);
    }
  };

  const handleVoiceChange = (voiceName) => {
    setSelectedVoiceName(voiceName);
    const savedVoiceKey = `memora_voice_${language}`;
    localStorage.setItem(savedVoiceKey, voiceName);
  };

  const handleNarratorStyleChange = (styleId) => {
    setNarratorStyle(styleId);
    if (activeStory) {
      setTimeout(() => {
        startNarration(activeStory, language, styleId);
      }, 100);
    }
  };

  // Dynamic layout theme background colors
  const backgroundClass = "bg-brand-cream-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100";

  return (
    <div className={`min-h-screen ${backgroundClass} transition-colors duration-1000 relative overflow-hidden flex flex-col justify-between`}>
      
      {/* Decorative ambient light blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[30vw] h-[30vw] bg-brand-sage-300/10 dark:bg-brand-sage-800/5 rounded-full filter blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] bg-brand-cream-200/10 dark:bg-slate-900/5 rounded-full filter blur-3xl animate-pulse-slow"></div>

      {/* Main Container */}
      <div className="z-10 w-full flex-grow flex flex-col">
        {/* Header Navigation */}
        <header className="w-full max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          
          {/* Logo + Title Rebranded */}
          <div className="flex flex-col cursor-pointer" onClick={handleBackToHome}>
            <span className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              COGNICOMPANION
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Calming stories for how you feel
            </span>
          </div>

          {/* User Name Input + Ambient Toggle + Lang Selector */}
          <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
            {/* User Name Personalization Input */}
            <div className="flex items-center gap-2 rounded-full bg-white/40 dark:bg-slate-800/40 border border-brand-cream-200/60 dark:border-slate-700/50 p-1 px-3 backdrop-blur-sm shadow-sm">
              <label htmlFor="username-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                {trans.userNameLabel}:
              </label>
              <input
                id="username-input"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value || 'Friend')}
                className="bg-transparent border-none text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none w-20 placeholder-slate-400"
                placeholder="Friend"
              />
            </div>

            {/* Ambient Music Toggle Button (Relocated to Header) */}
            <button
              onClick={handleToggleAmbientMusic}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-sm transition-all active:scale-95 cursor-pointer border ${
                ambientMusicActive
                  ? "bg-brand-sage-600 hover:bg-brand-sage-700 text-white border-transparent"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 text-slate-600 dark:text-slate-350 hover:bg-slate-50"
              }`}
            >
              <span>🎵</span> Ambient {ambientMusicActive ? "on" : "off"}
            </button>

            {/* Language Selector Toggles (Rebranded & Native Scripts) */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span>Language:</span>
              <div className="flex rounded-full bg-slate-200/60 dark:bg-slate-800/60 p-0.5 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm gap-0.5">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`px-3 py-1 rounded-full font-bold transition-all duration-200 cursor-pointer ${
                    language === 'en'
                      ? 'bg-brand-sage-600 text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  En
                </button>
                <button
                  onClick={() => handleLanguageChange('hi')}
                  className={`px-3 py-1 rounded-full font-bold transition-all duration-200 cursor-pointer ${
                    language === 'hi'
                      ? 'bg-brand-sage-600 text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  Hi
                </button>
              </div>
            </div>

            {/* Dark Mode toggle */}
            <button
              onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
              className="p-2.5 rounded-full bg-white/60 dark:bg-slate-800/60 border border-brand-cream-200/50 dark:border-slate-700 hover:shadow-md transition-all active:scale-95 text-sm cursor-pointer"
              aria-label="Toggle theme"
            >
              {themeMode === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </header>

        {/* Home view / Main content */}
        <main className="w-full max-w-5xl mx-auto flex-grow flex flex-col justify-center py-6 px-4">
          
          {currentView !== 'home' && (
            <div className="w-full max-w-3xl mx-auto px-4 mb-4">
              <button
                onClick={currentView === 'player' ? (inputText ? handleBackToHome : handleBackToCategories) : handleBackToHome}
                disabled={isLoading || isAnalyzing || ttsLoading}
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-all active:scale-95 disabled:opacity-50 cursor-pointer shadow-sm"
              >
                ← Back
              </button>
            </div>
          )}
          
          {/* Main platform details - hidden on player to reduce cognitive load */}
          {currentView !== 'player' && (
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-850 dark:text-slate-100 mb-3 tracking-tight">
                {trans.appTitle}
              </h1>
              <p className="text-xl md:text-2xl font-bold text-brand-sage-600 dark:text-brand-sage-400 mb-3">
                {trans.subtitle}
              </p>
              <p className="max-w-xl mx-auto text-base md:text-lg text-slate-500 dark:text-slate-400">
                {trans.description}
              </p>
            </div>
          )}

          {/* Conditional Navigation / State Selector */}
          {currentView === 'home' && (
            <>
              {/* AI TEXT EMOTION DETECTOR INPUT SECTION */}
              <div className="w-full max-w-3xl mx-auto my-6 px-4 animate-fade-in-up">
                <div className="bg-white/50 dark:bg-slate-900/40 border border-brand-cream-200 dark:border-slate-800 rounded-3xl p-6 backdrop-blur-md shadow-sm flex flex-col gap-4">
                  <h3 className="text-lg font-bold text-slate-750 dark:text-slate-200 flex items-center gap-2">
                    <span>🤖</span> {trans.detectHeading}
                  </h3>
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={trans.detectPlaceholder}
                    rows={3}
                    className="w-full p-4 rounded-2xl border border-brand-cream-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 text-slate-750 dark:text-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-brand-sage-400 placeholder-slate-400"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleAnalyzeEmotion}
                      disabled={!inputText.trim()}
                      className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-sage-600 hover:bg-brand-sage-700 text-white font-bold text-base shadow-sm transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>✨</span> {trans.detectButton}
                    </button>
                  </div>
                </div>
              </div>

              {/* QUICK ACCESS GRID */}
              <EmotionSelector 
                view="home"
                onSelectQuickEmotion={handleSelectQuickEmotion}
                language={language}
              />
            </>
          )}

          {currentView === 'category' && (
            <EmotionSelector 
              view="category"
              selectedSection={selectedSection}
              activeState={activeState}
              onSelectSubState={handleSelectSubState}
              onBackToHome={handleBackToHome}
              language={language}
            />
          )}

          {/* Narrator Player Interface */}
          {currentView === 'player' && (
            <div className="transition-all duration-500 ease-in-out transform">
              {/* Dynamic Loading State vs Story Card */}
              {isLoading || isAnalyzing || ttsLoading ? (
                <div className="w-full max-w-3xl mx-auto px-4 my-6 animate-fade-in-up">
                  <div className="rounded-3xl border border-brand-cream-200 dark:border-slate-850 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl shadow-lg p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
                    <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
                      <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-sage-400 opacity-20 animate-pulse"></div>
                      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-sage-600"></div>
                      <span className="absolute text-2xl"><IconLeaf className="w-8 h-8 text-brand-sage-600" /></span>
                    </div>
                    <p className="text-xl font-bold text-slate-800 dark:text-slate-100">
                      {isAnalyzing ? trans.detectLoading 
                       : ttsLoading ? trans.voiceGenerating 
                       : trans.generatingMessage}
                    </p>
                    <p className="text-sm text-slate-400 dark:text-slate-500 mt-2 italic">
                      {ttsLoading ? "Synthesizing ultra-realistic voice models..." : "Personalizing your therapeutic story with Gemini AI..."}
                    </p>
                  </div>
                </div>
              ) : (
                activeStory && (
                  <StoryCard 
                    story={activeStory}
                    isSpeaking={isSpeaking}
                    isPaused={isPaused}
                    language={language}
                    progress={progress}
                    onRegenerate={handleRegenerate}
                    offlineMode={offlineMode}
                    detectedIntensity={detectedIntensity}
                    detectedStateLabel={detectedStateLabel}
                    onPlay={handlePlayResume}
                    onPause={handlePause}
                    onStop={stopNarration}
                    onReplay={() => startNarration(activeStory, language, narratorStyle)}
                    onNewStory={handleBackToHome}
                    narratorStyle={narratorStyle}
                    onNarratorStyleChange={handleNarratorStyleChange}
                  />
                )
              )}
            </div>
          )}
        </main>
      </div>

      {/* Footer view */}
      <div className="z-10">
        <QuoteFooter quote={quote} language={language} />
      </div>
    </div>
  );
}
