import { create } from 'zustand';
import { ethers } from 'ethers';
import { PREDICT_ARC_ABI, USDC_ABI } from '../contracts/abis';
import { CONTRACT_ADDRESSES } from '../utils/arc-config';
import useWalletStore from './useWallet';

// Mock market data for development (replace with actual contract calls)
const MOCK_MARKETS = [
  {
    id: 1,
    question: 'Will Bitcoin reach $150,000 by end of 2025?',
    description: 'This market resolves to "Yes" if the price of Bitcoin (BTC) reaches or exceeds $150,000 USD at any point before December 31, 2025, 23:59 UTC.',
    category: 'crypto',
    imageUrl: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400',
    endDate: '2025-12-31T23:59:00Z',
    startDate: '2024-01-01T00:00:00Z',
    yesPrice: 0.34,
    noPrice: 0.66,
    totalVolume: 2450000,
    totalLiquidity: 890000,
    totalYesShares: 340000,
    totalNoShares: 660000,
    traders: 4521,
    resolved: false,
    outcome: null,
    creator: '0x1234...5678',
    oracle: '0xabcd...ef01',
    priceHistory: [
      { time: '2024-01', price: 0.25 },
      { time: '2024-03', price: 0.28 },
      { time: '2024-05', price: 0.32 },
      { time: '2024-07', price: 0.30 },
      { time: '2024-09', price: 0.35 },
      { time: '2024-11', price: 0.34 },
    ],
    orderBook: {
      bids: [
        { price: 0.33, size: 5000, total: 5000 },
        { price: 0.32, size: 12000, total: 17000 },
        { price: 0.31, size: 8000, total: 25000 },
        { price: 0.30, size: 20000, total: 45000 },
        { price: 0.29, size: 15000, total: 60000 },
      ],
      asks: [
        { price: 0.35, size: 4000, total: 4000 },
        { price: 0.36, size: 10000, total: 14000 },
        { price: 0.37, size: 7000, total: 21000 },
        { price: 0.38, size: 18000, total: 39000 },
        { price: 0.39, size: 12000, total: 51000 },
      ],
    },
    comments: 234,
  },
  {
    id: 2,
    question: 'Will AI achieve AGI capabilities before 2027?',
    description: 'Resolves to "Yes" if any AI system demonstrates generally accepted Artificial General Intelligence capabilities as verified by a panel of at least 5 leading AI researchers.',
    category: 'tech',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
    endDate: '2027-01-01T00:00:00Z',
    startDate: '2024-06-01T00:00:00Z',
    yesPrice: 0.18,
    noPrice: 0.82,
    totalVolume: 1870000,
    totalLiquidity: 650000,
    totalYesShares: 180000,
    totalNoShares: 820000,
    traders: 3210,
    resolved: false,
    outcome: null,
    creator: '0x2345...6789',
    oracle: '0xbcde...f012',
    priceHistory: [
      { time: '2024-06', price: 0.12 },
      { time: '2024-07', price: 0.15 },
      { time: '2024-08', price: 0.14 },
      { time: '2024-09', price: 0.17 },
      { time: '2024-10', price: 0.19 },
      { time: '2024-11', price: 0.18 },
    ],
    orderBook: {
      bids: [
        { price: 0.17, size: 8000, total: 8000 },
        { price: 0.16, size: 15000, total: 23000 },
        { price: 0.15, size: 10000, total: 33000 },
        { price: 0.14, size: 25000, total: 58000 },
        { price: 0.13, size: 20000, total: 78000 },
      ],
      asks: [
        { price: 0.19, size: 6000, total: 6000 },
        { price: 0.20, size: 12000, total: 18000 },
        { price: 0.21, size: 8000, total: 26000 },
        { price: 0.22, size: 20000, total: 46000 },
        { price: 0.23, size: 15000, total: 61000 },
      ],
    },
    comments: 567,
  },
  {
    id: 3,
    question: 'Will the US Federal Reserve cut rates below 3% in 2025?',
    description: 'This market resolves to "Yes" if the Federal Funds Rate target upper bound falls below 3.00% at any scheduled or emergency FOMC meeting in 2025.',
    category: 'economics',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400',
    endDate: '2025-12-31T23:59:00Z',
    startDate: '2024-09-01T00:00:00Z',
    yesPrice: 0.56,
    noPrice: 0.44,
    totalVolume: 3200000,
    totalLiquidity: 1100000,
    totalYesShares: 560000,
    totalNoShares: 440000,
    traders: 5678,
    resolved: false,
    outcome: null,
    creator: '0x3456...7890',
    oracle: '0xcdef...0123',
    priceHistory: [
      { time: '2024-09', price: 0.45 },
      { time: '2024-10', price: 0.48 },
      { time: '2024-11', price: 0.52 },
      { time: '2024-12', price: 0.55 },
      { time: '2025-01', price: 0.56 },
    ],
    orderBook: {
      bids: [
        { price: 0.55, size: 10000, total: 10000 },
        { price: 0.54, size: 20000, total: 30000 },
        { price: 0.53, size: 15000, total: 45000 },
        { price: 0.52, size: 30000, total: 75000 },
        { price: 0.51, size: 25000, total: 100000 },
      ],
      asks: [
        { price: 0.57, size: 8000, total: 8000 },
        { price: 0.58, size: 18000, total: 26000 },
        { price: 0.59, size: 12000, total: 38000 },
        { price: 0.60, size: 25000, total: 63000 },
        { price: 0.61, size: 20000, total: 83000 },
      ],
    },
    comments: 892,
  },
  {
    id: 4,
    question: 'Will Ethereum flip Bitcoin in market cap by 2026?',
    description: 'Resolves to "Yes" if the total market capitalization of Ethereum (ETH) exceeds that of Bitcoin (BTC) for at least 7 consecutive days before December 31, 2026.',
    category: 'crypto',
    imageUrl: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=400',
    endDate: '2026-12-31T23:59:00Z',
    startDate: '2024-01-15T00:00:00Z',
    yesPrice: 0.12,
    noPrice: 0.88,
    totalVolume: 1560000,
    totalLiquidity: 420000,
    totalYesShares: 120000,
    totalNoShares: 880000,
    traders: 2890,
    resolved: false,
    outcome: null,
    creator: '0x4567...8901',
    oracle: '0xdef0...1234',
    priceHistory: [
      { time: '2024-01', price: 0.08 },
      { time: '2024-04', price: 0.10 },
      { time: '2024-07', price: 0.11 },
      { time: '2024-10', price: 0.13 },
      { time: '2025-01', price: 0.12 },
    ],
    orderBook: {
      bids: [
        { price: 0.11, size: 12000, total: 12000 },
        { price: 0.10, size: 20000, total: 32000 },
        { price: 0.09, size: 15000, total: 47000 },
        { price: 0.08, size: 30000, total: 77000 },
        { price: 0.07, size: 25000, total: 102000 },
      ],
      asks: [
        { price: 0.13, size: 8000, total: 8000 },
        { price: 0.14, size: 15000, total: 23000 },
        { price: 0.15, size: 10000, total: 33000 },
        { price: 0.16, size: 22000, total: 55000 },
        { price: 0.17, size: 18000, total: 73000 },
      ],
    },
    comments: 445,
  },
  {
    id: 5,
    question: 'Will SpaceX successfully land humans on Mars before 2030?',
    description: 'This market resolves to "Yes" if SpaceX successfully lands at least one human on the surface of Mars and they survive for at least 24 hours before January 1, 2030.',
    category: 'science',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400',
    endDate: '2030-01-01T00:00:00Z',
    startDate: '2024-03-01T00:00:00Z',
    yesPrice: 0.08,
    noPrice: 0.92,
    totalVolume: 980000,
    totalLiquidity: 340000,
    totalYesShares: 80000,
    totalNoShares: 920000,
    traders: 1890,
    resolved: false,
    outcome: null,
    creator: '0x5678...9012',
    oracle: '0xef01...2345',
    priceHistory: [
      { time: '2024-03', price: 0.05 },
      { time: '2024-05', price: 0.06 },
      { time: '2024-07', price: 0.07 },
      { time: '2024-09', price: 0.08 },
      { time: '2024-11', price: 0.08 },
    ],
    orderBook: {
      bids: [
        { price: 0.07, size: 15000, total: 15000 },
        { price: 0.06, size: 25000, total: 40000 },
        { price: 0.05, size: 20000, total: 60000 },
        { price: 0.04, size: 35000, total: 95000 },
        { price: 0.03, size: 30000, total: 125000 },
      ],
      asks: [
        { price: 0.09, size: 10000, total: 10000 },
        { price: 0.10, size: 18000, total: 28000 },
        { price: 0.11, size: 12000, total: 40000 },
        { price: 0.12, size: 25000, total: 65000 },
        { price: 0.13, size: 20000, total: 85000 },
      ],
    },
    comments: 312,
  },
  {
    id: 6,
    question: 'Will a new pandemic be declared by WHO in 2025?',
    description: 'Resolves to "Yes" if the World Health Organization officially declares a new pandemic (distinct from COVID-19) at any point during 2025.',
    category: 'science',
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400',
    endDate: '2025-12-31T23:59:00Z',
    startDate: '2024-10-01T00:00:00Z',
    yesPrice: 0.06,
    noPrice: 0.94,
    totalVolume: 750000,
    totalLiquidity: 280000,
    totalYesShares: 60000,
    totalNoShares: 940000,
    traders: 1456,
    resolved: false,
    outcome: null,
    creator: '0x6789...0123',
    oracle: '0xf012...3456',
    priceHistory: [
      { time: '2024-10', price: 0.08 },
      { time: '2024-11', price: 0.07 },
      { time: '2024-12', price: 0.06 },
    ],
    orderBook: {
      bids: [
        { price: 0.05, size: 20000, total: 20000 },
        { price: 0.04, size: 30000, total: 50000 },
        { price: 0.03, size: 25000, total: 75000 },
      ],
      asks: [
        { price: 0.07, size: 15000, total: 15000 },
        { price: 0.08, size: 22000, total: 37000 },
        { price: 0.09, size: 18000, total: 55000 },
      ],
    },
    comments: 189,
  },
];

const useMarketStore = create((set, get) => ({
  markets: MOCK_MARKETS,
  selectedMarket: null,
  isLoading: false,
  filter: 'all',
  sortBy: 'volume',
  searchQuery: '',

  // Actions
  setFilter: (filter) => set({ filter }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  getFilteredMarkets: () => {
    const { markets, filter, sortBy, searchQuery } = get();
    let filtered = [...markets];

    // Apply category filter
    if (filter !== 'all') {
      filtered = filtered.filter(m => m.category === filter);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m => 
        m.question.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'volume':
        filtered.sort((a, b) => b.totalVolume - a.totalVolume);
        break;
      case 'liquidity':
        filtered.sort((a, b) => b.totalLiquidity - a.totalLiquidity);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
        break;
      case 'ending':
        filtered.sort((a, b) => new Date(a.endDate) - new Date(b.endDate));
        break;
      case 'probability':
        filtered.sort((a, b) => b.yesPrice - a.yesPrice);
        break;
      default:
        break;
    }

    return filtered;
  },

  selectMarket: async (marketId) => {
    set({ isLoading: true });
    // In production, fetch from contract
    const market = get().markets.find(m => m.id === marketId);
    set({ selectedMarket: market, isLoading: false });
    return market;
  },

  // Contract interactions
  buyShares: async (marketId, outcome, amount, maxPrice) => {
    const { signer } = useWalletStore.getState();
    if (!signer) throw new Error('Wallet not connected');

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.predictARC,
      PREDICT_ARC_ABI,
      signer
    );

    const tx = await contract.buyShares(
      marketId,
      outcome,
      ethers.parseUnits(amount.toString(), 6), // USDC has 6 decimals
      ethers.parseUnits(maxPrice.toString(), 18)
    );

    await tx.wait();
    return tx;
  },

  sellShares: async (marketId, outcome, shares) => {
    const { signer } = useWalletStore.getState();
    if (!signer) throw new Error('Wallet not connected');

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.predictARC,
      PREDICT_ARC_ABI,
      signer
    );

    const tx = await contract.sellShares(
      marketId,
      outcome,
      ethers.parseUnits(shares.toString(), 6)
    );

    await tx.wait();
    return tx;
  },

  createMarket: async (question, description, endDate, oracle, category) => {
    const { signer } = useWalletStore.getState();
    if (!signer) throw new Error('Wallet not connected');

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.predictARC,
      PREDICT_ARC_ABI,
      signer
    );

    const tx = await contract.createMarket(
      question,
      description,
      Math.floor(new Date(endDate).getTime() / 1000),
      oracle,
      category
    );

    const receipt = await tx.wait();
    return receipt;
  },

  placeOrder: async (marketId, outcome, price, amount, orderType) => {
    const { signer } = useWalletStore.getState();
    if (!signer) throw new Error('Wallet not connected');

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.predictARC,
      PREDICT_ARC_ABI,
      signer
    );

    const tx = await contract.placeOrder(
      marketId,
      outcome,
      ethers.parseUnits(price.toString(), 18),
      ethers.parseUnits(amount.toString(), 6),
      orderType
    );

    await tx.wait();
    return tx;
  },

  cancelOrder: async (orderId) => {
    const { signer } = useWalletStore.getState();
    if (!signer) throw new Error('Wallet not connected');

    const contract = new ethers.Contract(
      CONTRACT_ADDRESSES.predictARC,
      PREDICT_ARC_ABI,
      signer
    );

    const tx = await contract.cancelOrder(orderId);
    await tx.wait();
    return tx;
  },
}));

export default useMarketStore;
