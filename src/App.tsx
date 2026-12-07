import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { InactivityGuard } from './components/layout/InactivityGuard';
import { useSettings } from './context/SettingsContext';
import AcademyPage from './pages/AcademyPage';
import AnalyzerPage from './pages/AnalyzerPage';
import AttackSimulationPage from './pages/AttackSimulationPage';
import ChallengePage from './pages/ChallengePage';
import DashboardPage from './pages/DashboardPage';
import LeaderboardPage from './pages/LeaderboardPage';
import NotFoundPage from './pages/NotFoundPage';
import PresenterPage from './pages/PresenterPage';
import SettingsPage from './pages/SettingsPage';
import StatisticsPage from './pages/StatisticsPage';
import WelcomePage from './pages/WelcomePage';

export default function App() {
  const { settings, updateSettings } = useSettings();

  // Staff shortcut: Ctrl + Shift + E toggles Exhibition Mode.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        updateSettings({ exhibitionMode: !settings.exhibitionMode });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settings.exhibitionMode, updateSettings]);

  return (
    <>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/challenge" element={<ChallengePage />} />
          <Route path="/attack-demo" element={<AttackSimulationPage />} />
          <Route path="/analyzer" element={<AnalyzerPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/academy/:topicId" element={<AcademyPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/presenter" element={<PresenterPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <InactivityGuard />
    </>
  );
}
