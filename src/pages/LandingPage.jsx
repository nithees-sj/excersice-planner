import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  HeartPulse,
  Sparkles,
} from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useLanguage } from '../context/useLanguage';
import { getTodayDayId, WEEK_PLAN } from '../data/exercisePlan';
import { UI_TEXT } from '../data/translations';

const CATEGORY_CLASS = {
  strength: 'badge-strength',
  light: 'badge-light',
  recovery: 'badge-recovery',
  rest: 'badge-rest',
};

export default function LandingPage({ isCompleted }) {
  const { lang, pick } = useLanguage();
  const t = UI_TEXT[lang];
  const todayId = getTodayDayId();
  const todayDay = WEEK_PLAN.find((d) => d.id === todayId) || WEEK_PLAN[0];

  return (
    <div className="page-container">
      <header className="landing-header">
        <div className="top-utility-row">
          <div className="brand-pill">
            <HeartPulse size={16} />
            <span>{t.brandTitle}</span>
          </div>
          <LanguageSwitcher />
        </div>

        <h1 className="landing-title">{t.landingQuestion}</h1>
        <p className="landing-subtitle">{t.landingSubtitle}</p>
      </header>

      <Link to={`/day/${todayDay.id}`} className="today-spotlight">
        <div className="today-spotlight-left">
          <span className="today-spotlight-tag">
            <Sparkles size={14} />
            <span>{t.todaysPlan}</span>
          </span>
          <div className="today-spotlight-name">
            {pick(todayDay.name, todayDay.nameTa)}
          </div>
          <div className="today-spotlight-desc">
            {pick(todayDay.title, todayDay.titleTa)} ·{' '}
            {pick(todayDay.badge, todayDay.badgeTa)}
          </div>
        </div>
        <div className="today-spotlight-cta">
          <span>{t.open}</span>
          <ArrowRight size={18} />
        </div>
      </Link>

      <section aria-label="Days of the week" className="day-list">
        {WEEK_PLAN.map((day) => {
          const isToday = day.id === todayId;
          const total = day.exercises.length;
          const doneCount = day.exercises.filter((ex) =>
            isCompleted(ex.id)
          ).length;
          const allDone = total > 0 && doneCount === total;

          return (
            <Link
              key={day.id}
              to={`/day/${day.id}`}
              className={`day-card ${isToday ? 'is-today' : ''}`}
            >
              <div className="day-card-main">
                <div className="day-card-top">
                  <span className="day-name">
                    {pick(day.name, day.nameTa)}
                  </span>
                  {isToday && <span className="today-chip">{t.today}</span>}
                  <span
                    className={`category-badge ${
                      CATEGORY_CLASS[day.category] || ''
                    }`}
                  >
                    {pick(day.badge, day.badgeTa)}
                  </span>
                </div>

                <div className="day-title">
                  {pick(day.title, day.titleTa)}
                </div>

                <div className="day-card-meta">
                  <span>{pick(day.summary, day.summaryTa)}</span>
                  {total > 0 && doneCount > 0 && (
                    <span
                      className={`day-progress-pill ${
                        allDone ? 'complete' : ''
                      }`}
                    >
                      {allDone ? (
                        <>
                          <CheckCircle2 size={13} />
                          <span>{t.completed}</span>
                        </>
                      ) : (
                        <span>
                          {doneCount}/{total} {t.doneShort}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>

              <div className="day-chevron" aria-hidden="true">
                <ChevronRight size={22} />
              </div>
            </Link>
          );
        })}
      </section>

      <Link to="/safety" className="precaution-banner">
        <div className="precaution-icon">
          <AlertTriangle size={20} />
        </div>
        <div className="precaution-content">
          <div className="precaution-title">{t.precautionBannerTitle}</div>
          <div className="precaution-desc">{t.precautionBannerDesc}</div>
        </div>
        <ChevronRight size={20} className="precaution-arrow" />
      </Link>
    </div>
  );
}
