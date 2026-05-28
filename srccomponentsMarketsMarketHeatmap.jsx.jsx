import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, Info, TrendingUp, TrendingDown } from 'lucide-react';
import useMarketStore from '../../hooks/useMarkets';
import { formatCompact } from '../../utils/helpers';

// Extended mock data with 24h changes
const HEATMAP_DATA = [
  { id: 1, name: 'Bitcoin $150K', category: 'Crypto', volume: 2450000, probability: 34, change24h: +5.2, liquidity: 890000 },
  { id: 2, name: 'AI Achieves AGI', category: 'Tech', volume: 1870000, probability: 18, change24h: -2.1, liquidity: 650000 },
  { id: 3, name: 'Fed Rate < 3%', category: 'Economics', volume: 3200000, probability: 56, change24h: +8.4, liquidity: 1100000 },
  { id: 4, name: 'ETH Flip BTC', category: 'Crypto', volume: 1560000, probability: 12, change24h: -1.3, liquidity: 420000 },
  { id: 5, name: 'Mars Landing', category: 'Science', volume: 980000, probability: 8, change24h: +0.5, liquidity: 340000 },
  { id: 6, name: 'New Pandemic', category: 'Science', volume: 750000, probability: 6, change24h: -0.8, liquidity: 280000 },
  { id: 7, name: 'US Election 2028', category: 'Politics', volume: 4100000, probability: 52, change24h: +3.1, liquidity: 1500000 },
  { id: 8, name: 'SpaceX IPO', category: 'Tech', volume: 2100000, probability: 22, change24h: +12.5, liquidity: 780000 },
  { id: 9, name: 'Global Recession', category: 'Economics', volume: 2800000, probability: 41, change24h: -4.2, liquidity: 950000 },
  { id: 10, name: 'Nuclear Fusion', category: 'Science', volume: 620000, probability: 15, change24h: +1.8, liquidity: 210000 },
  { id: 11, name: 'UBI in 5 Countries', category: 'Politics', volume: 890000, probability: 9, change24h: +0.3, liquidity: 310000 },
  { id: 12, name: 'Quantum Supremacy', category: 'Tech', volume: 1340000, probability: 28, change24h: +6.7, liquidity: 490000 },
];

const getColorForChange = (change) => {
  if (change > 8) return 'bg-mint text-obsidian-950';
  if (change > 4) return 'bg-mint/80 text-obsidian-950';
  if (change > 1) return 'bg-mint/50 text-obsidian-950';
  if (change > 0) return 'bg-mint/25 text-mint';
  if (change > -1) return 'bg-rose/25 text-rose';
  if (change > -4) return 'bg-rose/50 text-white';
  if (change > -8) return 'bg-rose/80 text-white';
  return 'bg-rose text-white';
};

const getBorderColor = (change) => {
  if (change > 0) return 'border-mint/30';
  return 'border-rose/30';
};

// Custom squarified treemap layout algorithm
const squarify = (data, width, height) => {
  const total = data.reduce((sum, d) => sum + d.volume, 0);
  const sorted = [...data].sort((a, b) => b.volume - a.volume);
  const rects = [];
  
  let x = 0, y = 0, w = width, h = height;
  let remaining = [...sorted];
  
  while (remaining.length > 0) {
    const isHorizontal = w >= h;
    const side = isHorizontal ? h : w;
    
    let row = [remaining[0]];
    let rowSum = remaining[0].volume;
    let bestAspect = Infinity;
    
    for (let i = 1; i < remaining.length; i++) {
      const testRow = [...row, remaining[i]];
      const testSum = rowSum + remaining[i].volume;
      const remainingArea = (remaining.slice(i).reduce((s, d) => s + d.volume, 0) / total) * (width * height);
      
      const rowArea = (testSum / total) * (width * height);
      const rowSide = rowArea / side;
      
      let worstAspect = 0;
      for (const item of testRow) {
        const itemArea = (item.volume / total) * (width * height);
        const itemSide = itemArea / rowSide;
        const aspect = Math.max(rowSide / itemSide, itemSide / rowSide);
        worstAspect = Math.max(worstAspect, aspect);
      }
      
      if (worstAspect <= bestAspect) {
        row = testRow;
        rowSum = testSum;
        bestAspect = worstAspect;
      } else {
        break;
      }
    }
    
    // Lay out the row
    const rowArea = (rowSum / total) * (width * height);
    const rowSide = rowArea / side;
    
    let offset = 0;
    for (const item of row) {
      const itemArea = (item.volume / total) * (width * height);
      const itemSide = itemArea / rowSide;
      
      if (isHorizontal) {
        rects.push({
          ...item,
          x: x,
          y: y + offset,
          width: rowSide,
          height: itemSide,
        });
        offset += itemSide;
      } else {
        rects.push({
          ...item,
          x: x + offset,
          y: y,
          width: itemSide,
          height: rowSide,
        });
        offset += itemSide;
      }
    }
    
    // Update remaining area
    if (isHorizontal) {
      x += rowSide;
      w -= rowSide;
    } else {
      y += rowSide;
      h -= rowSide;
    }
    
    remaining = remaining.slice(row.length);
  }
  
  return rects;
};

const MarketHeatmap = () => {
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', ...new Set(HEATMAP_DATA.map(d => d.category))];

  const filteredData = useMemo(() => {
    if (filterCategory === 'all') return HEATMAP_DATA;
    return HEATMAP_DATA.filter(d => d.category === filterCategory);
  }, [filterCategory]);

  const containerWidth = isFullscreen ? 1200 : 900;
  const containerHeight = isFullscreen ? 700 : 500;

  const rects = useMemo(() => {
    return squarify(filteredData, containerWidth, containerHeight);
  }, [filteredData, containerWidth, containerHeight]);

  // Summary stats
  const totalVolume = filteredData.reduce((sum, d) => sum + d.volume, 0);
  const avgChange = filteredData.reduce((sum, d) => sum + d.change24h, 0) / filteredData.length;
  const gainers = filteredData.filter(d => d.change24h > 0).length;
  const losers = filteredData.filter(d => d.change24h < 0).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold text-white">Market Heatmap</h2>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-zinc-400">
              <TrendingUp className="w-3 h-3 text-mint" />
              {gainers} Gainers
            </span>
            <span className="flex items-center gap-1 text-zinc-400">
              <TrendingDown className="w-3 h-3 text-rose" />
              {losers} Losers
            </span>
            <span className="text-zinc-600">|</span>
            <span className="text-zinc-400">
              Vol: <span className="text-white font-mono">${formatCompact(totalVolume)}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Category Filter */}
          <div className="flex bg-obsidian-800/50 rounded-lg p-0.5 border border-white/[0.05]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition-all ${
                  filterCategory === cat
                    ? 'bg-white/[0.08] text-white'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-lg bg-obsidian-800/50 border border-white/[0.05] text-zinc-400 hover:text-white hover:border-white/[0.1] transition-all"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Heatmap Container */}
      <div 
        className={`relative rounded-2xl overflow-hidden border border-white/[0.05] bg-obsidian-900 transition-all duration-500 ${
          isFullscreen ? 'fixed inset-4 z-50' : ''
        }`}
        style={{ height: containerHeight }}
      >
        {isFullscreen && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm -z-10" onClick={() => setIsFullscreen(false)} />
        )}
        
        {/* SVG Treemap */}
        <svg 
          width="100%" 
          height="100%" 
          viewBox={`0 0 ${containerWidth} ${containerHeight}`}
          className="p-1"
        >
          {rects.map((rect, i) => {
            const isHovered = hoveredItem === rect.id;
            const showDetails = rect.width > 100 && rect.height > 80;
            const showMinimal = rect.width > 60 && rect.height > 40;
            
            return (
              <g
                key={rect.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredItem(rect.id)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => navigate(`/market/${rect.id}`)}
              >
                <rect
                  x={rect.x + 1}
                  y={rect.y + 1}
                  width={Math.max(0, rect.width - 2)}
                  height={Math.max(0, rect.height - 2)}
                  rx={6}
                  className={`${getColorForChange(rect.change24h)} transition-all duration-300`}
                  style={{
                    opacity: hoveredItem && !isHovered ? 0.5 : 1,
                    filter: isHovered ? 'brightness(1.2)' : 'brightness(1)',
                  }}
                />
                
                {/* Border highlight on hover */}
                {isHovered && (
                  <rect
                    x={rect.x + 1}
                    y={rect.y + 1}
                    width={Math.max(0, rect.width - 2)}
                    height={Math.max(0, rect.height - 2)}
                    rx={6}
                    fill="none"
                    stroke="white"
                    strokeWidth={2}
                    strokeOpacity={0.5}
                  />
                )}
                
                {/* Text Content */}
                {showDetails && (
                  <>
                    <text
                      x={rect.x + 12}
                      y={rect.y + 24}
                      className="fill-current font-bold text-sm"
                      style={{ pointerEvents: 'none' }}
                    >
                      {rect.name}
                    </text>
                    <text
                      x={rect.x + 12}
                      y={rect.y + 44}
                      className="fill-current text-xs opacity-70"
                      style={{ pointerEvents: 'none' }}
                    >
                      {rect.probability}% • ${formatCompact(rect.volume)}
                    </text>
                    <text
                      x={rect.x + 12}
                      y={rect.y + 64}
                      className="fill-current text-xs font-bold"
                      style={{ pointerEvents: 'none' }}
                    >
                      {rect.change24h > 0 ? '+' : ''}{rect.change24h.toFixed(1)}%
                    </text>
                  </>
                )}
                
                {showMinimal && !showDetails && (
                  <text
                    x={rect.x + rect.width / 2}
                    y={rect.y + rect.height / 2 + 4}
                    textAnchor="middle"
                    className="fill-current font-bold text-xs"
                    style={{ pointerEvents: 'none' }}
                  >
                    {rect.probability}%
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hovered Item Tooltip */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="absolute bottom-4 left-4 glass-card p-3 min-w-[200px] z-10 pointer-events-none"
            >
              {(() => {
                const item = HEATMAP_DATA.find(d => d.id === hoveredItem);
                if (!item) return null;
                return (
                  <div className="space-y-1.5">
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-zinc-400">Prob: <span className="text-white font-mono">{item.probability}%</span></span>
                      <span className={`font-bold font-mono ${item.change24h > 0 ? 'text-mint' : 'text-rose'}`}>
                        {item.change24h > 0 ? '+' : ''}{item.change24h.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-zinc-400">Vol: <span className="text-white font-mono">${formatCompact(item.volume)}</span></span>
                      <span className="text-zinc-400">Liq: <span className="text-white font-mono">${formatCompact(item.liquidity)}</span></span>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-xs text-zinc-500">
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <div className="w-4 h-3 rounded-sm bg-rose" />
            <div className="w-4 h-3 rounded-sm bg-rose/60" />
            <div className="w-4 h-3 rounded-sm bg-rose/30" />
            <div className="w-4 h-3 rounded-sm bg-zinc-700" />
            <div className="w-4 h-3 rounded-sm bg-mint/30" />
            <div className="w-4 h-3 rounded-sm bg-mint/60" />
            <div className="w-4 h-3 rounded-sm bg-mint" />
          </div>
          <span>24h Probability Change</span>
        </div>
        <div className="flex items-center gap-1">
          <Info className="w-3 h-3" />
          <span>Box size = Trading Volume</span>
        </div>
      </div>
    </motion.div>
  );
};

// Need to import AnimatePresence
import { AnimatePresence } from 'framer-motion';

export default MarketHeatmap;
