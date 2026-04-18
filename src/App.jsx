import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { getAllAssetData } from './lib/mockData';
import { optimizePortfolio } from './lib/mpt';
import { Shield, LayoutDashboard, Database, Activity, LogOut, User } from 'lucide-react';

function App() {
  const [user, setUser] = useState(null);
  const [phase, setPhase] = useState('onboarding'); // 'onboarding' | 'dashboard' | 'loading'
  const [userData, setUserData] = useState(null);
  const [portfolioData, setPortfolioData] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('ai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('ai_user');
    setUser(null);
    setPhase('onboarding');
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const handleCompleteOnboarding = (data) => {
    setUserData(data);
    setPhase('loading');
    
    // Simulate complex calculation lag for "premium" feel
    setTimeout(() => {
      const assetData = getAllAssetData(365);
      const optimized = optimizePortfolio(assetData, data.risk);
      
      setPortfolioData({
        ...optimized,
        rawAssetData: assetData
      });
      setPhase('dashboard');
    }, 1500);
  };

  const handleReset = () => {
    setPhase('onboarding');
    setUserData(null);
    setPortfolioData(null);
  };

  return (
    <div className="app">
      {/* Navigation Header */}
      <header className="glass" style={{ borderBottom: '1px solid var(--border-color)', padding: '16px 0', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container flex" style={{ justifyContent: 'space-between' }}>
          <div className="flex" style={{ gap: '12px' }}>
            <div style={{ background: 'var(--accent-color)', color: 'white', padding: '8px', borderRadius: '10px' }}>
              <Shield size={24} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>
              ANTIGRAVITY <span style={{ color: 'var(--accent-color)' }}>OS</span>
            </span>
          </div>
          
          <nav className="flex" style={{ gap: '32px', fontSize: '14px', color: 'var(--text-secondary)' }}>
            <span className="flex" style={{ color: 'var(--text-primary)', cursor: 'pointer' }}><LayoutDashboard size={16} /> Dashboard</span>
            <span className="flex" style={{ cursor: 'pointer' }}><Database size={16} /> Market Data</span>
          </nav>

          <div className="flex" style={{ gap: '20px' }}>
            <div className="flex" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              <User size={18} />
              <span>{user.name}</span>
            </div>
            <button className="outline flex" onClick={handleLogout} style={{ padding: '8px 12px', fontSize: '12px' }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main>
        {phase === 'onboarding' && (
          <Onboarding onComplete={handleCompleteOnboarding} />
        )}

        {phase === 'loading' && (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="flex" style={{ marginBottom: '24px' }}>
              <div 
                style={{ 
                  width: '40px', height: '40px', border: '3px solid var(--accent-glow)', 
                  borderTopColor: 'var(--accent-color)', borderRadius: '50%', 
                  animation: 'spin 1s linear infinite' 
                }}
              />
            </div>
            <h2 className="animate-fade-in">AI Engine Calculating Optimal Frontier...</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Processing historical variance and covariance matrices.</p>
          </div>
        )}

        {phase === 'dashboard' && portfolioData && (
          <Dashboard 
            userData={userData} 
            portfolioData={portfolioData} 
            onReset={handleReset} 
          />
        )}
      </main>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default App;
