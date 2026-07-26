import React, { useState } from 'react';
import { uiTranslations } from '../data/stories';
import BreathingCoach from './BreathingCoach';

export default function StoryCard({ 
  story, 
  isSpeaking, 
  isPaused, 
  language = 'en', 
  progress = 0,
  onRegenerate,
  offlineMode = false,
  detectedIntensity = null,
  detectedStateLabel = null,
  onPlay,
  onPause,
  onStop,
  onReplay,
  onNewStory,
  narratorStyle = 'comforting',
  onNarratorStyleChange
}) {
  const [fontSize, setFontSize] = useState(18); // default readable size
  const trans = uiTranslations['en']; // ALWAYS IN ENGLISH FOR UI

  if (!story) return null;

  // Determine if breathing coach should appear based on the voice profile (reassuring = emergency/panic/breathe)
  const isEmergencyTheme = story.voiceProfile === 'reassuring';

  // Intensity meter visual configurations
  const intensityMap = {
    Low: { 
      label: 'Low Energy' 
    },
    Medium: { 
      label: 'Moderate Energy' 
    },
    High: { 
      label: 'High Energy' 
    }
  };
  const intensityData = detectedIntensity ? intensityMap[detectedIntensity] : { label: 'Calm Energy' };

  const getThemeColors = () => {
    const key = story.themeKey || 'needCalming';
    
    // ADHD / focus categories -> Sage
    if (['cantFocus', 'hyperactive', 'emotionalRegulation', 'needMotivation', 'needFocus', 'needStructure'].includes(key)) {
      return 'bg-brand-sage-50 text-brand-sage-500 border border-brand-sage-200/50 dark:bg-brand-sage-950/40 dark:text-brand-sage-400';
    }
    // Anxiety / calming categories -> Sky Blue
    if (['needCalming', 'cantSleep', 'panicAttack', 'helpMeBreathe', 'grounding'].includes(key)) {
      return 'bg-brand-blue-100/50 text-slate-700 dark:bg-brand-blue-950/40 dark:text-brand-blue-300 border border-brand-blue-500/20';
    }
    // Emotional / warm / sad categories -> Peach / Coral
    return 'bg-brand-coral-100/30 text-brand-coral-600 dark:bg-brand-coral-950/40 dark:text-brand-coral-400 border border-brand-coral-200/20';
  };
  const themeColors = getThemeColors();

  // Get active emotion name (English fallback)
  const activeEmotionName = trans.emotions[story.themeKey] || story.emotion;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 my-6">
      <div 
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl shadow-lg transition-all duration-500 transform animate-fade-in-up"
      >
        <div className="p-6 md:p-10 pt-8 md:pt-10">
          
          {/* Top Info Header Row */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2">
              <span className={`px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${themeColors}`}>
                {story.emoji} {activeEmotionName} &middot; {intensityData.label}
              </span>
              
              {isSpeaking && (
                <span className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPaused ? 'bg-amber-400' : 'bg-brand-sage-500'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isPaused ? 'bg-amber-500' : 'bg-brand-sage-600'}`}></span>
                </span>
              )}
            </div>

            {/* Offline Mode Banner */}
            {offlineMode ? (
              <span className="px-3 py-1 text-xs font-bold text-brand-coral-700 dark:text-brand-coral-300 bg-brand-coral-500/10 rounded-full border border-brand-coral-500/20">
                ⚠️ {offlineMode === 'quota' ? 'API Quota Reached' : 'offline'}
              </span>
            ) : (
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 italic uppercase">
                {isSpeaking ? (isPaused ? 'Paused' : 'Narrating...') : 'Ready'}
              </span>
            )}
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-6 tracking-tight font-heading">
            Your Story
          </h2>

          {/* Emergency support breathing component */}
          {isEmergencyTheme && (
            <div className="mb-6">
              <BreathingCoach language={language} />
            </div>
          )}

          {/* Story Content */}
          <div 
            className="text-slate-700 dark:text-slate-200 font-sans leading-relaxed select-text whitespace-pre-wrap mb-8 text-base md:text-lg"
            style={{ fontSize: `${fontSize}px` }}
          >
            {story.text}
          </div>

          {/* Smooth Color Progress Bar */}
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-8 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-brand-sage-200 via-brand-sage-400 to-brand-sage-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Narrator Profile Selection Panel */}
          <div className="flex flex-col gap-3 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                🎙 NARRATOR
              </span>
              
              {/* Font Size Adjuster (Elderly-Friendly) */}
              <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-xs">
                <button 
                  onClick={() => setFontSize(Math.max(14, fontSize - 2))} 
                  className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold active:scale-95 cursor-pointer"
                  title="Decrease Font Size"
                >
                  A-
                </button>
                <span className="w-8 text-center font-bold text-slate-500 dark:text-slate-400">{fontSize}px</span>
                <button 
                  onClick={() => setFontSize(Math.min(26, fontSize + 2))} 
                  className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold active:scale-95 cursor-pointer"
                  title="Increase Font Size"
                >
                  A+
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onNarratorStyleChange('comforting')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  narratorStyle === 'comforting'
                    ? 'bg-brand-sage-600 text-white border-transparent shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Comforting
              </button>
              <button
                onClick={() => onNarratorStyleChange('calming')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  narratorStyle === 'calming'
                    ? 'bg-brand-sage-600 text-white border-transparent shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Calming
              </button>
            </div>
          </div>

          {/* Action Navigation Controls Panel */}
          <div className="flex flex-wrap items-center gap-3 mt-6 border-t border-slate-100 dark:border-slate-800/80 pt-6 text-xs">
            {isSpeaking && !isPaused ? (
              <button
                onClick={onPause}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>⏸</span> Pause
              </button>
            ) : (
              <button
                onClick={onPlay}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-sage-600 hover:bg-brand-sage-700 text-white font-bold shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>▶</span> Play
              </button>
            )}
            
            <button
              onClick={onReplay}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-250 font-bold shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>🔁</span> Replay
            </button>
            
            <button
              onClick={onStop}
              disabled={!isSpeaking}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                isSpeaking
                  ? "bg-brand-coral-500 hover:bg-brand-coral-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-transparent"
              }`}
            >
              <span>⏹</span> Stop
            </button>
            
            <button
              onClick={onNewStory}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-250 font-bold shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>✨</span> New story
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
