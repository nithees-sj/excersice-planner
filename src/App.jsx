import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import YouTubePlayerModal from './components/YouTubePlayerModal';
import { LanguageProvider } from './context/LanguageContext';
import { useExerciseProgress } from './hooks/useExerciseProgress';
import DayPage from './pages/DayPage';
import LandingPage from './pages/LandingPage';
import SafetyPage from './pages/SafetyPage';
import VideosPage from './pages/VideosPage';

export default function App() {
  const { isCompleted, toggleExercise, markCompleted, resetDay } =
    useExerciseProgress();
  const [activeVideoItem, setActiveVideoItem] = useState(null);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="app-shell">
          <main className="app-main">
            <Routes>
              <Route
                path="/"
                element={<LandingPage isCompleted={isCompleted} />}
              />
              <Route
                path="/day/:dayId"
                element={
                  <DayPage
                    isCompleted={isCompleted}
                    toggleExercise={toggleExercise}
                    markCompleted={markCompleted}
                    resetDay={resetDay}
                    onOpenVideo={setActiveVideoItem}
                  />
                }
              />
              <Route
                path="/videos"
                element={<VideosPage onOpenVideo={setActiveVideoItem} />}
              />
              <Route path="/safety" element={<SafetyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <BottomNav />

          <YouTubePlayerModal
            activeItem={activeVideoItem}
            onClose={() => setActiveVideoItem(null)}
            isCompleted={isCompleted}
            onToggleComplete={toggleExercise}
          />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
