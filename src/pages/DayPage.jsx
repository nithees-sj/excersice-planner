import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Armchair,
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  Circle,
  Coffee,
  Info,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import BreathingTimer from '../components/BreathingTimer';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useLanguage } from '../context/useLanguage';
import {
  DAILY_RULES,
  getDayById,
  getTodayDayId,
  WEEK_PLAN,
} from '../data/exercisePlan';
import { UI_TEXT } from '../data/translations';

export default function DayPage({
  isCompleted,
  toggleExercise,
  markCompleted,
  resetDay,
  onOpenVideo,
}) {
  const { dayId } = useParams();
  const day = getDayById(dayId);
  const todayId = getTodayDayId();
  const { lang, pick } = useLanguage();
  const t = UI_TEXT[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [dayId]);

  if (!day) {
    return (
      <div className="page-container">
        <div className="empty-state-card">
          <h1>{t.dayNotFoundTitle}</h1>
          <p>{t.dayNotFoundDesc}</p>
          <Link to="/" className="btn-primary-full">
            {t.goToDaySelector}
          </Link>
        </div>
      </div>
    );
  }

  const total = day.exercises.length;
  const completedCount = day.exercises.filter((ex) =>
    isCompleted(ex.id)
  ).length;
  const progressPercent =
    total > 0 ? Math.round((completedCount / total) * 100) : 0;
  const isRestDay = total === 0;
  const afterRules = lang === 'ta' ? DAILY_RULES.afterTa : DAILY_RULES.after;

  return (
    <div className="day-page">
      <header className="sticky-day-header">
        <div className="sticky-header-top">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            <span>{t.allDays}</span>
          </Link>
          <div className="sticky-day-title-group">
            <span className="sticky-day-name">
              {pick(day.name, day.nameTa)}
              {day.id === todayId && (
                <span className="today-dot-label">{t.today}</span>
              )}
            </span>
          </div>
          <div className="header-right-actions">
            <LanguageSwitcher compact />
            <Link
              to="/safety"
              className="header-safety-link"
              aria-label={t.navSafety}
            >
              <ShieldAlert size={18} />
            </Link>
          </div>
        </div>

        <div className="day-switcher-strip" role="tablist" aria-label="Switch day">
          {WEEK_PLAN.map((item) => (
            <Link
              key={item.id}
              to={`/day/${item.id}`}
              className={`day-pill ${item.id === day.id ? 'active' : ''} ${
                item.id === todayId ? 'is-today' : ''
              }`}
            >
              {pick(item.shortLabel, item.shortLabelTa)}
            </Link>
          ))}
        </div>
      </header>

      <div className="page-container day-content">
        <section className="day-hero-card">
          <div className="day-hero-top">
            <span className="day-hero-badge">
              {pick(day.badge, day.badgeTa)}
            </span>
            {!isRestDay && (
              <span className="day-hero-count">
                {completedCount} {t.of} {total} {t.doneShort}
              </span>
            )}
          </div>
          <h1 className="day-hero-title">{pick(day.title, day.titleTa)}</h1>

          {!isRestDay && (
            <div className="progress-row">
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  className="reset-progress-btn"
                  onClick={() => resetDay(day.exercises.map((e) => e.id))}
                >
                  <RotateCcw size={14} />
                  <span>{t.reset}</span>
                </button>
              )}
            </div>
          )}
        </section>

        <section className="posture-card" aria-label={t.postureHeader}>
          <div className="posture-header">
            <Info size={18} />
            <span>{t.postureHeader}</span>
          </div>
          <p className="posture-text">
            {pick(day.postureReminder, day.postureReminderTa)}
          </p>
        </section>

        {isRestDay ? (
          <section className="rest-day-card">
            <div className="rest-icon-circle">
              <Coffee size={32} />
            </div>
            <h2>{t.restTitle}</h2>
            <p>{t.restDesc}</p>
            <div className="rest-checklist">
              <div className="rest-check-item">
                <CheckCircle2 size={18} />
                <span>{t.restCheck1}</span>
              </div>
              <div className="rest-check-item">
                <CheckCircle2 size={18} />
                <span>{t.restCheck2}</span>
              </div>
              <div className="rest-check-item">
                <CheckCircle2 size={18} />
                <span>{t.restCheck3}</span>
              </div>
            </div>
            <div className="rest-links">
              <Link to="/videos" className="btn-secondary">
                {t.browseVideoLibrary}
              </Link>
              <Link to="/safety" className="btn-secondary">
                {t.viewSafetyRules}
              </Link>
            </div>
          </section>
        ) : (
          <>
            <div className="quick-before-strip">
              <strong>{t.beforeStartingLabel}</strong> {t.beforeStartingQuick}
            </div>

            <section className="exercise-list" aria-label="Exercises">
              {day.exercises.map((exercise, index) => {
                const done = isCompleted(exercise.id);
                const isBed =
                  exercise.surface &&
                  exercise.surface.toLowerCase().includes('bed');
                const exerciseName = pick(exercise.name, exercise.nameTa);

                return (
                  <article
                    key={exercise.id}
                    className={`exercise-card ${done ? 'is-completed' : ''}`}
                  >
                    <div className="exercise-card-header">
                      <div className="exercise-index-title">
                        <span className="exercise-number">{index + 1}</span>
                        <div>
                          <h2 className="exercise-name">{exerciseName}</h2>
                          {exercise.surface && (
                            <span className="surface-tag">
                              {isBed ? (
                                <BedDouble size={13} />
                              ) : (
                                <Armchair size={13} />
                              )}
                              <span>
                                {pick(exercise.surface, exercise.surfaceTa)}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`status-check-btn ${done ? 'done' : ''}`}
                        onClick={() => toggleExercise(exercise.id)}
                        aria-label={exerciseName}
                      >
                        {done ? (
                          <CheckCircle2 size={26} />
                        ) : (
                          <Circle size={26} />
                        )}
                      </button>
                    </div>

                    <div
                      className={`metrics-grid ${
                        exercise.hold ? 'cols-3' : 'cols-2'
                      }`}
                    >
                      <div className="metric-cell">
                        <span className="metric-cell-label">{t.setsLabel}</span>
                        <span className="metric-cell-value">
                          {pick(exercise.sets, exercise.setsTa)}
                        </span>
                      </div>
                      <div className="metric-cell">
                        <span className="metric-cell-label">
                          {t.repsTimeLabel}
                        </span>
                        <span className="metric-cell-value">
                          {pick(exercise.reps, exercise.repsTa)}
                        </span>
                      </div>
                      {exercise.hold && (
                        <div className="metric-cell">
                          <span className="metric-cell-label">
                            {t.holdLabel}
                          </span>
                          <span className="metric-cell-value">
                            {pick(exercise.hold, exercise.holdTa)}
                          </span>
                        </div>
                      )}
                    </div>

                    {exercise.note && (
                      <p className="exercise-note">
                        {pick(exercise.note, exercise.noteTa)}
                      </p>
                    )}

                    {exercise.isBreathingTimer ? (
                      <BreathingTimer
                        onFinish={() => markCompleted(exercise.id)}
                      />
                    ) : (
                      <div className="exercise-actions">
                        {exercise.video && (
                          <button
                            type="button"
                            className="btn-watch"
                            onClick={() => onOpenVideo({ exercise })}
                          >
                            <Play size={17} fill="currentColor" />
                            <span>
                              {t.watchDemo} ({exercise.video.timestamp})
                            </span>
                          </button>
                        )}

                        <button
                          type="button"
                          className={`btn-done-toggle ${done ? 'done' : ''}`}
                          onClick={() => toggleExercise(exercise.id)}
                        >
                          {done ? (
                            <>
                              <CheckCircle2 size={18} />
                              <span>{t.done}</span>
                            </>
                          ) : (
                            <span>{t.markDone}</span>
                          )}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>

            {completedCount === total && total > 0 && (
              <div className="day-complete-banner">
                <CheckCircle2 size={24} />
                <div>
                  <strong>{t.wellDoneAmma}</strong>
                  <p>
                    {t.dayCompleteMsg(total, pick(day.name, day.nameTa))}
                  </p>
                </div>
              </div>
            )}

            <section className="after-rules-card">
              <h3>{t.afterExercising}</h3>
              <ul>
                {afterRules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
