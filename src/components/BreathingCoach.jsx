import React, { useState, useEffect } from 'react';
import { uiTranslations } from '../data/stories';

const STEPS = {
  0: { key: 'inhale', scale: 'scale-130 bg-brand-sage-300/30 dark:bg-brand-sage-500/20 border-brand-sage-400' },
  1: { key: 'hold', scale: 'scale-130 bg-brand-sage-400/30 dark:bg-brand-sage-600/20 border-brand-sage-500' },
  2: { key: 'exhale', scale: 'scale-100 bg-brand-sage-200/30 dark:bg-brand-sage-400/10 border-brand-sage-300' },
  3: { key: 'rest', scale: 'scale-100 bg-brand-cream-200/30 dark:bg-brand-sage-800/10 border-brand-cream-300' }
};

export default function BreathingCoach({ language = 'en' }) {
  const [step, setStep] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const trans = uiTranslations[language];

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Advance the step
          setStep((currentStep) => (currentStep + 1) % 4);
          return 4; // Reset to 4s
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const activeStep = STEPS[step];
  const stepText = trans.breathingGuide[activeStep.key];

  return (
    <div className="w-full max-w-sm mx-auto my-6 p-6 rounded-3xl border border-brand-cream-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 backdrop-blur-md flex flex-col items-center justify-center shadow-sm animate-fade-in-up">
      <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">
        {trans.breathingTimer}
      </h4>

      {/* Pulsing Breathing Ring */}
      <div className="relative w-44 h-44 flex items-center justify-center my-4">
        {/* Animated breathing background bubble */}
        <div 
          className={`absolute w-36 h-36 rounded-full border-2 transition-all duration-4000 ease-in-out ${activeStep.scale}`}
        ></div>

        {/* Static center core */}
        <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-800 border border-brand-cream-200 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center z-10 transition-colors duration-500">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
            {secondsLeft}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
            Secs
          </span>
        </div>
      </div>

      <p className="text-lg md:text-xl font-bold text-slate-700 dark:text-slate-200 mt-4 h-8 text-center transition-all duration-300">
        {stepText}
      </p>
    </div>
  );
}
