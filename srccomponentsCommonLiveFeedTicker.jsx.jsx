import React from 'react';
import { ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';

const MOCK_TRADES = [
  { user: '0x7a2...f91', action: 'Bought YES', market: 'Bitcoin $150K', amount: 45000, time: '2s ago', type: 'yes' },
  { user: '0x3b1...c82', action: 'Bought NO', market: 'Fed Rate Cut', amount: 12500, time: '14s ago', type: 'no' },
  { user: '0x9f4...a11', action: 'Bought YES', market: 'AI AGI 2027', amount: 88000, time: '45s ago', type: 'yes' },
  { user: '0x1c8...d44', action: 'Sold YES', market: 'Mars Landing', amount: 5200, time: '1m ago', type: 'sell' },
  { user: '0x5e2...b99', action: 'Bought NO', market: 'ETH Flip BTC', amount: 34000, time: '2m ago', type: 'no' },
];

const LiveFeedTicker = () => {
  return (
    <div className="w-full overflow-hidden border-y border-white/[0.05] bg-obsidian-900/50 backdrop-blur-md py-3">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...MOCK_TRADES, ...MOCK_TRADES].map((trade, i) => (
          <div key={i} className="flex items-center gap-3 mx-6 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.05]">
            <Zap className={`w-3.5 h-3.5 ${trade.type === 'yes' ? 'text-mint' : trade.type === 'no' ? 'text-rose' : 'text-zinc-500'}`} />
            <span className="text-xs font-mono text-zinc-500">{trade.user}</span>
            <span className={`text-xs font-bold ${trade.action.includes('YES') ? 'text-mint' : trade.action.includes('NO') ? 'text-rose' : 'text-zinc-400'}`}>
              {trade.action}
            </span>
            <span className="text-xs text-zinc-300 font-medium">{trade.market}</span>
            <span className="text-xs font-bold text-white">${trade.amount.toLocaleString()}</span>
            <span className="text-[10px] text-zinc-600">{trade.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFeedTicker;
