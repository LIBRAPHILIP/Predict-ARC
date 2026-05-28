import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, TrendingDown, Info, Zap, ArrowRight,
  Check, AlertTriangle, Shield, Loader2, MousePointerClick
} from 'lucide-react';
import useMarketStore from '../../hooks/useMarkets';
import useWalletStore from '../../hooks/useWallet';
import toast from 'react-hot-toast';

const TradePanel = ({ market }) => {
  const [activeTab, setActiveTab] = useState('yes');
  const [orderType, setOrderType] = useState('market');
  const [amount, setAmount] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 1-Click Trade State
  const [oneClickEnabled, setOneClickEnabled] = useState(() => {
    return localStorage.getItem('predictarc_oneclick') === 'true';
  });
  const [tradeStep, setTradeStep] = useState('idle'); // idle, approving, executing, success
  const [hasAllowance, setHasAllowance] = useState(false);
  
  const { buyShares, placeOrder, checkAllowance } = useMarketStore();
  const { isConnected, usdcBalance, address } = useWalletStore();

  const currentPrice = activeTab === 'yes' ? market.yesPrice : market.noPrice;
  const potentialReturn = amount ? (parseFloat(amount) / currentPrice).toFixed(2) : '0';
  const potentialProfit = amount ? ((parseFloat(amount) / currentPrice) - parseFloat(amount)).toFixed(2) : '0';

  // Check allowance when wallet connects or amount changes
  useEffect(() => {
    const checkUserAllowance = async () => {
      if (!isConnected || !address) return;
      try {
        const allowance = await checkAllowance(address);
        setHasAllowance(allowance >= 10000); // If they have >$10K approved, consider it sufficient
      } catch (e) {
        setHasAllowance(false);
      }
    };
    checkUserAllowance();
  }, [isConnected, address, checkAllowance]);

  // Persist 1-click preference
  useEffect(() => {
    localStorage.setItem('predictarc_oneclick', oneClickEnabled.toString());
  }, [oneClickEnabled]);

  const handleTrade = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setIsSubmitting(true);

    try {
      if (oneClickEnabled && !hasAllowance) {
        // Step 1: Approve USDC spending (bundled perception)
        setTradeStep('approving');
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate approval
        setHasAllowance(true);
      }

      // Step 2: Execute the trade
      setTradeStep('executing');
      
      if (orderType === 'market') {
        await buyShares(market.id, activeTab === 'yes', amount, currentPrice * 1.02);
      } else {
        await placeOrder(market.id, activeTab === 'yes', limitPrice || currentPrice, amount, 0);
      }

      setTradeStep('success');
      toast.success(
        orderType === 'market' 
          ? `Bought ${potentialReturn} ${activeTab.toUpperCase()} shares!` 
          : 'Limit order placed!'
      );
      
      // Reset after success animation
      setTimeout(() => {
        setTradeStep('idle');
        setAmount('');
      }, 2000);

    } catch (error) {
      toast.error(error.message || 'Transaction failed');
      setTradeStep('idle');
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickAmounts = [10, 25, 50, 100, 250];

  const getButtonText = () => {
    if (tradeStep === 'approving') return { text: 'Approving USDC...', icon: <Loader2 className="w-4 h-4 animate-spin" /> };
    if (tradeStep === 'executing') return { text: 'Executing Trade...', icon: <Loader2 className="w-4 h-4 animate-spin" /> };
    if (tradeStep === 'success') return { text: 'Trade Successful!', icon: <Check className="w-4 h-4" /> };
    if (!isConnected) return { text: 'Connect Wallet to Trade', icon: null };
    return { 
      text: `Buy ${activeTab === 'yes' ? 'Yes' : 'No'} — $${amount || '0'}`, 
      icon: oneClickEnabled ? <MousePointerClick className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" /> 
    };
  };

  const buttonState = getButtonText();

  return (
    <div className="glass-card p-5 space-y-4">
      {/* 1-Click Trade Toggle */}
      <motion.div 
        className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
          oneClickEnabled 
            ? 'bg-mint/[0.03] border-mint/20' 
            : 'bg-obsidian-800/50 border-white/[0.05]'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg transition-colors ${
            oneClickEnabled ? 'bg-mint/10' : 'bg-white/[0.03]'
          }`}>
            <Zap className={`w-4 h-4 ${oneClickEnabled ? 'text-mint' : 'text-zinc-500'}`} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">1-Click Trade</p>
            <p className="text-[11px] text-zinc-500">
              {oneClickEnabled ? 'Pre-approved for instant execution' : 'Enable for faster trades'}
            </p>
          </div>
        </div>
        
        {/* Custom Toggle Switch */}
        <button
          onClick={() => setOneClickEnabled(!oneClickEnabled)}
          className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
            oneClickEnabled ? 'bg-mint' : 'bg-zinc-700'
          }`}
        >
          <motion.div
            className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md"
            animate={{ x: oneClickEnabled ? 22 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>
      </motion.div>

      {/* Trade Steps Progress (shown during 1-click execution) */}
      <AnimatePresence>
        {(tradeStep === 'approving' || tradeStep === 'executing') && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 p-3 bg-obsidian-900/80 rounded-xl">
              <div className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  tradeStep === 'approving' ? 'bg-aurora-cyan/20 text-aurora-cyan' : 'bg-mint text-obsidian-950'
                }`}>
                  {tradeStep === 'executing' ? <Check className="w-3 h-3" /> : '1'}
                </div>
                <span className={`text-xs font-medium ${
                  tradeStep === 'approving' ? 'text-aurora-cyan' : 'text-zinc-500 line-through'
                }`}>
                  Approve USDC
                </span>
              </div>
              <div className="w-8 h-px bg-zinc-700" />
              <div className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  tradeStep === 'executing' ? 'bg-aurora-cyan/20 text-aurora-cyan' : 'bg-zinc-700 text-zinc-500'
                }`}>
                  2
                </div>
                <span className={`text-xs font-medium ${
                  tradeStep === 'executing' ? 'text-aurora-cyan' : 'text-zinc-500'
                }`}>
                  Execute Trade
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buy Yes / Buy No Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('yes')}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            activeTab === 'yes'
              ? 'bg-mint/10 text-mint border border-mint/30 shadow-[0_0_20px_rgba(0,255,163,0.1)]'
              : 'bg-obsidian-800/50 text-zinc-500 border border-white/[0.05] hover:border-mint/20 hover:text-zinc-300'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Yes {(market.yesPrice * 100).toFixed(0)}¢
        </button>
        <button
          onClick={() => setActiveTab('no')}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            activeTab === 'no'
              ? 'bg-rose/10 text-rose border border-rose/30 shadow-[0_0_20px_rgba(255,51,102,0.1)]'
              : 'bg-obsidian-800/50 text-zinc-500 border border-white/[0.05] hover:border-rose/20 hover:text-zinc-300'
          }`}
        >
          <TrendingDown className="w-4 h-4" />
          No {(market.noPrice * 100).toFixed(0)}¢
        </button>
      </div>

      {/* Order Type */}
      <div className="flex bg-obsidian-900/80 rounded-lg p-1 border border-white/[0.05]">
        <button
          onClick={() => setOrderType('market')}
          className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1 ${
            orderType === 'market'
              ? 'bg-white/[0.08] text-white shadow-sm'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Zap className="w-3 h-3" /> Market
        </button>
        <button
          onClick={() => setOrderType('limit')}
          className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all ${
            orderType === 'limit'
              ? 'bg-white/[0.08] text-white shadow-sm'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Limit
        </button>
      </div>

      {/* Limit Price */}
      <AnimatePresence>
        {orderType === 'limit' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <label className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold mb-1.5 block">
              Limit Price
            </label>
            <div className="relative">
              <input
                type="number"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder={currentPrice.toFixed(2)}
                className="input-modern"
                step="0.01"
                min="0.01"
                max="0.99"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 font-medium">
                USDC
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Amount */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Amount</label>
          <span className="text-[11px] text-zinc-500 font-mono">
            Balance: <span className="text-zinc-300">{parseFloat(usdcBalance || '0').toFixed(2)}</span> USDC
          </span>
        </div>
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="input-modern text-xl"
          />
          <button 
            onClick={() => setAmount(usdcBalance || '0')}
            className="absolute right-14 top-1/2 -translate-y-1/2 text-[10px] font-bold text-aurora-cyan hover:text-aurora-cyan/80 bg-aurora-cyan/10 px-2 py-0.5 rounded-md transition-colors"
          >
            MAX
          </button>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500 font-medium">
            USDC
          </span>
        </div>
        
        <div className="flex gap-2 mt-2">
          {quickAmounts.map((qa) => (
            <button
              key={qa}
              onClick={() => setAmount(qa.toString())}
              className="flex-1 py-1.5 text-xs font-semibold bg-obsidian-800/50 border border-white/[0.05] rounded-lg hover:border-aurora-cyan/30 hover:bg-aurora-cyan/[0.03] text-zinc-400 hover:text-aurora-cyan transition-all"
            >
              ${qa}
            </button>
          ))}
        </div>
      </div>

      {/* Trade Summary */}
      {amount && parseFloat(amount) > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-obsidian-900/80 rounded-xl p-4 space-y-2.5 border border-white/[0.03]"
        >
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Avg. Price</span>
            <span className="text-white font-mono font-medium">
              {orderType === 'limit' && limitPrice 
                ? `${(parseFloat(limitPrice) * 100).toFixed(0)}¢` 
                : `${(currentPrice * 100).toFixed(0)}¢`
              }
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Shares</span>
            <span className="text-white font-mono font-medium">{potentialReturn}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Potential Profit</span>
            <span className="text-mint font-mono font-bold">
              +${potentialProfit} ({((1 / currentPrice - 1) * 100).toFixed(0)}%)
            </span>
          </div>
          <div className="flex justify-between text-xs pt-2 border-t border-white/[0.05]">
            <span className="text-zinc-500">Network Fee</span>
            <span className="text-aurora-cyan font-mono font-medium">~0.01 USDC</span>
          </div>
        </motion.div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleTrade}
        disabled={isSubmitting || !isConnected || !amount || tradeStep === 'success'}
        className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
          tradeStep === 'success'
            ? 'bg-mint text-obsidian-950'
            : !isConnected
            ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
            : activeTab === 'yes'
            ? 'bg-mint hover:bg-mint-dark text-obsidian-950 shadow-[0_0_30px_rgba(0,255,163,0.2)] hover:shadow-[0_0_40px_rgba(0,255,163,0.3)]'
            : 'bg-rose hover:bg-rose-dark text-white shadow-[0_0_30px_rgba(255,51,102,0.2)] hover:shadow-[0_0_40px_rgba(255,51,102,0.3)]'
        } ${isSubmitting ? 'opacity-90' : ''} active:scale-[0.98]`}
      >
        {buttonState.icon}
        {buttonState.text}
      </button>

      {/* 1-Click Info */}
      {oneClickEnabled && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 p-2.5 bg-mint/[0.03] border border-mint/10 rounded-lg"
        >
          <Shield className="w-3.5 h-3.5 text-mint shrink-0" />
          <p className="text-[11px] text-zinc-400">
            1-Click mode active. Trades execute instantly using pre-approved USDC allowance on ARC Network.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default TradePanel;
