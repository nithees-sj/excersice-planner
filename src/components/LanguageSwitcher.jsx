import { useLanguage } from '../context/useLanguage';

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`lang-switcher ${compact ? 'compact' : ''}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        {compact ? 'EN' : 'English'}
      </button>
      <button
        type="button"
        className={`lang-btn ${lang === 'ta' ? 'active' : ''}`}
        onClick={() => setLang('ta')}
        aria-pressed={lang === 'ta'}
      >
        தமிழ்
      </button>
    </div>
  );
}
