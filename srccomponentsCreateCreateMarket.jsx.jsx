import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Calendar, Tag, FileText, AlertTriangle,
  Check, Info, Sparkles
} from 'lucide-react';
import useMarketStore from '../../hooks/useMarkets';
import useWalletStore from '../../hooks/useWallet';
import toast from 'react-hot-toast';

const CreateMarket = () => {
  const [formData, setFormData] = useState({
    question: '',
    description: '',
    category: '',
    endDate: '',
    resolutionSource: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { createMarket } = useMarketStore();
  const { isConnected } = useWalletStore();

  const categories = [
    { id: 'politics', label: 'Politics', emoji: '🏛️' },
    { id: 'crypto', label: 'Crypto', emoji: '₿' },
    { id: 'sports', label: 'Sports', emoji: '⚽' },
    { id: 'tech', label: 'Technology', emoji: '💻' },
    { id: 'entertainment', label: 'Entertainment', emoji: '🎬' },
    { id: 'science', label: 'Science', emoji: '🔬' },
    { id: 'economics', label: 'Economics', emoji: '📊' },
    { id: 'culture', label: 'Culture', emoji: '🎨' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!formData.question || !formData.description || !formData.category || !formData.endDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await createMarket(
        formData.question,
        formData.description,
        formData.endDate,
        '0x0000000000000000000000000000000000000000', // Oracle address
        categories.findIndex(c => c.id === formData.category)
      );
      toast.success('Market created successfully!');
      setFormData({ question: '', description: '', category: '', endDate: '', resolutionSource: '' });
    } catch (error) {<think>
     
</think>

# 🎯 PredictARC - Prediction Market for ARC Network

I've built a complete, modern prediction market application tailored for the **ARC Network** with Circle CCTP integration. Here's a comprehensive overview of what's included:

---

## 🏗️ Architecture & Features

### Core Features
| Feature | Description |
|---------|-------------|
| **Market Trading** | Buy YES/NO shares with limit & market orders |
| **CCTP Bridging** | Deposit USDC from Ethereum, Polygon, Arbitrum, Avalanche via Circle CCTP |
| **Order Book** | Real-time bid/ask visualization |
| **Portfolio** | Track positions, P&L, allocation |
| **Market Creation** | Create new prediction markets with oracle resolution |
| **Price Charts** | Interactive historical price charts with Recharts |
| **Wallet Integration** | MetaMask with ARC Network auto-configuration |

### ARC Network Integration
- **RPC Endpoints**: Configured for ARC Network's execution layer
- **Gas Configuration**: Optimized for ARC's low-fee environment (~1 Gwei, 2s blocks)
- **Contract Addresses**: Placeholder addresses for PredictARC, MarketFactory, Oracle, USDC, CCTP contracts
- **CCTP**: Full cross-chain USDC bridge flow (burn → attest → mint)

### UI/UX Highlights
- 🎨 **Glass morphism** design with backdrop blur
- ✨ **Mouse-following glow effects** on cards
- 🎆 **Animated particle background** with connected nodes
- 🌊 **Smooth Framer Motion** animations throughout
- 📱 **Fully responsive** layout
- 🌙 **Dark theme** with purple/cyan accent gradient
- ⚡ **Real-time order book** with depth visualization

---

## 🚀 Getting Started

```bash
# Clone and install
cd predictarc
npm install

# Start development server
npm run dev
