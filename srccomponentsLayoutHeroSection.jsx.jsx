import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.05]">
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60 animate-aurora" style={{ backgroundSize: '200% 200%' }} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint"></span>
            </span>
            <span className="text-xs font-semibold text-zinc-300 tracking-wide">Live on ARC Testnet • USDC Gas</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-white leading-[0.9] mb-6">
            Predict the future.
            <br />
            <span className="bg-clip-text text-transparent bg-holo-border animate-aurora" style={{ backgroundSize: '200% auto' }}>
              Own the outcome.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-zinc-400 max-w-xl mb-8 leading-relaxed">
            The premier prediction market built on ARC Network. Trade on global events with lightning-fast execution and zero-friction USDC gas fees.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="/markets" className="btn-primary flex items-center gap-2 text-base">
              Explore Markets <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="btn-ghost flex items-center gap-2 text-base">
              <Zap className="w-4 h-4 text-aurora-cyan" />
              How it works
            </button>
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/[0.05]">
            <div className="flex items-center gap-2 text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-mint" />
              <span className="text-sm font-medium">Secured by ARC PoS</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-500">
              <Zap className="w-4 h-4 text-aurora-cyan" />
              <span className="text-sm font-medium">2-Second Finality</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-sm font-mono font-bold text-white">$12.4M</span>
              <span className="text-sm font-medium">Total Volume</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
