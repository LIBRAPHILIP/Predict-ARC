import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, ExternalLink, Clock
} from 'lucide-react';
import { formatCurrency, formatProbability, getTimeRemaining } from '../../utils/helpers';

const PositionCard = ({ position, index }) => {
  const timeRemaining = getTimeRemaining(position.market.endDate);
  const isProfitable = position.currentValue > position.invested;
  const pnl = position.currentValue - position.invested;
  const pnlPercent = ((pnl / position.invested) * 100).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/market/${position.market.id}`}>
        <div className="glass-card-hover p-4 group">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 mr-4">
              <h4 className="text-sm font-semibold text-white group-hover:text-arc-secondary transition-colors line-clamp-1">
                {position.market.question}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {timeRemaining.days}d left
                </span>
              </div>
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
              position.outcome === 'yes'
                ? 'bg-arc-success/10 text-arc-success'
                : 'bg-arc-danger/10 text-arc-danger'
            }`}>
              {position.outcome === 'yes' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {position.outcome.toUpperCase()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-xs text-gray-500">Shares</p>
              <p className="text-sm font-bold text-white font-mono">{position.shares.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Avg Price</p>
              <p className="text-sm font-bold text-white font-mono">{(position.avgPrice * 100).toFixed(0)}¢</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">P&L</p>
              <p className={`text-sm font-bold font-mono ${isProfitable ? 'text-arc-success' : 'text-arc-danger'}`}>
                {isProfitable ? '+' : ''}{formatCurrency(pnl)} ({pnlPercent}%)
              </p>
            </div>
          </div>

          {/* Probability bar */}
          <div className="mt-3 probability-bar flex">
            <div
              className="probability-fill-yes"
              style={{ width: `${position.market.yesPrice * 100}%` }}
            />
            <div
              className="probability-fill-no"
              style={{ width: `${position.market.noPrice * 100}%` }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PositionCard;
