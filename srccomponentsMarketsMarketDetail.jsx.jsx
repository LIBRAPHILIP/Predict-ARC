import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Share2, Bookmark, Clock, Users,
  BarChart2, MessageCircle, ExternalLink, Info,
  TrendingUp, TrendingDown, AlertCircle
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import useMarketStore from '../../hooks/useMarkets';
import { formatCompact, formatCurrency, formatExpiry, getTimeRemaining, getCategoryColor } from '../../utils/helpers';
import TradePanel from './TradePanel';
import OrderBook from './OrderBook';

const MarketDetail = () => {
  const { id } = useParams();
  const { markets } = useMarketStore();
  const [activeChartTab, setActiveChartTab] = useState('price');

  const market = markets.find(m => m.id === parseInt(id));

  if (!market) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500">Market not found</p>
      </div>
    );
  }

  const timeRemaining = getTimeRemaining(market.endDate);
  const probability = (market.yesPrice * 100).toFixed(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <Link
          to="/"
          className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Markets
        </Link>
        <span className="text-gray-600">/</span>
        <span className="text-sm text-gray-300 truncate max-w-xs">{market.question}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Market Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className={`market-tag border ${getCategoryColor(market.category)}`}>
                  {market.category}
                </span>
                {!timeRemaining.expired && (
                  <span className="flex items-center gap-1 text-xs text-gray-500 bg-arc-dark-600 px-2 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    {timeRemaining.days}d {timeRemaining.hours}h remaining
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-arc-dark-600 text-gray-400 hover:text-white transition-colors">
                  <Bookmark className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-arc-dark-600 text-gray-400 hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl font-bold text-white mb-3 leading-tight">
              {market.question}
            </h1>

            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {market.description}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-arc-dark-800 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Volume</p>
                <p className="text-lg font-bold text-white">{formatCompact(market.totalVolume)}</p>
              </div>
              <div className="bg-arc-dark-800 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Liquidity</p>
                <p className="text-lg font-bold text-white">{formatCompact(market.totalLiquidity)}</p>
              </div>
              <div className="bg-arc-dark-800 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Traders</p>
                <p className="text-lg font-bold text-white">{formatCompact(market.traders)}</p>
              </div>
              <div className="bg-arc-dark-800 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Ends</p>
                <p className="text-sm font-bold text-white">{formatExpiry(market.endDate)}</p>
              </div>
            </div>
          </motion.div>

          {/* Probability Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="glass-card p-5 border-arc-success/20 hover:border-arc-success/40 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-arc-success" />
                  Yes
                </span>
                <span className="text-xs bg-arc-success/10 text-arc-success px-2 py-0.5 rounded-full">
                  Buy
                </span>
              </div>
              <p className="text-3xl font-bold text-arc-success">{probability}¢</p>
              <p className="text-xs text-gray-500 mt-1">
                {(100 / market.yesPrice).toFixed(1)}% potential return
              </p>
            </div>
            <div className="glass-card p-5 border-arc-danger/20 hover:border-arc-danger/40 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <TrendingDown className="w-4 h-4 text-arc-danger" />
                  No
                </span>
                <span className="text-xs bg-arc-danger/10 text-arc-danger px-2 py-0.5 rounded-full">
                  Buy
                </span>
              </div>
              <p className="text-3xl font-bold text-arc-danger">{100 - probability}¢</p>
              <p className="text-xs text-gray-500 mt-1">
                {(100 / market.noPrice).toFixed(1)}% potential return
              </p>
            </div>
          </motion.div>

          {/* Price Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Price History</h3>
              <div className="flex gap-1 bg-arc-dark-800 rounded-lg p-0.5">
                {['price', 'volume'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveChartTab(tab)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                      activeChartTab === tab
                        ? 'bg-arc-dark-600 text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={market.priceHistory}>
                  <defs>
                    <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    domain={[0, 1]}
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}¢`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1B25',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${(value * 100).toFixed(1)}¢`, 'Price']}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="#6C5CE7"
                    strokeWidth={2}
                    fill="url(#priceGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Order Book */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <OrderBook orderBook={market.orderBook} />
          </motion.div>
        </div>

        {/* Right Sidebar - Trade Panel */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TradePanel market={market} />
          </motion.div>

          {/* Resolution Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-4 space-y-3"
          >
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-arc-primary" />
              Resolution Source
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              This market will be resolved based on official data sources. 
              The oracle will verify the outcome within 24 hours of the end date.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-arc-dark-600 flex items-center justify-center">
                <ExternalLink className="w-3 h-3 text-gray-400" />
              </div>
              <span className="text-xs text-arc-primary">View Resolution Criteria</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MarketDetail;
