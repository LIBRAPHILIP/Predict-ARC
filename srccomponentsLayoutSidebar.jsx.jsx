// ... inside the Sidebar return statement
<div className="glass-card p-4 space-y-3">
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-arc-primary to-arc-accent flex items-center justify-center">
      <Cpu className="w-4 h-4 text-white" />
    </div>
    <div>
      <p className="text-sm font-semibold">ARC Testnet</p>
      <p className="text-xs text-arc-success flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-arc-success animate-pulse" />
        Connected
      </p>
    </div>
  </div>
  <div className="grid grid-cols-2 gap-2 text-xs">
    <div className="bg-arc-dark-800 rounded-lg p-2">
      <p className="text-gray-500">Block Time</p>
      <p className="font-mono text-white">~2s</p>
    </div>
    <div className="bg-arc-dark-800 rounded-lg p-2">
      <p className="text-gray-500">Gas Token</p>
      <p className="font-mono text-arc-accent font-bold">USDC</p>
    </div>
  </div>
  <a 
    href="http://testnet.arcscan.app" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-1 text-xs text-arc-primary hover:text-arc-secondary transition-colors pt-1"
  >
    View Arcscan Explorer <ExternalLink className="w-3 h-3" />
  </a>
</div>
// ... (Make sure to import ExternalLink from lucide-react at the top)
