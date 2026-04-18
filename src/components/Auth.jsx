import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, UserPlus, LogIn, ArrowRight } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simplified Mock Auth
    const user = {
      email: formData.email,
      name: formData.name || formData.email.split('@')[0],
      isAuthenticated: true
    };
    localStorage.setItem('ai_user', JSON.stringify(user));
    onLogin(user);
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card glass"
        style={{ maxWidth: '400px', width: '100%', padding: '40px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="flex" style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <div style={{ background: 'var(--accent-color)', color: 'white', padding: '12px', borderRadius: '12px' }}>
              <Shield size={32} />
            </div>
          </div>
          <h1>{isLogin ? 'Welcome Back' : 'Join the Elite'}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            {isLogin ? 'Access your intelligence dashboard.' : 'Start your high-performance portfolio.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid" style={{ gap: '20px' }}>
          {!isLogin && (
            <div>
              <label style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '8px' }}>FULL NAME</label>
              <div className="flex" style={{ background: 'var(--bg-color)', borderRadius: '12px', padding: '0 16px', border: '1px solid var(--border-color)' }}>
                <UserPlus size={18} color="var(--text-secondary)" />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ border: 'none', width: '100%', background: 'transparent' }}
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '8px' }}>EMAIL ADDRESS</label>
            <div className="flex" style={{ background: 'var(--bg-color)', borderRadius: '12px', padding: '0 16px', border: '1px solid var(--border-color)' }}>
              <Mail size={18} color="var(--text-secondary)" />
              <input 
                type="email" 
                placeholder="investor@finance.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={{ border: 'none', width: '100%', background: 'transparent' }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '8px' }}>PASSWORD</label>
            <div className="flex" style={{ background: 'var(--bg-color)', borderRadius: '12px', padding: '0 16px', border: '1px solid var(--border-color)' }}>
              <Lock size={18} color="var(--text-secondary)" />
              <input 
                type="password" 
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                style={{ border: 'none', width: '100%', background: 'transparent' }}
                required
              />
            </div>
          </div>

          <button type="submit" className="primary flex" style={{ width: '100%', justifyContent: 'center', padding: '16px', marginTop: '12px' }}>
            {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            {isLogin ? 'Login Now' : 'Create Account'}
            <ArrowRight size={18} style={{ marginLeft: 'auto' }} />
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-secondary)' }}>
          {isLogin ? "New to the platform?" : "Already have an account?"}
          <span 
            onClick={() => setIsLogin(!isLogin)}
            style={{ color: 'var(--accent-color)', cursor: 'pointer', marginLeft: '8px', fontWeight: '600' }}
          >
            {isLogin ? 'Register' : 'Sign In'}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
