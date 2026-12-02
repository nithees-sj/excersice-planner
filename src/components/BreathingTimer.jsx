import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { UI_TEXT } from '../data/translations';

const TOTAL_SECONDS = 120;

export default function BreathingTimer({ onFinish }) {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (onFinish) onFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, onFinish]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formatted = `${minutes}:${String(seconds).padStart(2, '0')}`;
  const elapsed = TOTAL_SECONDS - secondsLeft;
  const phase = !running
    ? secondsLeft === 0
      ? t.breathingFinished
      : t.breathingIdle
    : elapsed % 8 < 4
      ? t.breathingIn
      : t.breathingOut;

  return (
    <div className="breathing-box">
      <div className="breathing-top">
        <div className="breathing-icon-wrap">
          <Wind size={20} />
        </div>
        <div className="breathing-text">
          <div className="breathing-time">{formatted}</div>
          <div className="breathing-phase">{phase}</div>
        </div>
      </div>

      <div className="breathing-controls">
        <button
          type="button"
          className="btn-watch"
          onClick={() => {
            if (secondsLeft === 0) setSecondsLeft(TOTAL_SECONDS);
            setRunning((r) => !r);
          }}
        >
          {running ? <Pause size={18} /> : <Play size={18} />}
          <span>
            {running
              ? t.pauseTimer
              : secondsLeft === 0
                ? t.restartTimer
                : t.startTimer}
          </span>
        </button>

        {secondsLeft < TOTAL_SECONDS && (
          <button
            type="button"
            className="btn-secondary-compact"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(TOTAL_SECONDS);
            }}
            aria-label="Reset breathing timer"
          >
            <RotateCcw size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
