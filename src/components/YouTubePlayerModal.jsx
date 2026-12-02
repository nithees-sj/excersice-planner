import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { getSegmentEnd } from '../data/exercisePlan';
import { UI_TEXT } from '../data/translations';

let ytApiPromise = null;

function loadYouTubeApi() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        resolve(window.YT);
      };
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    });
  }
  return ytApiPromise;
}

function PlayerSheet({
  activeItem,
  onClose,
  isCompleted,
  onToggleComplete,
}) {
  const [useAlt, setUseAlt] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [segmentPaused, setSegmentPaused] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const containerRef = useRef(null);
  const playerRef = useRef(null);

  const { lang, pick } = useLanguage();
  const t = UI_TEXT[lang];

  const { exercise, video: directVideo, title: fallbackTitle } = activeItem;
  const primaryVideo = exercise ? exercise.video : directVideo;
  const altVideo = exercise?.altVideo || null;
  const currentVideo = useAlt && altVideo ? altVideo : primaryVideo;

  const youtubeId = currentVideo?.youtubeId;
  const start = currentVideo?.startSeconds || 0;
  const segmentEnd = youtubeId ? getSegmentEnd(youtubeId, start) : null;

  useEffect(() => {
    if (!youtubeId || !containerRef.current) return undefined;
    let cancelled = false;
    let pollTimer = null;

    setPlayerReady(false);
    setSegmentPaused(false);
    setIsPlaying(true);

    loadYouTubeApi().then((YT) => {
      if (cancelled || !containerRef.current) return;

      // Clear previous mount node cleanly
      containerRef.current.innerHTML = '';
      const mountEl = document.createElement('div');
      containerRef.current.appendChild(mountEl);

      playerRef.current = new YT.Player(mountEl, {
        width: '100%',
        height: '100%',
        videoId: youtubeId,
        playerVars: {
          start,
          autoplay: 1,
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
          fs: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            setPlayerReady(true);
            event.target.playVideo();
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const state = event.data;
            if (state === YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setSegmentPaused(false);
            } else if (state === YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (state === YT.PlayerState.ENDED) {
              setIsPlaying(false);
              setSegmentPaused(true);
            }
          },
        },
      });

      if (segmentEnd?.endSeconds) {
        pollTimer = window.setInterval(() => {
          const player = playerRef.current;
          if (!player || typeof player.getCurrentTime !== 'function') return;
          if (typeof player.getPlayerState === 'function') {
            if (player.getPlayerState() !== YT.PlayerState.PLAYING) return;
          }
          const now = player.getCurrentTime();
          if (now >= segmentEnd.endSeconds) {
            player.pauseVideo();
            setIsPlaying(false);
            setSegmentPaused(true);
          }
        }, 400);
      }
    });

    return () => {
      cancelled = true;
      if (pollTimer) window.clearInterval(pollTimer);
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
        playerRef.current = null;
      }
    };
  }, [youtubeId, start, segmentEnd?.endSeconds]);

  if (!currentVideo) return null;

  const externalUrl = `https://www.youtube.com/watch?v=${youtubeId}${
    start > 0 ? `&t=${start}s` : ''
  }`;
  const done = exercise && isCompleted ? isCompleted(exercise.id) : false;
  const modalTitle = exercise
    ? pick(exercise.name, exercise.nameTa)
    : fallbackTitle;
  const videoTitle = pick(currentVideo.title, currentVideo.titleTa);

  const handleTogglePlayPause = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      if (segmentPaused && segmentEnd?.endSeconds) {
        player.seekTo(start, true);
      }
      setSegmentPaused(false);
      player.playVideo();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    setSegmentPaused(false);
    player.seekTo(start, true);
    player.playVideo();
    setIsPlaying(true);
  };

  return (
    <div
      className="video-fullscreen-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
    >
      <header className="video-fullscreen-topbar">
        <button
          type="button"
          className="video-back-btn"
          onClick={onClose}
        >
          <ArrowLeft size={22} />
          <span>{t.backBtn}</span>
        </button>

        <div className="video-topbar-title-wrap">
          <span className="video-modal-eyebrow">{t.modalEyebrow}</span>
          <h2 className="video-fullscreen-title">{modalTitle}</h2>
        </div>
      </header>

      <div className="video-fullscreen-scroll">
        <div className="video-embed-frame-full">
          <div ref={containerRef} className="yt-player-mount" />
        </div>

        <div className="video-fullscreen-body">
          {segmentPaused && (
            <div className="segment-paused-banner" role="status">
              <CheckCircle2 size={20} />
              <span>{t.segmentFinishedPaused}</span>
            </div>
          )}

          <div className="video-meta-row">
            <span className="video-source-label">{videoTitle}</span>
            <div className="video-time-badges">
              <span className="timestamp-pill">
                {t.startsAt} {currentVideo.timestamp || '0:00'}
              </span>
              {segmentEnd && (
                <span className="timestamp-pill subtle">
                  {t.autoPausesAt} {segmentEnd.endTimestamp}
                </span>
              )}
            </div>
          </div>

          {exercise && (
            <div className="video-metrics-strip large">
              <div className="metric-box">
                <span className="metric-label">{t.setsLabel}</span>
                <span className="metric-value">
                  {pick(exercise.sets, exercise.setsTa)}
                </span>
              </div>
              <div className="metric-box">
                <span className="metric-label">{t.repsTimeLabel}</span>
                <span className="metric-value">
                  {pick(exercise.reps, exercise.repsTa)}
                </span>
              </div>
              {exercise.hold && (
                <div className="metric-box">
                  <span className="metric-label">{t.holdLabel}</span>
                  <span className="metric-value">
                    {pick(exercise.hold, exercise.holdTa)}
                  </span>
                </div>
              )}
            </div>
          )}

          {exercise?.note && (
            <p className="video-exercise-note large">
              {pick(exercise.note, exercise.noteTa)}
            </p>
          )}

          {altVideo && (
            <div className="alt-video-toggle">
              <button
                type="button"
                className={`alt-pill ${!useAlt ? 'active' : ''}`}
                onClick={() => setUseAlt(false)}
              >
                {t.mainDemo}
              </button>
              <button
                type="button"
                className={`alt-pill ${useAlt ? 'active' : ''}`}
                onClick={() => setUseAlt(true)}
              >
                {t.altAngle}
              </button>
            </div>
          )}

          <div className="video-actions-grid">
            <button
              type="button"
              className="btn-watch-large"
              onClick={handleTogglePlayPause}
              disabled={!playerReady}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
              <span>{isPlaying ? t.pauseVideo : t.playVideo}</span>
            </button>

            <button
              type="button"
              className="btn-secondary large"
              onClick={handleReplay}
              disabled={!playerReady}
            >
              <RotateCcw size={18} />
              <span>
                {t.replay} {currentVideo.timestamp || '0:00'}
              </span>
            </button>
          </div>

          {exercise && onToggleComplete && (
            <button
              type="button"
              className={`btn-done-large ${done ? 'is-done' : ''}`}
              onClick={() => onToggleComplete(exercise.id)}
            >
              {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              <span>{done ? t.completedTapUndo : t.markExerciseDone}</span>
            </button>
          )}

          <div className="video-external-row">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary full-width"
            >
              <ExternalLink size={18} />
              <span>{t.openYouTube}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function YouTubePlayerModal({
  activeItem,
  onClose,
  isCompleted,
  onToggleComplete,
}) {
  useEffect(() => {
    if (!activeItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeItem, onClose]);

  if (!activeItem) return null;

  const modalKey =
    activeItem.exercise?.id ||
    `${activeItem.video?.youtubeId}-${activeItem.video?.startSeconds || 0}`;

  return (
    <PlayerSheet
      key={modalKey}
      activeItem={activeItem}
      onClose={onClose}
      isCompleted={isCompleted}
      onToggleComplete={onToggleComplete}
    />
  );
}
