import { Activity, BarChart3, BookOpen, Crosshair, Home, LayoutDashboard, MonitorPlay, Presentation, ScanSearch, Settings, Trophy } from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  /** Shown to visitors in Exhibition Mode. */
  visitor: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: Home, visitor: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, visitor: false },
  { to: '/challenge', label: 'Cyber Challenge', icon: Crosshair, visitor: true },
  { to: '/attack-demo', label: 'Attack Simulation', icon: MonitorPlay, visitor: true },
  { to: '/analyzer', label: 'Threat Analyzer', icon: ScanSearch, visitor: true },
  { to: '/academy', label: 'Cyber Safety Academy', icon: BookOpen, visitor: true },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy, visitor: true },
  { to: '/statistics', label: 'Statistics', icon: BarChart3, visitor: false },
  { to: '/presenter', label: 'Presenter Mode', icon: Presentation, visitor: false },
  { to: '/settings', label: 'Settings', icon: Settings, visitor: false },
];

export const ActivityIcon = Activity;
