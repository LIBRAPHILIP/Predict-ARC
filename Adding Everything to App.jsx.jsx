import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import SpotlightCursor from './components/Common/SpotlightCursor';
import LiveFeedTicker from './components/Common/LiveFeedTicker';
import CommandPalette from './components/Common/CommandPalette';
import DepositModal from './components/Wallet/DepositModal';
import HomePage from './pages/HomePage';
import MarketsPage from './pages/MarketsPage';
import MarketDetailPage from './pages/MarketDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import CreatePage from './pages/CreatePage';
import LeaderboardPage from './pages/LeaderboardPage';

// New page for disputes
import DisputePage from './pages/DisputePage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-obsidian-950 text-white">
        {/* Global Spotlight Effect */}
        <SpotlightCursor />
        
        {/* Command Palette (Global) */}
        <CommandPalette />
        
        {/* Toast Notifications */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#18181B',
              color: '#F4F4F5',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '12px',
            },
          }}
        />

        {/* Layout */}
        <Navbar />
        <LiveFeedTicker />
        
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-[calc(100vh-4rem)]">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/markets" element={<MarketsPage />} />
              <Route path="/market/:id" element={<MarketDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/disputes" element={<DisputePage />} />
            </Routes>
          </main>
        </div>

        {/* Deposit Modal */}
        <DepositModal />
      </div>
    </BrowserRouter>
  );
}

export default App;
