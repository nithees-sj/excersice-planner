import { AlertCircle, ExternalLink, Play, Video } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useLanguage } from '../context/useLanguage';
import {
  AVOID_NOTE,
  AVOID_NOTE_TA,
  PHYSIO_ONLY_EXERCISES,
  VIDEO_LIBRARY,
} from '../data/exercisePlan';
import { UI_TEXT } from '../data/translations';

export default function VideosPage({ onOpenVideo }) {
  const { lang, pick } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <div className="page-container">
      <header className="section-page-header">
        <div className="top-utility-row">
          <div className="brand-pill">
            <Video size={16} />
            <span>{t.videosPill}</span>
          </div>
          <LanguageSwitcher />
        </div>
        <h1>{t.videosTitle}</h1>
        <p>{t.videosSubtitle}</p>
      </header>

      <section className="video-library-list" aria-label="Main videos">
        {VIDEO_LIBRARY.map((vid, index) => {
          const vidTitle = pick(vid.title, vid.titleTa);
          const vidChannel = pick(vid.channel, vid.channelTa);
          const vidDuration = pick(vid.duration, vid.durationTa);

          return (
            <article key={vid.id} className="library-card">
              <div className="library-card-top">
                <span className="library-num">{index + 1}</span>
                <div className="library-head-text">
                  <h2>{vidTitle}</h2>
                  <div className="library-channel">
                    {vidChannel} · {vidDuration}
                  </div>
                </div>
              </div>

              <p className="library-desc">
                {pick(vid.description, vid.descriptionTa)}
              </p>

              <div className="chapter-list">
                {vid.chapters.map((chapter) => {
                  const chapterLabel = pick(chapter.label, chapter.labelTa);
                  return (
                    <button
                      key={`${vid.id}-${chapter.startSeconds}`}
                      type="button"
                      className="chapter-btn"
                      onClick={() =>
                        onOpenVideo({
                          title: `${vidTitle} — ${chapterLabel}`,
                          video: {
                            youtubeId: vid.youtubeId,
                            startSeconds: chapter.startSeconds,
                            timestamp: chapter.timestamp,
                            title: `${vidChannel} – ${chapterLabel}`,
                          },
                        })
                      }
                    >
                      <span className="chapter-play-wrap">
                        <Play size={15} fill="currentColor" />
                        <span>{chapterLabel}</span>
                      </span>
                      <span className="chapter-time">{chapter.timestamp}</span>
                    </button>
                  );
                })}
              </div>

              <div className="library-footer-actions">
                <button
                  type="button"
                  className="btn-watch-outline"
                  onClick={() =>
                    onOpenVideo({
                      title: vidTitle,
                      video: {
                        youtubeId: vid.youtubeId,
                        startSeconds: 0,
                        timestamp: '0:00',
                        title: `${vidChannel} – ${vidTitle}`,
                      },
                    })
                  }
                >
                  <Play size={16} />
                  <span>{t.playCompleteVideo}</span>
                </button>

                <a
                  href={vid.fullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-external-icon"
                  aria-label={`Open ${vidTitle} on YouTube`}
                >
                  <ExternalLink size={17} />
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="physio-only-card">
        <div className="physio-only-header">
          <AlertCircle size={20} />
          <h2>{t.physioOnlyTitle}</h2>
        </div>
        <p className="physio-only-note">{t.physioOnlyNote}</p>

        <div className="chapter-list">
          {PHYSIO_ONLY_EXERCISES.map((item) => {
            const itemName = pick(item.name, item.nameTa);
            return (
              <button
                key={item.id}
                type="button"
                className="chapter-btn"
                onClick={() =>
                  onOpenVideo({
                    title: itemName,
                    video: {
                      youtubeId: item.youtubeId,
                      startSeconds: item.startSeconds,
                      timestamp: item.timestamp,
                      title: pick(item.videoTitle, item.videoTitleTa),
                    },
                  })
                }
              >
                <span className="chapter-play-wrap">
                  <Play size={15} fill="currentColor" />
                  <span>{itemName}</span>
                </span>
                <span className="chapter-time">
                  {item.startSeconds > 0 ? item.timestamp : t.watch}
                </span>
              </button>
            );
          })}
        </div>

        <div className="avoid-box">
          <strong>{t.movementsToAvoidLabel}</strong>{' '}
          {pick(AVOID_NOTE, AVOID_NOTE_TA)}
        </div>
      </section>
    </div>
  );
}
