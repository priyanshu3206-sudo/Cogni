import React from 'react';
import { uiTranslations } from '../data/stories';

export default function QuoteFooter({ quote, language = 'en' }) {
  const trans = uiTranslations[language];

  return (
    <footer className="w-full max-w-3xl mx-auto px-4 mt-8 pb-12 text-center">
      {/* Wellness Quote Card */}
      {quote && (
        <div className="mb-8 p-6 rounded-2xl bg-white/30 dark:bg-slate-900/20 border border-brand-cream-200/20 backdrop-blur-sm transition-all duration-300">
          <p className="text-lg md:text-xl italic font-serif text-slate-600 dark:text-slate-350 leading-relaxed">
            "{quote}"
          </p>
        </div>
      )}

      {/* Footer Text */}
      <div className="border-t border-brand-cream-200/50 dark:border-slate-800/50 pt-6">
        <p className="text-sm font-bold tracking-wide text-brand-sage-700 dark:text-brand-sage-400 uppercase">
          {trans.appTitle}
        </p>
        <p className="text-base text-slate-500 dark:text-slate-400 mt-1 font-medium">
          {trans.footerTagline}
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-600 mt-4">
          &copy; {new Date().getFullYear()} {trans.appTitle}. All rights reserved. {trans.footerDisclaimer}
        </p>
      </div>
    </footer>
  );
}
