import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BarChart2, Users, Sparkles } from 'lucide-react';
import { formatCompact, getTimeRemaining, getCategoryColor } from '../../utils/helpers';

const MarketCard = ({ market, index }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const timeRemaining = getTimeRemaining(market.endDate);
  const probability = (market.yesPrice * 100).toFixed(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate tilt (max 8 degrees)
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      style={{ perspective: '1000px' }}
    >
      <Link to={`/market/${market.id}`}>
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="holo-card glass-card p-6 h-full group cursor-pointer"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* AI Sentiment Badge (New Feature Idea) */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-aurora-violet/10 border border-aurora-violet/20">
              <Sparkles className="w-3 h-3 text-aurora-violet" />
              <span className="text-[10px] font-bold text-aurora-violet">AI BULLISH</span>
            </div>
          </div>

          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getCategoryColor(market.category)}`}>
                {market.category}
              </span>
              <div className="flex items-center gap-1 text-[11px] text-zinc-500 ml-auto">
                <Clock className="w-3 h-3" />
                {!timeRemaining.expired ? (
                  <span>{timeRemaining.days > 0 ? `${timeRemaining.days}d` : `${timeRemaining.hours}h`}</span>
                ) : (
                  <span className="text-rose">Ended</span>
                )}
              </div>
            </div>

            {/* Question */}
            <h3 className="text-lg font-bold text-zinc-100 leading-tight group-hover:text-white transition-colors line-clamp-2 tracking-tight">
              {market.question}
            </h3>

            {/* Probability Display */}
            <div className="space-y-3 pt-2">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mb-1">Yes</p>
                  <p className="text-3xl font-display font-black text-mint tracking-tighter">
                    {probability}<span className="text-lg text-mint/60">¢</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mb-1">No</p>
                  <p className="text-3xl font-display font-black text-rose tracking-tighter">
                    {100 - probability}<span className="text-lg text-rose/60">¢</span>
                  </p>
                </div>
              </div>
              
              {/* Modern Progress Bar */}
              <div className="h-1.5 w-full bg-obsidian-900 rounded-full overflow-hidden flex">
                <motion.div 
                  className="h-full bg-mint shadow-[0_0_10px_rgba(0,255,163,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${probability}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                <motion.div 
                  className="h-full bg-rose shadow-[0_0_10px_rgba(255,51,102,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${100 - probability}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Footer Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <BarChart2 className="w-3.5 h-3.5" />
                  <span className="font-mono font-medium">${formatCompact(market.totalVolume)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <Users className="w-3.5 h-3.5" />
                  <span className="font-mono font-medium">{formatCompact(market.traders)}</span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-zinc-600 group-hover:text-aurora-cyan transition-colors">
                TRADE →
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MarketCard;
