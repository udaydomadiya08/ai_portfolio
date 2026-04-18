/**
 * Mock Data Engine for AI Portfolio System
 * Generates realistic-looking historical financial data
 */

const ASSETS = [
  { id: 'AAPL', name: 'Apple Inc.', type: 'Stock', volatility: 0.15, drift: 0.08 },
  { id: 'TSLA', name: 'Tesla, Inc.', type: 'Stock', volatility: 0.35, drift: 0.12 },
  { id: 'BTC', name: 'Bitcoin', type: 'Crypto', volatility: 0.50, drift: 0.20 },
  { id: 'ETH', name: 'Ethereum', type: 'Crypto', volatility: 0.45, drift: 0.15 },
  { id: 'SPY', name: 'S&P 500 ETF', type: 'ETF', volatility: 0.10, drift: 0.07 },
  { id: 'GLD', name: 'SPDR Gold Trust', type: 'ETF', volatility: 0.08, drift: 0.04 },
];

/**
 * Generates a historical price series for an asset
 * @param {Object} asset 
 * @param {number} days 
 * @returns {Array} List of {date, price}
 */
export const generateHistory = (asset, days = 365) => {
  let prices = [];
  let currentPrice = asset.type === 'Crypto' ? (asset.id === 'BTC' ? 65000 : 3500) : (asset.id === 'SPY' ? 500 : 180);
  
  const now = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Geometric Brownian Motion (simplified)
    const dailyDrift = asset.drift / 252;
    const dailyVol = asset.volatility / Math.sqrt(252);
    const change = currentPrice * (dailyDrift + dailyVol * (Math.random() * 2 - 1));
    
    currentPrice += change;
    
    prices.push({
      date: date.toISOString().split('T')[0],
      price: Math.max(0.01, currentPrice),
      assetId: asset.id
    });
  }
  
  return prices;
};

export const getAllAssetData = (days = 365) => {
  return ASSETS.map(asset => ({
    ...asset,
    history: generateHistory(asset, days)
  }));
};

export const getBenchmarkData = (days = 365) => {
  const spy = ASSETS.find(a => a.id === 'SPY');
  return generateHistory(spy, days);
};

export const getAssets = () => ASSETS;
