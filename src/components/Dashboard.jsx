import React, { useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { motion } from 'framer-motion';
import { 
  TrendingUp, AlertTriangle, CheckCircle, BarChart3, 
  RefreshCw, Download, Cpu, PieChart as PieIcon 
} from 'lucide-react';
import { generatePDFReport } from '../lib/pdfReport';
import { getBenchmarkData } from '../lib/mockData';
import { getRecommendation } from '../lib/engine';

const COLORS = ['#6366f1', '#00d395', '#fbbf24', '#ff4c4c', '#a855f7', '#06b6d4'];

export default function Dashboard({ userData, portfolioData, onReset }) {
  const { allocation, metrics, frontier } = portfolioData;
  const [showBenchmark, setShowBenchmark] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);

  // Process data for Charting
  const allocationData = useMemo(() => {
    return Object.entries(allocation).map(([name, weight]) => ({
      name,
      value: weight * 100
    })).sort((a, b) => b.value - a.value);
  }, [allocation]);

  const frontierData = useMemo(() => {
    return frontier.map(p => ({
      x: p.volatility * 100,
      y: p.return * 100,
      z: p.sharpe
    }));
  }, [frontier]);

  // Performance simulation
  const performanceData = useMemo(() => {
    const data = [];
    let pBalance = userData.amount; // Portfolio Balance
    let bBalance = userData.amount; // Benchmark Balance
    const days = 30;
    
    // Generate static benchmark for this comparison
    const benchmarkReturns = Array.from({ length: days + 1 }, () => (0.07 / 365) + (Math.random() - 0.5) * (0.10 / Math.sqrt(365)));

    for (let i = 0; i <= days; i++) {
      const pReturn = (metrics.expectedReturn / 365) + (Math.random() - 0.5) * (metrics.volatility / Math.sqrt(365));
      pBalance *= (1 + pReturn);
      bBalance *= (1 + benchmarkReturns[i]);
      
      data.push({
        day: `Day ${i}`,
        portfolio: Math.round(pBalance),
        benchmark: Math.round(bBalance)
      });
    }
    return data;
  }, [userData.amount, metrics]);

  const handleExport = async () => {
    setIsExporting(true);
    await generatePDFReport('dashboard-root');
    setIsExporting(false);
  };

  return (
    <div className="container" style={{ padding: '40px 24px' }} id="dashboard-root">
      {/* Header */}
      <div className="flex" style={{ justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '32px' }}>Portfolio Intelligence</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Optimized for <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{userData.risk} Risk</span> • {userData.horizon} Horizon
          </p>
        </div>
        <div className="flex">
          <button className="outline flex" onClick={onReset}><RefreshCw size={18} /> New Analysis</button>
          <button 
            className="primary flex" 
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <RefreshCw className="animate-spin" size={18} /> : <Download size={18} />} 
            {isExporting ? 'Generating...' : 'Export Intelligence PDF'}
          </button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '32px' }}>
        <div className="card glass">
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Projected Annual Return</p>
          <div className="flex" style={{ alignItems: 'baseline' }}>
            <h2 style={{ fontSize: '36px', color: 'var(--primary-color)' }}>{(metrics.expectedReturn * 100).toFixed(2)}%</h2>
            <TrendingUp size={20} color="var(--primary-color)" style={{ marginLeft: '8px' }} />
          </div>
        </div>
        <div className="card glass">
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Portfolio Volatility</p>
          <h2 style={{ fontSize: '36px', color: 'var(--accent-color)' }}>{(metrics.volatility * 100).toFixed(2)}%</h2>
        </div>
        <div className="card glass">
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Sharpe Ratio (Efficiency)</p>
          <h2 style={{ fontSize: '36px' }}>{metrics.sharpeRatio.toFixed(2)}</h2>
        </div>
        <div className="card glass">
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Diversification Score</p>
          <h2 style={{ fontSize: '36px', color: '#fbbf24' }}>High</h2>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', marginBottom: '32px' }}>
        <div className="card glass">
          <div className="flex" style={{ marginBottom: '24px', justifyContent: 'space-between' }}>
            <h3 className="flex"><BarChart3 size={20} color="var(--accent-color)" /> Growth Simulation (30D)</h3>
            <div className="flex" style={{ gap: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Compare S&P 500</span>
              <button 
                onClick={() => setShowBenchmark(!showBenchmark)}
                style={{ 
                  padding: '4px 8px', fontSize: '10px', 
                  background: showBenchmark ? 'var(--accent-color)' : 'transparent',
                  border: '1px solid var(--border-color)'
                }}
              >
                {showBenchmark ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#23232a" vertical={false} />
                <XAxis dataKey="day" hide />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent-color)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="portfolio" 
                  name="AI Optimized"
                  stroke="var(--accent-color)" 
                  strokeWidth={3} 
                  dot={false}
                  animationDuration={2000}
                />
                {showBenchmark && (
                  <Line 
                    type="monotone" 
                    dataKey="benchmark" 
                    name="S&P 500 Benchmark"
                    stroke="var(--text-secondary)" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card glass">
          <h3 className="flex" style={{ marginBottom: '24px' }}><PieIcon size={20} color="var(--primary-color)" /> Asset Weighting</h3>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={allocationData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid" style={{ gap: '8px', marginTop: '16px' }}>
            {allocationData.map((item, i) => (
              <div key={item.name} className="flex" style={{ justifyContent: 'space-between', fontSize: '14px' }}>
                <span className="flex">
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[i % COLORS.length] }}></div>
                  {item.name}
                </span>
                <span style={{ fontWeight: '600' }}>{item.value.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Optimization & AI */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card glass">
          <h3 style={{ marginBottom: '24px' }}>Efficient Frontier (Risk vs Return)</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid stroke="#23232a" />
                <XAxis type="number" dataKey="x" name="Volatility" unit="%" stroke="var(--text-secondary)" />
                <YAxis type="number" dataKey="y" name="Return" unit="%" stroke="var(--text-secondary)" />
                <ZAxis type="number" dataKey="z" range={[50, 400]} name="Sharpe" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Portfolios" data={frontierData} fill="var(--text-secondary)" opacity={0.3} />
                <Scatter name="Selected" data={[{ x: metrics.volatility * 100, y: metrics.expectedReturn * 100 }]} fill="var(--primary-color)" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '16px', textAlign: 'center' }}>
            Green dot represents your mathematically optimal allocation for {userData.risk} risk.
          </p>
        </div>

        <div className="card glass">
          <h3 className="flex" style={{ marginBottom: '24px' }}><Cpu size={20} color="var(--primary-color)" /> AI Intelligence Engine</h3>
          <div className="grid" style={{ gap: '16px' }}>
            {Object.keys(allocation).map(assetId => {
              // Get actual asset history for rec engine
              const assetHistory = portfolioData.rawAssetData.find(a => a.id === assetId).history;
              const rec = getRecommendation(assetHistory);
              
              return (
                <div key={assetId} className="flex" style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '12px', justifyContent: 'space-between' }}>
                  <div className="flex">
                    <div style={{ fontWeight: '700', width: '60px' }}>{assetId}</div>
                    <span className={`badge ${rec.action.toLowerCase()}`}>{rec.action}</span>
                  </div>
                  <div className="flex" style={{ gap: '24px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>AI Confidence</p>
                      <p style={{ fontWeight: '600' }}>{(rec.score * 100).toFixed(0)}%</p>
                    </div>
                    {rec.action === 'BUY' ? <CheckCircle size={20} color="var(--primary-color)" /> : rec.action === 'SELL' ? <AlertTriangle size={20} color="var(--secondary-color)" /> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
