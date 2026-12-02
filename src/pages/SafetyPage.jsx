import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useLanguage } from '../context/useLanguage';
import {
  AVOID_NOTE,
  AVOID_NOTE_TA,
  DAILY_RULES,
  LONG_TERM_OBJECTIVE,
  LONG_TERM_OBJECTIVE_TA,
  MEDICAL_PRECAUTION,
} from '../data/exercisePlan';
import { UI_TEXT } from '../data/translations';

export default function SafetyPage() {
  const { lang, pick } = useLanguage();
  const t = UI_TEXT[lang];

  const beforeList = lang === 'ta' ? DAILY_RULES.beforeTa : DAILY_RULES.before;
  const duringList = lang === 'ta' ? DAILY_RULES.duringTa : DAILY_RULES.during;
  const afterList = lang === 'ta' ? DAILY_RULES.afterTa : DAILY_RULES.after;

  return (
    <div className="page-container">
      <header className="section-page-header">
        <div className="top-utility-row">
          <div className="brand-pill">
            <ShieldCheck size={16} />
            <span>{t.safetyPill}</span>
          </div>
          <LanguageSwitcher />
        </div>
        <h1>{t.safetyTitle}</h1>
        <p>{t.safetySubtitle}</p>
      </header>

      <section className="urgent-precaution-card" aria-label="Medical precaution">
        <div className="urgent-head">
          <AlertTriangle size={22} />
          <h2>{pick(MEDICAL_PRECAUTION.title, MEDICAL_PRECAUTION.titleTa)}</h2>
        </div>
        <p>{pick(MEDICAL_PRECAUTION.body, MEDICAL_PRECAUTION.bodyTa)}</p>
        <div className="urgent-warning-strip">
          <strong>{t.urgentCareLabel}</strong>{' '}
          {pick(MEDICAL_PRECAUTION.urgent, MEDICAL_PRECAUTION.urgentTa)}
        </div>
      </section>

      <section className="rules-stack">
        <article className="rule-card">
          <div className="rule-card-head before">
            <ClipboardCheck size={20} />
            <h2>{t.beforeExercising}</h2>
          </div>
          <ul className="rule-list">
            {beforeList.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rule-card">
          <div className="rule-card-head during">
            <ShieldAlert size={20} />
            <h2>{t.duringExercising}</h2>
          </div>
          <ul className="rule-list">
            {duringList.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rule-card">
          <div className="rule-card-head after">
            <ShieldCheck size={20} />
            <h2>{t.afterExercisingTitle}</h2>
          </div>
          <ul className="rule-list">
            {afterList.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="avoid-card">
        <h3>{t.movementsToAvoidTitle}</h3>
        <p>{pick(AVOID_NOTE, AVOID_NOTE_TA)}</p>
      </section>

      <section className="objective-card">
        <div className="objective-head">
          <HeartHandshake size={20} />
          <h3>{t.longTermObjectiveTitle}</h3>
        </div>
        <p>{pick(LONG_TERM_OBJECTIVE, LONG_TERM_OBJECTIVE_TA)}</p>
      </section>
    </div>
  );
}
