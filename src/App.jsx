import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/layout/AppShell.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { DegreeView } from './components/DegreeView.jsx';
import { CvSkillsView } from './components/CvSkillsView.jsx';
import { ArenaView } from './components/ArenaView.jsx';
import { VaultView } from './components/VaultView.jsx';

const VALID_TABS = new Set(['home', 'degree', 'skills', 'arena', 'vault']);

function parseHash() {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  return VALID_TABS.has(raw) ? raw : 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(parseHash);
  const [routeParams, setRouteParams] = useState({});
  const [navNonce, setNavNonce] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((tabId, params = {}) => {
    const target = VALID_TABS.has(tabId) ? tabId : 'home';
    setRouteParams(params);
    setNavNonce((n) => n + 1);
    setActiveTab(target);
    if (typeof window !== 'undefined') {
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'degree':
        return <DegreeView key={`degree-${navNonce}`} initialParams={routeParams} />;
      case 'skills':
        return <CvSkillsView key={`skills-${navNonce}`} initialParams={routeParams} />;
      case 'arena':
        return <ArenaView key={`arena-${navNonce}`} initialParams={routeParams} onNavigate={handleNavigate} />;
      case 'vault':
        return <VaultView key={`vault-${navNonce}`} onNavigate={handleNavigate} />;
      case 'home':
      default:
        return <Dashboard key={`home-${navNonce}`} onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onNavigate={handleNavigate}>
      {renderContent()}
    </AppShell>
  );
}
