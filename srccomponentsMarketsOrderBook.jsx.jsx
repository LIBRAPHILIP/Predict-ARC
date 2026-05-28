import React from 'react';
import { motion } from 'framer-motion';
import { formatCompact } from '../../utils/helpers';

const OrderBook = ({ orderBook }) => {
  if (!orderBook) return null;

  const maxBidSize = Math.max(...orderBook.bids.map(b => b.total));
  const maxAskSize = Math.max(...orderBook.asks.map(a => a.total));
  const maxSize = Math.max(maxBidSize, maxAskSize);

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-arc-primary animate-pulse" />
        Order Book
      </h3>

      {/* Header */}
      <div className="grid grid-cols-3 text-xs text-gray-500 mb-2 px-2">
        <span>Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>

      {/* Asks (Sells) - reversed so lowest ask is at bottom */}
      <div className="space-y-0.5 mb-2">
        {[...orderBook.asks].reverse().map((ask, i) => (
          <motion.div
            key={`ask-${i}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="relative grid grid-cols-3 text-xs py-1.5 px-2 rounded-md hover:bg-arc-dark-600 transition-colors"
          >
            <div
              className="absolute inset-0 bg-arc-danger/5 rounded-md"
              style={{ width: `${(ask.total / maxSize) * 100}%` }}
            />
            <span className="relative text-arc-danger font-mono">
              {(ask.price * 100).toFixed(0)}¢
            </span>
            <span className="relative text-right text-gray-400 font-mono">
              {formatCompact(ask.size)}
            </span>
            <span className="relative text-right text-gray-500 font-mono">
              {formatCompact(ask.total)}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Spread */}
      <div className="flex items-center justify-center py-2 my-1 border-y border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">
            {orderBook.asks.length > 0 && orderBook.bids.length > 0
              ? `${(((orderBook.asks[0].price + orderBook.bids[0].price) / 2) * 100).toFixed(1)}¢`
              : '--'
            }
          </span>
          <span className="text-xs text-gray-500">
            Spread: {orderBook.asks.length > 0 && orderBook.bids.length > 0
              ? `${((orderBook.asks[0].price - orderBook.bids[0].price) * 100).toFixed(1)}¢`
              : '--'
            }
          </span>
        </div>
      </div>

      {/* Bids (Buys) */}
      <div className="space-y-0.5 mt-2">
        {orderBook.bids.map((bid, i) => (
          <motion.div
            key={`bid-${i}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="relative grid grid-cols-3 text-xs py-1.5 px-2 rounded-md hover:bg-arc-dark-600 transition-colors"
          >
            <div
              className="absolute inset-0 bg-arc-success/5 rounded-md"
              style={{ width: `${(bid.total / maxSize) * 100}%` }}
            />
            <span className="relative text-arc-success font-mono">
              {(bid.price * 100).toFixed(0)}¢
            </span>
            <span className="relative text-right text-gray-400 font-mono">
              {formatCompact(bid.size)}
            </span>
            <span className="relative text-right text-gray-500 font-mono">
              {formatCompact(bid.total)}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OrderBook;
