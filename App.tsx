
import React, { useState } from 'react';
import DashboardPage from './pages/DashboardPage';
import HiringPage from './pages/HiringPage';
import ResultsPage from './pages/ResultsPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import ReportPage from './pages/ReportPage';
import type { Candidate, UserType, View } from './types';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [userType, setUserType] = useState<UserType>('guest');

  const handleFindMatches = (role: string) => {
    setSelectedRole(role);
    setView('results');
  };

  const handleSelectCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    // If not logged in as partner, force login/guest choice.
    if (userType !== 'partner') {
        setView('login');
    } else {
        setView('profile');
    }
  };

  const handlePartnerLogin = () => {
    setUserType('partner');
    setView('profile'); // Go to profile after successful login
  };

  const handleGuestContinue = () => {
    setUserType('guest');
    setView('profile'); // Go to profile as guest
  };
  
  const handleBackToDashboard = () => setView('dashboard');
  const handleStartHiring = () => setView('hiring');
  const handleViewReport = () => setView('report');
  const handleBackToHiring = () => setView('hiring');
  const handleBackToResults = () => setView('results');

  // Main Render Routing
  switch (view) {
    case 'report':
      return <ReportPage onBack={handleBackToDashboard} />;
    case 'profile':
      if (selectedCandidate) {
        return <ProfilePage candidate={selectedCandidate} onBack={handleBackToResults} isPartner={userType === 'partner'} />;
      }
      // Fallback to results if no candidate is selected
      setView('results');
      return null;
    case 'login':
      return <LoginPage onLogin={handlePartnerLogin} onGuest={handleGuestContinue} onBack={handleBackToResults} />;
    case 'results':
      return <ResultsPage selectedRole={selectedRole} onBack={handleBackToHiring} onSelectCandidate={handleSelectCandidate} />;
    case 'hiring':
      return <HiringPage onBack={handleBackToDashboard} onFindMatches={handleFindMatches} />;
    case 'dashboard':
    default:
      return <DashboardPage onStartHiring={handleStartHiring} onViewReport={handleViewReport} />;
  }
}
