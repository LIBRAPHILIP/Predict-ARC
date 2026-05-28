import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, Shield, Clock, Users, Gavel,
  ChevronRight, ArrowUpRight, Info, CheckCircle2,
  XCircle, Scale, DollarSign, Flame, Zap
} from 'lucide-react';
import { formatCompact, formatTimeAgo } from '../../utils/helpers';

// Mock dispute data
const MOCK_DISPUTES = [
  {
    id: 'DSP-001',
    marketId: 3,
    marketQuestion: 'Will the US Federal Reserve cut rates below 3% in 2025?',
    originalOutcome: 'Yes',
    disputedBy: '0x7a2f...91bc',
    stakeAmount: 5000,
    totalStakedYes: 12500,
    totalStakedNo: 8200,
    round: 2,
    maxRounds: 3,
    status: 'active', // active, resolved, escalated
    deadline: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days
    jurors: 7,
    requiredJurors: 9,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    description: 'The FOMC meeting on March 19 resulted in a rate of 3.25%, not below 3.00%. The oracle incorrectly resolved this as "Yes" based on futures market pricing rather than the actual rate decision.',
    evidence: [
      { type: 'link', url: 'https://federalreserve.gov/...', label: 'FOMC Statement - March 2025' },
      { type: 'link', url: 'https://reuters.com/...', label: 'Reuters: Fed holds rates at 3.25%' },
    ],
    history: [
      { action: 'Market resolved as "Yes"', time: '3 days ago', by: 'Oracle' },
      { action: 'Dispute initiated', time: '2 days ago', by: '0x7a2f...91bc', stake: 5000 },
      { action: 'Counter-stake added', time: '1 day ago', by: '0x3b1c...82ef', stake: 3200 },
      { action: 'Round 2 started', time: '18 hours ago', by: 'System' },
    ],
  },
  {
    id: 'DSP-002',
    marketId: 7,
    marketQuestion: 'Will SpaceX successfully land humans on Mars before 2030?',
    originalOutcome: 'No',
    disputedBy: '0x9f4a...11dd',
    stakeAmount: 2000,
    totalStakedYes: 3500,
    totalStakedNo: 15000,
    round: 1,
    maxRounds: 3,
    status: 'active',
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    jurors: 3,
    requiredJurors: 5,
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
    description: 'Resolution criteria states "at least one human on the surface". SpaceX\'s Starship completed a test flight but did not carry humans. Oracle resolution is correct.',
    evidence: [],
    history: [
      { action: 'Market resolved as "No"', time: '2 days ago', by: 'Oracle' },
      { action: 'Dispute initiated', time: '12 hours ago', by: '0x9f4a...11dd', stake: 2000 },
    ],
  },
];

const DisputeResolution = () => {
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [stakeSide, setStakeSide] = useState(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const [isStaking, setIsStaking] = useState(false);

  const handleStake = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) return;
    
    setIsStaking(true);
    // Simulate staking transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsStaking(false);
    setStakeAmount('');
    setStakeSide(null);
  };

  const getTimeLeft = (deadline) => {
    const diff = new Date(deadline).getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    if (days > 0) return `${days}d ${hours % 24}h`;
    return `${hours}h ${Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))}m`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-white tracking-tight flex items-center gap-3">
            <Scale className="w-8 h-8 text-aurora-violet" />
            Dispute Court
          </h1>
          <p className="text-zinc-500 mt-1 text-sm">
            Challenge oracle outcomes by staking USDC. The community decides.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose" />
            <span className="text-sm font-bold text-white">2</span>
            <span className="text-xs text-zinc-500">Active Disputes</span>
          </div>
          <div className="glass-card px-4 py-2 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-mint" />
            <span className="text-sm font-bold text-white">$39.2K</span>
            <span className="text-xs text-zinc-500">Total Staked</span>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="glass-card p-5 border-aurora-violet/10">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-aurora-violet/10">
            <Info className="w-4 h-4 text-aurora-violet" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white mb-1">How Dispute Resolution Works</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              {[
                { step: '1', title: 'Challenge', desc: 'Stake USDC to dispute an oracle outcome you believe is wrong' },
                { step: '2', title: 'Community Vote', desc: 'Jurors are selected to review evidence and cast votes' },
                { step: '3', title: 'Resolution', desc: 'Winning side splits the losing side\'s stake as reward' },
              ].map((item) => (
                <div key={item.step} className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-aurora-violet/20 text-aurora-violet flex items-center justify-center text-xs font-bold shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{item.title}</p>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active Disputes */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Active Disputes</h2>
        
        <div className="space-y-3">
          {MOCK_DISPUTES.map((dispute, index) => (
            <motion.div
              key={dispute.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="glass-card overflow-hidden cursor-pointer group hover:border-aurora-violet/20 transition-all"
                onClick={() => setSelectedDispute(selectedDispute?.id === dispute.id ? null : dispute)}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-rose/10 text-rose border border-rose/20 rounded-md">
                          Disputed
                        </span>
                        <span className="text-[11px] text-zinc-600 font-mono">{dispute.id}</span>
                        <span className="text-zinc-700">•</span>
                        <span className="text-[11px] text-zinc-500">Round {dispute.round}/{dispute.maxRounds}</span>
                      </div>
                      
                      <h3 className="text-base font-bold text-white group-hover:text-aurora-violet transition-colors line-clamp-1">
                        {dispute.marketQuestion}
                      </h3>
                      
                      <p className="text-xs text-zinc-500 mt-1">
                        Original outcome: <span className="font-bold text-zinc-300">{dispute.originalOutcome}</span>
                        {' '}• Disputed by <span className="font-mono text-zinc-400">{dispute.disputedBy}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 text-xs text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-lg">
                        <Clock className="w-3 h-3" />
                        <span className="font-bold font-mono">{getTimeLeft(dispute.deadline)}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-zinc-600 transition-transform ${
                        selectedDispute?.id === dispute.id ? 'rotate-90' : ''
                      }`} />
                    </div>
                  </div>

                  {/* Staking Progress */}
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-mint font-bold">Support Dispute: ${formatCompact(dispute.totalStakedYes)}</span>
                        <span className="text-rose font-bold">Support Oracle: ${formatCompact(dispute.totalStakedNo)}</span>
                      </div>
                      <div className="h-2 bg-obsidian-900 rounded-full overflow-hidden flex">
                        <div 
                          className="h-full bg-mint rounded-l-full"
                          style={{ width: `${(dispute.totalStakedYes / (dispute.totalStakedYes + dispute.totalStakedNo)) * 100}%` }}
                        />
                        <div 
                          className="h-full bg-rose rounded-r-full"
                          style={{ width: `${(dispute.totalStakedNo / (dispute.totalStakedYes + dispute.totalStakedNo)) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                      <Users className="w-3 h-3" />
                      <span>{dispute.jurors}/{dispute.requiredJurors} jurors</span>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {selectedDispute?.id === dispute.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.05] p-5 space-y-5 bg-obsidian-900/30">
                        {/* Description */}
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Dispute Argument</h4>
                          <p className="text-sm text-zinc-300 leading-relaxed">{dispute.description}</p>
                        </div>

                        {/* Evidence */}
                        {dispute.evidence.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Evidence</h4>
                            <div className="space-y-1.5">
                              {dispute.evidence.map((ev, i) => (
                                <a 
                                  key={i}
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-sm text-aurora-cyan hover:text-aurora-cyan/80 transition-colors"
                                >
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                  {ev.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Timeline */}
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Timeline</h4>
                          <div className="space-y-3">
                            {dispute.history.map((event, i) => (
                              <div key={i} className="flex gap-3">
                                <div className="flex flex-col items-center">
                                  <div className={`w-2.5 h-2.5 rounded-full ${
                                    i === 0 ? 'bg-zinc-600' : i === dispute.history.length - 1 ? 'bg-aurora-violet' : 'bg-zinc-700'
                                  }`} />
                                  {i < dispute.history.length - 1 && (
                                    <div className="w-px h-full bg-white/[0.05] min-h-[20px]" />
                                  )}
                                </div>
                                <div className="pb-3">
                                  <p className="text-sm text-white font-medium">{event.action}</p>
                                  <p className="text-[11px] text-zinc-500">
                                    {event.by} {event.stake && `• Staked $${event.stake.toLocaleString()}`} • {event.time}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Stake to Participate */}
                        <div className="bg-obsidian-800/50 rounded-xl p-4 border border-white/[0.05]">
                          <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                            <Gavel className="w-4 h-4 text-aurora-violet" />
                            Take a Side
                          </h4>
                          
                          <div className="flex gap-2 mb-3">
                            <button
                              onClick={(e) => { e.stopPropagation(); setStakeSide('dispute'); }}
                              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                                stakeSide === 'dispute'
                                  ? 'bg-mint/20 text-mint border-2 border-mint/50'
                                  : 'bg-obsidian-700 text-zinc-400 border border-white/[0.05] hover:border-mint/20'
                              }`}
                            >
                              <XCircle className="w-4 h-4" />
                              Support Dispute
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setStakeSide('oracle'); }}
                              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                                stakeSide === 'oracle'
                                  ? 'bg-rose/20 text-rose border-2 border-rose/50'
                                  : 'bg-obsidian-700 text-zinc-400 border border-white/[0.05] hover:border-rose/20'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              Support Oracle
                            </button>
                          </div>

                          {stakeSide && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="space-y-3"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="relative">
                                <input
                                  type="number"
                                  value={stakeAmount}
                                  onChange={(e) => setStakeAmount(e.target.value)}
                                  placeholder="Minimum stake: 100 USDC"
                                  className="input-modern"
                                />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">USDC</span>
                              </div>
                              
                              <div className="flex items-center gap-2 p-2 bg-amber-500/5 border border-amber-500/10 rounded-lg">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                <p className="text-[11px] text-zinc-400">
                                  If your side loses, your stake will be distributed to the winning side.
                                </p>
                              </div>

                              <button
                                onClick={(e) => { e.stopPropagation(); handleStake(); }}
                                disabled={isStaking || !stakeAmount}
                                className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                                  stakeSide === 'dispute'
                                    ? 'bg-mint text-obsidian-950 hover:bg-mint-dark'
                                    : 'bg-rose text-white hover:bg-rose-dark'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                              >
                                {isStaking ? (
                                  <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                                ) : (
                                  <Shield className="w-4 h-4" />
                                )}
                                Stake {stakeAmount || '0'} USDC
                              </button>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Juror CTA */}
      <div className="glass-card p-6 border-aurora-cyan/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-aurora-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative flex items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Become a Juror</h3>
            <p className="text-sm text-zinc-400 max-w-lg">
              Stake USDC to join the juror pool. Review disputes, cast votes, and earn rewards for correct decisions.
            </p>
          </div>
          <button className="btn-primary whitespace-nowrap flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Apply as Juror
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisputeResolution;
