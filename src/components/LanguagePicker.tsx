import { Language, LANGUAGE_BUTTON_LABEL, LANGUAGE_ORDER } from '../types/game';

interface LanguagePickerProps {
  language: Language;
  onSelect: (lang: Language) => void;
  compact?: boolean;
}

/**
 * All languages side by side, so one tap goes straight to the one you want
 * (a single cycling button needed two taps to reach Spanish and showed the
 * *next* language, which read as "it didn't change").
 */
export function LanguagePicker({ language, onSelect, compact = false }: LanguagePickerProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className={`flex shrink-0 items-center gap-0.5 rounded-lg ${
        compact ? 'p-0.5' : 'border border-white/15 bg-[#080d18]/80 p-1'
      }`}
    >
      {LANGUAGE_ORDER.map((lang) => {
        const on = lang === language;
        return (
          <button
            key={lang}
            type="button"
            role="radio"
            aria-checked={on}
            onPointerDown={(e) => {
              // Switch on finger-down instead of waiting for the click that follows
              // touch-end, so the text changes the moment it is touched.
              if (e.button === 0) onSelect(lang);
            }}
            onClick={() => onSelect(lang)}
            className={`rounded-md font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              compact ? 'px-1.5 py-1 text-[11px]' : 'px-2 py-1.5 text-xs'
            } ${on ? 'bg-amber-400 text-slate-950' : 'text-slate-200 hover:bg-white/10'}`}
          >
            {LANGUAGE_BUTTON_LABEL[lang]}
          </button>
        );
      })}
    </div>
  );
}
