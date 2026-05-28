import React from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List } from 'lucide-react';
import MarketCard from './MarketCard';
import useMarketStore from '../../hooks/useMarkets';

const MarketGrid = () => {
  const { getFilteredMarkets, sortBy, setSortBy } = useMarketStore();
  const [viewMode, setViewMode] = React.useState('grid');
  const markets = getFilteredMarkets();

  const sortOptions = [
    { value: 'volume', label: 'Volume' },
    { value: 'liquidity', label: 'Liquidity' },
    { value: 'newest', label: 'Newest' },
    { value: 'ending', label: 'Ending Soon' },
    { value: 'probability', label: 'Probability' },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">
            {markets.length} markets
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-arc-dark-700 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-arc-primary/50 appearance-none cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode */}
          <div className="flex items-center bg-arc-dark-700 border border-white/10 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-arc-primary/20 text-arc-primary' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-arc-primary/20 text-arc-primary' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
            : 'flex flex-col gap-3'
        }
      >
        {markets.map((market, index) => (
          <MarketCard key={market.id} market={market} index={index} />
        ))}
      </motion.div>

      {markets.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No markets found</p>
          <p className="text-gray-600 text-sm mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default MarketGrid;
