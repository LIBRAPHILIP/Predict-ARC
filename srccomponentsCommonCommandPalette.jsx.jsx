import React, { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { useNavigate } from 'react-router-dom';
import {
  Search, TrendingUp, CircleDollarSign, Settings,
  Zap, Plus, BarChart3, Trophy, Moon, Sun,
  ArrowRight, ExternalLink, Wallet, Shield,
  Sparkles, Flame, Clock, Globe
} from 'lucide-react';
import useMarketStore from '../../hooks/useMarkets';
import useWalletStore from '../../hooks/useWallet';
import useAppStore from '../../store';

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { markets } = useMarketStore();
  const { isConnected, address, disconnect } = useWalletStore();
  const { setDepositModalOpen } = useAppStore();

  // Keyboard shortcut
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleSelect = (action) => {
    setOpen(false);
    setSearch('');
    
    // Small delay for smooth close animation
    setTimeout(() => {
      action();
    }, 100);
  };

  return (
    <>
      {/* Trigger hint in navbar - add this to your Navbar component */}
      
      {/* Command Palette Modal */}
      {open && (
        <div className="fixed inset-0 z-[100]">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          
          {/* Palette */}
          <div className="relative flex items-start justify-center pt-[15vh]">
            <Command 
              className="w-full max-w-2xl glass-card overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/50"
              label="Command Palette"
              shouldFilter={true}
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-5 border-b border-white/[0.05]">
                <Search className="w-5 h-5 text-zinc-500 shrink-0" />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Search markets, actions, or type a command..."
                  className="w-full py-4 bg-transparent text-white placeholder-zinc-500 text-base focus:outline-none font-light"
                  autoFocus
                />
                <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-[10px] font-mono font-medium text-zinc-500 bg-obsidian-800 border border-white/[0.08] rounded-md">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <Command.List className="max-h-[400px] overflow-y-auto p-2">
                <Command.Empty className="py-12 text-center">
                  <div className="text-zinc-500 text-sm">No results found</div>
                  <div className="text-zinc-600 text-xs mt-1">Try a different search term</div>
                </Command.Empty>

                {/* Markets Section */}
                <Command.Group heading="Markets" className="mb-2">
                  <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                    Markets
                  </div>
                  {markets.slice(0, 5).map((market) => (
                    <Command.Item
                      key={market.id}
                      value={`market-${market.id}-${market.question}`}
                      onSelect={() => handleSelect(() => navigate(`/market/${market.id}`))}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                                 data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white 
                                 transition-colors group"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        market.yesPrice > 0.5 ? 'bg-mint/10' : 'bg-rose/10'
                      }`}>
                        <TrendingUp className={`w-4 h-4 ${market.yesPrice > 0.5 ? 'text-mint' : 'text-rose'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-medium">{market.question}</p>
                        <p className="text-[11px] text-zinc-500">
                          {market.category} • {(market.yesPrice * 100).toFixed(0)}% Yes
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-600 group-data-[selected=true]:text-zinc-400 transition-colors" />
                    </Command.Item>
                  ))}
                </Command.Group>

                {/* Actions Section */}
                <Command.Group>
                  <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                    Actions
                  </div>
                  <Command.Item
                    value="action-create-market"
                    onSelect={() => handleSelect(() => navigate('/create'))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-aurora-violet/10 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-aurora-violet" />
                    </div>
                    <span className="font-medium">Create New Market</span>
                  </Command.Item>

                  <Command.Item
                    value="action-deposit"
                    onSelect={() => handleSelect(() => setDepositModalOpen(true))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-mint/10 flex items-center justify-center">
                      <CircleDollarSign className="w-4 h-4 text-mint" />
                    </div>
                    <span className="font-medium">Deposit USDC</span>
                    <span className="ml-auto text-[10px] font-mono text-zinc-600 bg-obsidian-800 px-1.5 py-0.5 rounded">via CCTP</span>
                  </Command.Item>

                  <Command.Item
                    value="action-portfolio"
                    onSelect={() => handleSelect(() => navigate('/portfolio'))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-aurora-cyan/10 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-aurora-cyan" />
                    </div>
                    <span className="font-medium">View Portfolio</span>
                  </Command.Item>

                  <Command.Item
                    value="action-leaderboard"
                    onSelect={() => handleSelect(() => navigate('/leaderboard'))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                    </div>
                    <span className="font-medium">Leaderboard</span>
                  </Command.Item>
                </Command.Group>

                {/* Navigation */}
                <Command.Group>
                  <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                    Navigation
                  </div>
                  {[
                    { path: '/', label: 'Markets', icon: Globe, color: 'text-aurora-cyan' },
                    { path: '/portfolio', label: 'Portfolio', icon: BarChart3, color: 'text-aurora-violet' },
                    { path: '/create', label: 'Create Market', icon: Plus, color: 'text-mint' },
                    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy, color: 'text-yellow-500' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Command.Item
                        key={item.path}
                        value={`nav-${item.label}`}
                        onSelect={() => handleSelect(() => navigate(item.path))}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                                   data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                      >
                        <Icon className={`w-4 h-4 ${item.color}`} />
                        <span className="font-medium">{item.label}</span>
                      </Command.Item>
                    );
                  })}
                </Command.Group>

                {/* Wallet Actions */}
                {isConnected && (
                  <Command.Group>
                    <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                      Wallet
                    </div>
                    <Command.Item
                      value="wallet-disconnect"
                      onSelect={() => handleSelect(() => disconnect())}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                                 data-[selected=true]:bg-rose/[0.05] data-[selected=true]:text-rose transition-colors"
                    >
                      <Wallet className="w-4 h-4 text-rose" />
                      <span className="font-medium">Disconnect Wallet</span>
                    </Command.Item>
                  </Command.Group>
                )}

                {/* External Links */}
                <Command.Group>
                  <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                    External
                  </div>
                  <Command.Item
                    value="ext-explorer"
                    onSelect={() => handleSelect(() => window.open('http://testnet.arcscan.app', '_blank'))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-zinc-500" />
                    <span className="font-medium">ARC Explorer</span>
                  </Command.Item>
                  <Command.Item
                    value="ext-docs"
                    onSelect={() => handleSelect(() => window.open('https://docs.arc.io', '_blank'))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-zinc-300 
                               data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-zinc-500" />
                    <span className="font-medium">ARC Documentation</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.05] bg-obsidian-900/50">
                <div className="flex items-center gap-4 text-[11px] text-zinc-600">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-obsidian-800 border border-white/[0.08] rounded text-[10px] font-mono">↑↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-obsidian-800 border border-white/[0.08] rounded text-[10px] font-mono">↵</kbd>
                    Select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-obsidian-800 border border-white/[0.08] rounded text-[10px] font-mono">esc</kbd>
                    Close
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-600">
                  <Sparkles className="w-3 h-3 text-aurora-violet" />
                  PredictARC Pro
                </div>
              </div>
            </Command>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;
