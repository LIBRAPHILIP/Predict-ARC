import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Loader2, ExternalLink, Wallet } from 'lucide-react';
import useAppStore from '../../store';
import useCCTP from '../../hooks/useCCTP';
import { SUPPORTED_CHAINS_FOR_DISPLAY } from '../../utils/arc-config';

const DepositModal = () => {
  const { isDepositModalOpen, setDepositModalOpen } = useAppStore();
  const { bridgeUSDC, isBridging, bridgeStep, txHash } = useCCTP();
  const [selectedChain, setSelectedChain] = useState(null);
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(0); // 0: select chain, 1: enter amount, 2: confirm, 3: bridging

  const handleClose = () => {
    setDepositModalOpen(false);
    setStep(0);
    setSelectedChain(null);
    setAmount('');
  };

  const handleBridge = async () => {
    setStep(3);
    try {
      await bridgeUSDC(selectedChain, amount);
      // Success
    } catch (error) {
      console.error(error);
    }
  };

  if (!isDepositModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md glass-card p-6 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Deposit USDC</h2>
            <button
              onClick={handleClose}
              className="p-1 rounded-lg hover:bg-arc-dark-600 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2">
            {['Chain', 'Amount', 'Confirm'].map((label, i) => (
              <React.Fragment key={label}>
                <div className={`flex items-center gap-1.5 ${i <= step ? 'text-arc-primary' : 'text-gray-600'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    i < step ? 'bg-arc-success text-white' : i === step ? 'bg-arc-primary text-white' : 'bg-arc-dark-600 text-gray-500'
                  }`}>
                    {i < step ? <Check className="w-3 h-3" /> : i + 1}
                  </div>
                  <span className="text-xs hidden sm:inline">{label}</span>
                </div>
                {i < 2 && <div className={`flex-1 h-px ${i < step ? 'bg-arc-success' : 'bg-arc-dark-600'}`} />}
              </React.Fragment>
            ))}
          </div>

          {/* Step Content */}
          <div className="min-h-[200px]">
            {step === 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-3"
              >
                <p className="text-sm text-gray-400">Select source chain to bridge USDC via Circle CCTP</p>
                <div className="space-y-2">
                  {SUPPORTED_CHAINS_FOR_DISPLAY.map((chain) => (
                    <button
                      key={chain.id}
                      onClick={() => { setSelectedChain(chain.id); setStep(1); }}
                      className="w-full flex items-center gap-3 p-4 bg-arc-dark-700 border border-white/5 rounded-xl hover:border-arc-primary/30 hover:bg-arc-dark-600 transition-all group"
                    >
                      <span className="text-2xl">{chain.icon}</span>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium text-white group-hover:text-arc-secondary">
                          {chain.name}
                        </p>
                        <p className="text-xs text-gray-500">Bridge USDC via CCTP</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-arc-primary transition-colors" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 p-3 bg-arc-dark-700 rounded-xl">
                  <span className="text-xl">
                    {SUPPORTED_CHAINS_FOR_DISPLAY.find(c => c.id === selectedChain)?.icon}
                  </span>
                  <div>
                    <p className="text-sm text-white font-medium">
                      {SUPPORTED_CHAINS_FOR_DISPLAY.find(c => c.id === selectedChain)?.name}
                    </p>
                    <p className="text-xs text-gray-500">Source Chain</p>
                  </div>
                </div>

                <div className="flex items-center justify-center py-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <ArrowRight className="w-4 h-4" />
                    <span>Circle CCTP Bridge</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-arc-dark-700 rounded-xl border border-arc-primary/20">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-arc-primary to-arc-accent flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">ARC Network</p>
                    <p className="text-xs text-gray-500">Destination</p>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Amount</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="input-field text-xl font-mono"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium">
                      USDC
                    </span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    {[100, 500, 1000, 5000].map((val) => (
                      <button
                        key={val}
                        onClick={() => setAmount(val.toString())}
                        className="flex-1 py-1.5 text-xs bg-arc-dark-700 border border-white/5 rounded-lg hover:border-arc-primary/30 text-gray-400 hover:text-white transition-all"
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-arc-dark-800 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Bridge Fee</span>
                    <span className="text-white">Free (CCTP)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Gas (Source)</span>
                    <span className="text-white">~$2-5</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">ETA</span>
                    <span className="text-white">~5-15 min</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(0)}
                    className="btn-secondary flex-1 text-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!amount || parseFloat(amount) <= 0}
                    className="btn-primary flex-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="text-center py-4">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-arc-primary/10 border border-arc-primary/20 flex items-center justify-center">
                    <ArrowRight className="w-8 h-8 text-arc-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Confirm Bridge</h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Bridge {amount} USDC from{' '}
                    {SUPPORTED_CHAINS_FOR_DISPLAY.find(c => c.id === selectedChain)?.name} to ARC Network
                  </p>
                </div>

                <div className="bg-arc-dark-800 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">From</span>
                    <span className="text-white font-medium">
                      {SUPPORTED_CHAINS_FOR_DISPLAY.find(c => c.id === selectedChain)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">To</span>
                    <span className="text-white font-medium">ARC Network</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Amount</span>
                    <span className="text-white font-bold">{amount} USDC</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Protocol</span>
                    <span className="text-arc-accent font-medium">Circle CCTP</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1 text-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleBridge}
                    className="btn-primary flex-1 text-sm"
                  >
                    Confirm Bridge
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="text-center py-6">
                  {isBridging ? (
                    <>
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-arc-primary/10 border border-arc-primary/20 flex items-center justify-center">
                        <Loader2 className="w-8 h-8 text-arc-primary animate-spin" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Bridging in Progress</h3>
                      <p className="text-sm text-gray-400 mt-2">{bridgeStep}</p>
                      {txHash && (
                        <a
                          href={`https://explorer.arc.io/tx/${txHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-arc-primary mt-3 hover:underline"
                        >
                          View Transaction <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-arc-success/10 border border-arc-success/20 flex items-center justify-center">
                        <Check className="w-8 h-8 text-arc-success" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Bridge Complete!</h3>
                      <p className="text-sm text-gray-400 mt-2">
                        {amount} USDC has been deposited to your ARC Network wallet
                      </p>
                      <button
                        onClick={handleClose}
                        className="btn-primary mt-4 text-sm"
                      >
                        Done
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DepositModal;
