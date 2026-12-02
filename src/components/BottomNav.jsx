import { NavLink } from 'react-router-dom';
import { CalendarDays, PlaySquare, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { UI_TEXT } from '../data/translations';

export default function BottomNav() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `bottom-nav-link ${isActive ? 'active' : ''}`
        }
      >
        <CalendarDays size={22} />
        <span>{t.navDays}</span>
      </NavLink>

      <NavLink
        to="/videos"
        className={({ isActive }) =>
          `bottom-nav-link ${isActive ? 'active' : ''}`
        }
      >
        <PlaySquare size={22} />
        <span>{t.navVideos}</span>
      </NavLink>

      <NavLink
        to="/safety"
        className={({ isActive }) =>
          `bottom-nav-link ${isActive ? 'active' : ''}`
        }
      >
        <ShieldCheck size={22} />
        <span>{t.navSafety}</span>
      </NavLink>
    </nav>
  );
}
