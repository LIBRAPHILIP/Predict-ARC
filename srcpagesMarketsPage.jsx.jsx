import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Map, TrendingUp } from 'lucide-react';
import MarketGrid from '../components/Markets/MarketGrid';
import MarketHeatmap from '../components/Markets/MarketHeatmap';

const MarketsPage = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'heatmap'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* View Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-aurora-cyan" />
          <h1 className="text-2xl font-display font-black text-white tracking-tight">Markets</h1>
        </div>
        
        <div className="flex bg-obsidian-800/50 border border-white/[0.05] rounded-xl p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              viewMode === 'grid'
                ? 'bg-white/[0.08] text-white'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Grid
          </button>
          <button
            onClick={() => setViewMode('heatmap')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              viewMode === 'heatmap'
                ? 'bg-white/[0.08] text-white'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Map className="w-4 h-4" />
            Heatmap
          </button>
        </div>
      </div>

      {/* Content */}
      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {viewMode === 'grid' ? <MarketGrid /> : <MarketHeatmap />}
      </motion.div>
    </div>
  );
};

export default MarketsPage;
