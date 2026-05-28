import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, DollarSign, PieChart,
  ArrowUpRight, ArrowDownRight, Activity
} from 'lucide-react';
import {
  PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip
} from 'recharts';
import { formatCurrency } from '../../utils/helpers';

const PortfolioOverview = ({ positions }) => {
  // Mock portfolio data
  const portfolio = {
    totalValue: 12450.50,
    totalPnL: 2340.25,
    pnlPercent: 23.1,
    investedValue: 10110.25,
    positions: 8,
    winRate: 72,
  };

  const allocationData = [
    { name: 'Crypto', value: 35, color: '#F59E0B' },
    { name: 'Economics', value: 25, color: '#6C5CE7' },
    { name: 'Tech', value: 20, color: '#00D2FF' },
    { name: 'Science', value: 12, color: '#10B981' },
    { name: 'Other', value: 8, color: '#6B7280' },
  ];

  const stats = [
    {
      label: 'Portfolio Value',
      value: formatCurrency(portfolio.totalValue),
      change: `+${portfolio.pnlPercent}%`,
      positive: true,
      icon: DollarSign,
    },
    {
      label: 'Total P&L',
      value: `+${formatCurrency(portfolio.totalPnL)}`,
      change: 'All time',
      positive: true,
      icon: TrendingUp,
    },
    {
      label: 'Active Positions',
      value: portfolio.positions.toString(),
      change: 'Markets',
      positive: null,
      icon: Activity,
    },
    {
      label: 'Win Rate',
      value: `${portfolio.winRate}%`,
      change: 'Resolved',
      positive: true,
      icon: PieChart,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-arc-dark-600">
                  <Icon className="w-4 h-4 text-arc-primary" />
                </div>
                {stat.positive !== null && (
                  <span className={`flex items-center gap-0.5 text-xs font-medium ${
                    stat.positive ? 'text-arc-success' : 'text-arc-danger'
                  }`}>
                    {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Allocation Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Portfolio Allocation</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1B25',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {allocationData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-400">{item.name}</span>
                <span className="text-xs text-white font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-5"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Bought YES', market: 'Bitcoin $150K', amount: 250, time: '2h ago', price: 34 },
              { action: 'Sold NO', market: 'Fed Rate Cut', amount: 500, time: '5h ago', price: 48 },
              { action: 'Bought YES', market: 'AI AGI 2027', amount: 100, time: '1d ago', price: 18 },
              { action: 'Redeemed', market: 'Election 2024', amount: 1200, time: '3d ago', price: 100 },
              { action: 'Bought NO', market: 'ETH Flip BTC', amount: 300, time: '4d ago', price: 88 },
            ].map((activity, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-arc-dark-800 rounded-xl hover:bg-arc-dark-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activity.action.includes('YES') || activity.action === 'Redeemed'
                      ? 'bg-arc-success/10 text-arc-success'
                      : 'bg-arc-danger/10 text-arc-danger'
                  }`}>
                    {activity.action.includes('YES') || activity.action === 'Redeemed'
                      ? <TrendingUp className="w-4 h-4" />
                      : <TrendingDown className="w-4 h-4" />
                    }
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.market}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white font-mono">${activity.amount}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PortfolioOverview;
