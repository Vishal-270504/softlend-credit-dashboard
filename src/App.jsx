import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import OffersPage from './pages/OffersPage/OffersPage';
import { api } from './services/api';
import { calculatePotentialScore } from './utils/calculatePotentialScore';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // API Data States
  const [userData, setUserData] = useState(null);
  const [factors, setFactors] = useState([]);
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulator State
  const [checkedImprovements, setCheckedImprovements] = useState(new Set());

  // Apply theme to document documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Load Initial Bureau Data
  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.fetchCreditData();
      setUserData(data.user);
      setFactors(data.factors);
      setOffers(data.offers);
    } catch (err) {
      setError(err.message || 'Failed to sync with credit bureau.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Toggle factor selection in the simulator
  const handleToggleImprovement = useCallback((factorId) => {
    setCheckedImprovements((prev) => {
      const next = new Set(prev);
      if (next.has(factorId)) {
        next.delete(factorId);
      } else {
        next.add(factorId);
      }
      return next;
    });
  }, []);

  // Compute live simulated score
  const currentScore = userData?.currentScore || 620;
  const simulatedScore = useMemo(() => {
    return calculatePotentialScore(currentScore, factors, checkedImprovements);
  }, [currentScore, factors, checkedImprovements]);

  // Helper callbacks to jump between dashboard/offers
  const handleViewOffers = useCallback(() => {
    setActivePage('offers');
  }, []);

  const handleViewImprovementPlan = useCallback(() => {
    setActivePage('dashboard');
    // Simple smooth scroll to simulator section on mobile/desktop
    setTimeout(() => {
      const element = document.getElementById('improvement-plan-title');
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  // Sync mobile sidebar closing with route changes
  useEffect(() => {
    handleCloseSidebar();
  }, [activePage, handleCloseSidebar]);

  return (
    <div className={`appLayout ${sidebarOpen ? 'sidebarOpen' : ''}`}>
      {/* Mobile Drawer Overlay */}
      <div 
        className="sidebarOverlay" 
        onClick={handleCloseSidebar} 
        aria-hidden="true" 
      />

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        userScore={simulatedScore}
        userName={userData?.name}
      />

      <div className="contentWrapper">
        <Navbar
          userName={userData?.name}
          lastUpdated={userData?.lastUpdated}
          userScore={simulatedScore}
          onToggleSidebar={handleToggleSidebar}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="mainContent">
          {activePage === 'dashboard' ? (
            userData && (
              <DashboardPage
                userData={userData}
                factors={factors}
                checkedImprovements={checkedImprovements}
                onToggleImprovement={handleToggleImprovement}
                onViewOffers={handleViewOffers}
              />
            )
          ) : (
            <OffersPage
              offers={offers}
              currentScore={simulatedScore}
              isLoading={isLoading}
              error={error}
              onRetry={loadData}
              onViewImprovementPlan={handleViewImprovementPlan}
            />
          )}
        </main>
      </div>
    </div>
  );
}
