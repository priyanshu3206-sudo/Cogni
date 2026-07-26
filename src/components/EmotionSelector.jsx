import React from 'react';
import { quickEmotions, sections, uiTranslations } from '../data/stories';

export default function EmotionSelector({
  view = 'home',
  selectedSection = null,
  activeState = null,
  onSelectQuickEmotion,
  onSelectSubState,
  onBackToHome,
  language = 'en'
}) {
  const trans = uiTranslations['en']; // ALWAYS IN ENGLISH FOR UI

  // Gentle color mapping for the mood cards as per specs
  const emotionColorMap = {
    // Positive / Calm -> Sage tones
    happy: { bg: 'bg-brand-sage-50/60 dark:bg-brand-sage-950/10', border: 'border-brand-sage-200/60 dark:border-brand-sage-800/40', hoverBorder: 'hover:border-brand-sage-400', hoverBg: 'hover:bg-brand-sage-100/40' },
    needFocus: { bg: 'bg-brand-sage-50/60 dark:bg-brand-sage-950/10', border: 'border-brand-sage-200/60 dark:border-brand-sage-800/40', hoverBorder: 'hover:border-brand-sage-400', hoverBg: 'hover:bg-brand-sage-100/40' },
    needMotivation: { bg: 'bg-brand-sage-50/60 dark:bg-brand-sage-950/10', border: 'border-brand-sage-200/60 dark:border-brand-sage-800/40', hoverBorder: 'hover:border-brand-sage-400', hoverBg: 'hover:bg-brand-sage-100/40' },
    needPeace: { bg: 'bg-brand-sage-50/60 dark:bg-brand-sage-950/10', border: 'border-brand-sage-200/60 dark:border-brand-sage-800/40', hoverBorder: 'hover:border-brand-sage-400', hoverBg: 'hover:bg-brand-sage-100/40' },
    
    // Calm / Informational -> Sky Blue tones
    cantSleep: { bg: 'bg-brand-blue-100/25 dark:bg-brand-blue-950/10', border: 'border-brand-blue-500/20 dark:border-brand-blue-800/30', hoverBorder: 'hover:border-brand-blue-500', hoverBg: 'hover:bg-brand-blue-100/40' },
    anxious: { bg: 'bg-brand-blue-100/25 dark:bg-brand-blue-950/10', border: 'border-brand-blue-500/20 dark:border-brand-blue-800/30', hoverBorder: 'hover:border-brand-blue-500', hoverBg: 'hover:bg-brand-blue-100/40' },

    // Warm / Emotional / Sad -> Coral / Peach tones
    sad: { bg: 'bg-brand-coral-100/10 dark:bg-brand-coral-950/10', border: 'border-brand-coral-200/30 dark:border-brand-coral-800/30', hoverBorder: 'hover:border-brand-coral-500', hoverBg: 'hover:bg-brand-coral-100/40' },
    angry: { bg: 'bg-brand-coral-100/10 dark:bg-brand-coral-950/10', border: 'border-brand-coral-200/30 dark:border-brand-coral-800/30', hoverBorder: 'hover:border-brand-coral-500', hoverBg: 'hover:bg-brand-coral-100/40' },
    lonely: { bg: 'bg-brand-coral-100/10 dark:bg-brand-coral-950/10', border: 'border-brand-coral-200/30 dark:border-brand-coral-800/30', hoverBorder: 'hover:border-brand-coral-500', hoverBg: 'hover:bg-brand-coral-100/40' },
    stressed: { bg: 'bg-brand-coral-100/10 dark:bg-brand-coral-950/10', border: 'border-brand-coral-200/30 dark:border-brand-coral-800/30', hoverBorder: 'hover:border-brand-coral-500', hoverBg: 'hover:bg-brand-coral-100/40' }
  };

  // 1. RENDER HOME SCREEN QUICK ACCESS EMOTIONS
  if (view === 'home') {
    return (
      <div className="w-full max-w-5xl mx-auto my-6 px-4 animate-fade-in-up">
        <h2 className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-200 text-center mb-8 tracking-tight">
          {trans.selectHeading}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {quickEmotions.map((emotion) => {
            const labelText = emotion.label['en']; // ALWAYS IN ENGLISH FOR UI
            const colors = emotionColorMap[emotion.id] || { 
              bg: 'bg-white/70 dark:bg-slate-900/50', 
              border: 'border-brand-cream-200 dark:border-slate-800', 
              hoverBorder: 'hover:border-brand-sage-300 dark:hover:border-brand-sage-700/50', 
              hoverBg: 'hover:bg-brand-sage-50/20' 
            };

            return (
              <button
                key={emotion.id}
                onClick={() => onSelectQuickEmotion(emotion.id, emotion.targetSection)}
                className={`group flex flex-col items-center justify-center p-6 rounded-3xl border backdrop-blur-md hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all duration-300 ease-out cursor-pointer ${colors.bg} ${colors.border} ${colors.hoverBorder} ${colors.hoverBg}`}
                aria-label={`Feeling ${labelText}`}
              >
                <span className="text-4xl md:text-5xl mb-3 transform transition-transform duration-300 group-hover:scale-115">
                  {emotion.emoji}
                </span>
                <span className="text-base md:text-lg font-bold text-slate-700 dark:text-slate-200 text-center">
                  {labelText}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. RENDER DETAILED CATEGORY SELECTION
  const activeSectionData = sections.find(s => s.id === selectedSection);
  if (!activeSectionData) return null;

  return (
    <div className="w-full max-w-5xl mx-auto my-6 px-4 animate-fade-in-up">
      {/* Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-brand-cream-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {activeSectionData.title['en']} {/* ALWAYS IN ENGLISH FOR UI */}
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">
            {activeSectionData.description['en']} {/* ALWAYS IN ENGLISH FOR UI */}
          </p>
        </div>
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl bg-brand-sage-100 hover:bg-brand-sage-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-brand-sage-600 dark:text-brand-sage-350 transition-all active:scale-95 cursor-pointer border border-transparent shadow-sm"
        >
          <span>←</span> {trans.backToHome}
        </button>
      </div>

      {/* Grid of Categories */}
      <div className="flex flex-col gap-8">
        {activeSectionData.categories.map((category) => (
          <div 
            key={category.id} 
            className="p-5 md:p-6 rounded-3xl border border-brand-cream-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 backdrop-blur-sm shadow-sm"
          >
            <h3 className="text-lg md:text-xl font-extrabold text-brand-sage-500 dark:text-brand-sage-400 mb-4 tracking-tight border-l-4 border-brand-sage-400 pl-3">
              {category.title['en']} {/* ALWAYS IN ENGLISH FOR UI */}
            </h3>
            
            {/* Sub-states buttons */}
            <div className="flex flex-wrap gap-3">
              {category.states.map((state) => {
                const isActive = activeState === state.id;
                return (
                  <button
                    key={state.id}
                    onClick={() => onSelectSubState(state.id)}
                    className={`px-4 py-2.5 rounded-xl border text-sm md:text-base font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                      isActive
                        ? "bg-brand-sage-500 hover:bg-brand-sage-700 text-white border-transparent shadow-sm"
                        : "border-brand-cream-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:bg-brand-cream-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-250 hover:bg-brand-cream-50 focus:ring-2 focus:ring-brand-sage-400/25"
                    }`}
                  >
                    {state.label['en']} {/* ALWAYS IN ENGLISH FOR UI */}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
