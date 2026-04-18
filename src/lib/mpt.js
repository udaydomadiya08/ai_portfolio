import * as math from 'mathjs';

/**
 * Modern Portfolio Theory (MPT) Engine
 * Calculates optimal asset allocation
 */

/**
 * Calculate periodic returns from price history
 * @param {Array} history 
 * @returns {Array} List of returns
 */
const calculateReturns = (history) => {
  const returns = [];
  for (let i = 1; i < history.length; i++) {
    const prev = history[i - 1].price;
    const curr = history[i].price;
    returns.push((curr - prev) / prev);
  }
  return returns;
};

/**
 * Perform MPT Optimization
 * @param {Array} assetData List of assets with history
 * @param {string} riskTolerance 'Low' | 'Medium' | 'High'
 * @returns {Object} Optimized weights and metrics
 */
export const optimizePortfolio = (assetData, riskTolerance = 'Medium') => {
  const assetReturns = assetData.map(a => calculateReturns(a.history));
  const assetNames = assetData.map(a => a.id);
  const numAssets = assetData.length;

  // 1. Calculate Mean Returns (Annualized)
  const means = assetReturns.map(r => math.mean(r) * 252);

  // 2. Calculate Covariance Matrix (Annualized)
  // covariance = E[(X - E[X])(Y - E[Y])]
  const covMatrix = [];
  for (let i = 0; i < numAssets; i++) {
    covMatrix[i] = [];
    for (let j = 0; j < numAssets; j++) {
      const cov = calculateCovariance(assetReturns[i], assetReturns[j]) * 252;
      covMatrix[i][j] = cov;
    }
  }

  // 3. Monte Carlo Simulation to find Efficient Frontier
  const numPortfolios = 2000;
  const portfolios = [];

  for (let i = 0; i < numPortfolios; i++) {
    // Generate random weights
    let weights = Array.from({ length: numAssets }, () => Math.random());
    const sum = math.sum(weights);
    weights = weights.map(w => w / sum);

    // Calculate Portfolio Return: Weights^T * Means
    const pReturn = math.multiply(weights, means);

    // Calculate Portfolio Variance: Weights^T * CovMatrix * Weights
    const pVariance = math.multiply(math.multiply(weights, covMatrix), weights);
    const pVolatility = Math.sqrt(pVariance);

    // Sharpe Ratio (assuming 0 risk-free rate for simplicity)
    const sharpe = pReturn / pVolatility;

    portfolios.push({
      weights,
      return: pReturn,
      volatility: pVolatility,
      sharpe
    });
  }

  // 4. Select portfolio based on risk tolerance
  let selected;
  if (riskTolerance === 'Low') {
    // Min Volatility
    selected = portfolios.reduce((min, p) => p.volatility < min.volatility ? p : min, portfolios[0]);
  } else if (riskTolerance === 'High') {
    // Max Return (within reasonable volatility)
    const sortedByReturn = [...portfolios].sort((a, b) => b.return - a.return);
    selected = sortedByReturn[0];
  } else {
    // Max Sharpe Ratio (Optimal)
    selected = portfolios.reduce((max, p) => p.sharpe > max.sharpe ? p : max, portfolios[0]);
  }

  // Map weights to asset names
  const allocation = {};
  assetNames.forEach((name, i) => {
    allocation[name] = selected.weights[i];
  });

  return {
    allocation,
    metrics: {
      expectedReturn: selected.return,
      volatility: selected.volatility,
      sharpeRatio: selected.sharpe
    },
    frontier: portfolios.filter((_, i) => i % 5 === 0) // Sample for charting
  };
};

function calculateCovariance(a, b) {
  const meanA = math.mean(a);
  const meanB = math.mean(b);
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += (a[i] - meanA) * (b[i] - meanB);
  }
  return sum / (a.length - 1);
}
