import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, Zap, ArrowRight, Wallet, Target } from 'lucide-react';

export default function Onboarding({ onComplete }) {
  const [formData, setFormData] = useState({
    amount: 10000,
    risk: 'Medium',
    horizon: '3-10 Years',
    assets: ['Stocks', 'Crypto', 'ETFs']
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleAsset = (asset) => {
    setFormData(prev => ({
      ...prev,
      assets: prev.assets.includes(asset) 
        ? prev.assets.filter(a => a !== asset)
        : [...prev.assets, asset]
    }));
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card glass"
        style={{ maxWidth: '500px', width: '100%', padding: '40px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="flex" style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <div style={{ background: 'var(--accent-glow)', padding: '12px', borderRadius: '12px' }}>
              <TrendingUp size={32} color="var(--accent-color)" />
            </div>
          </div>
          <h1>Optimize Your Wealth</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Let's build your AI-powered portfolio in seconds.</p>
        </div>

        <div className="grid" style={{ gap: '20px' }}>
          <div>
            <label className="flex" style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '14px' }}>
              <Wallet size={16} /> Initial Investment ($)
            </label>
            <input 
              type="number" 
              name="amount" 
              value={formData.amount} 
              onChange={handleChange}
              style={{ width: '100%', fontSize: '24px', fontWeight: '600' }}
            />
          </div>

          <div>
            <label className="flex" style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '14px' }}>
              <Shield size={16} /> Risk Tolerance
            </label>
            <div className="flex" style={{ gap: '10px' }}>
              {['Low', 'Medium', 'High'].map(r => (
                <button
                  key={r}
                  className={formData.risk === r ? 'primary' : 'outline'}
                  onClick={() => setFormData(prev => ({ ...prev, risk: r }))}
                  style={{ flex: 1, padding: '10px' }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex" style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '14px' }}>
              <Target size={16} /> Investment Horizon
            </label>
            <select 
              name="horizon" 
              value={formData.horizon} 
              onChange={handleChange}
              style={{ width: '100%' }}
            >
              <option>Short ( &lt; 3 Years)</option>
              <option>Medium (3-10 Years)</option>
              <option>Long (10+ Years)</option>
            </select>
          </div>

          <div style={{ marginTop: '12px' }}>
            <button 
              className="primary" 
              onClick={() => onComplete(formData)}
              style={{ width: '100%', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
            >
              Generate Optimization <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
