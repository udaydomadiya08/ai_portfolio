/**
 * AI Decision Engine
 * Generates technical recommendations based on price patterns
 */

/**
 * Generates recommendation for an asset
 * @param {Array} history 
 * @returns {Object} { action: 'BUY'|'SELL'|'HOLD', score: 0-1 }
 */
export const getRecommendation = (history) => {
  if (history.length < 50) return { action: 'HOLD', score: 0.5 };

  const recent = history.slice(-50);
  const prices = recent.map(h => h.price);
  const currentPrice = prices[prices.length - 1];

  // 1. Simple Moving Averages
  const ma20 = getMA(prices, 20);
  const ma50 = getMA(prices, 50);

  // 2. Momentum (Price relative to 20 days ago)
  const momentum = (currentPrice - prices[prices.length - 20]) / prices[prices.length - 20];

  // 3. Volatility (Standard Deviation of last 20 days)
  const volatility = getStdDev(prices.slice(-20));

  let action = 'HOLD';
  let score = 0.5;

  // Rule 1: MA Crossover
  if (ma20 > ma50 && currentPrice > ma20) {
    action = 'BUY';
    score = 0.8;
  } else if (ma20 < ma50 && currentPrice < ma20) {
    action = 'SELL';
    score = 0.8;
  }

  // Rule 2: Exceptionally high momentum
  if (momentum > 0.1) {
    score += 0.1;
  } else if (momentum < -0.1) {
    score += 0.1; // Strengthening the SELL conviction
  }

  return {
    action,
    score: Math.min(1, Math.max(0, score)),
    indicators: { ma20, ma50, momentum, volatility }
  };
};

function getMA(prices, period) {
  const slice = prices.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

function getStdDev(prices) {
  const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
  const squareDiffs = prices.map(p => Math.pow(p - mean, 2));
  return Math.sqrt(squareDiffs.reduce((a, b) => a + b, 0) / prices.length);
}
