'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, User, Cloud, ArrowRight, Check } from 'lucide-react';

const PLANS = [
  { id: 'free', name: 'Free', storage: '5 GB', price: '₹0/mo', color: '#94A3B8', features: ['5 GB storage', '10 uploads/day', 'Public sharing'] },
  { id: 'pro', name: 'Pro', storage: '25 GB', price: '₹299/mo', color: '#0066FF', features: ['25 GB storage', 'Unlimited uploads', 'Private sharing', 'Analytics'] },
  { id: 'business', name: 'Business', storage: '1 TB', price: '₹799/mo', color: '#7C3AED', features: ['1 TB storage', 'Team access', 'API access', 'Priority support'] },
];

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !password) { setError('Please fill in all fields.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    window.location.href = '/dashboard';
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: '#0A0F1E', fontFamily: 'DM Sans, sans-serif' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', top: '-100px', right: '-100px' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #0066FF 0%, transparent 70%)', bottom: '-80px', left: '-80px' }} />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)' }}>
              <Cloud size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>DropCloud</span>
          </Link>
          <h1 className="text-2xl font-black text-center" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Create your account</h1>
          <p className="text-sm mt-1 text-center" style={{ color: '#94A3B8' }}>Start storing files for free — no credit card needed</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8" style={{ background: 'rgba(26,34,53,0.8)', border: '1px solid #1E2D45', backdropFilter: 'blur(20px)', boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
          {/* Google Sign Up */}
          <button
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-sm font-semibold transition-all duration-150 hover:bg-[#111827] mb-5"
            style={{ background: 'rgba(10,15,30,0.6)', border: '1px solid #1E2D45', color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign up with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: '#1E2D45' }} />
            <span className="text-xs" style={{ color: '#4B5563' }}>or register with email</span>
            <div className="flex-1 h-px" style={{ background: '#1E2D45' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#94A3B8' }}>Full name</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: focusedField === 'name' ? '#0066FF' : '#4B5563' }} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Arjun Shah"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-150"
                  style={{ background: 'rgba(10,15,30,0.6)', border: `1px solid ${focusedField === 'name' ? '#0066FF' : '#1E2D45'}`, color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#94A3B8' }}>Email address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: focusedField === 'email' ? '#0066FF' : '#4B5563' }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-150"
                  style={{ background: 'rgba(10,15,30,0.6)', border: `1px solid ${focusedField === 'email' ? '#0066FF' : '#1E2D45'}`, color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: '#94A3B8' }}>Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: focusedField === 'password' ? '#0066FF' : '#4B5563' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Min. 8 characters"
                  className="w-full pl-10 pr-10 py-3 rounded-xl text-sm outline-none transition-all duration-150"
                  style={{ background: 'rgba(10,15,30,0.6)', border: `1px solid ${focusedField === 'password' ? '#0066FF' : '#1E2D45'}`, color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors hover:text-white" style={{ color: '#4B5563' }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {/* Password strength */}
              {password.length > 0 && (
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300" style={{ background: password.length >= i * 2 ? (password.length >= 8 ? '#10B981' : '#F59E0B') : '#1E2D45' }} />
                  ))}
                </div>
              )}
            </div>

            {/* Plan Selector */}
            <div>
              <label className="block text-xs font-semibold mb-2" style={{ color: '#94A3B8' }}>Choose your plan</label>
              <div className="grid grid-cols-3 gap-2">
                {PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className="relative flex flex-col items-center gap-1 p-3 rounded-xl text-center transition-all duration-150"
                    style={{
                      background: selectedPlan === plan.id ? `${plan.color}15` : 'rgba(10,15,30,0.4)',
                      border: `1px solid ${selectedPlan === plan.id ? plan.color : '#1E2D45'}`,
                    }}
                  >
                    {selectedPlan === plan.id && (
                      <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: plan.color }}>
                        <Check size={9} className="text-white" />
                      </div>
                    )}
                    <span className="text-xs font-bold" style={{ color: selectedPlan === plan.id ? plan.color : '#94A3B8', fontFamily: 'Syne, sans-serif' }}>{plan.name}</span>
                    <span className="text-[10px] font-mono" style={{ color: selectedPlan === plan.id ? plan.color : '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>{plan.storage}</span>
                    <span className="text-[10px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{plan.price}</span>
                  </button>
                ))}
              </div>
              {/* Plan features */}
              <div className="mt-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(10,15,30,0.4)', border: '1px solid #1E2D45' }}>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {PLANS.find((p) => p.id === selectedPlan)?.features.map((f) => (
                    <span key={f} className="flex items-center gap-1 text-[11px]" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                      <Check size={10} style={{ color: PLANS.find((p) => p.id === selectedPlan)?.color }} />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="px-3 py-2.5 rounded-lg text-xs" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #0066FF, #0052CC)', color: 'white', fontFamily: 'DM Sans, sans-serif' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Creating account...
                </span>
              ) : (
                <>Create account <ArrowRight size={15} /></>
              )}
            </button>

            <p className="text-center text-[11px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
              By creating an account you agree to our{' '}
              <a href="#" className="hover:text-white transition-colors" style={{ color: '#94A3B8' }}>Terms</a>
              {' '}and{' '}
              <a href="#" className="hover:text-white transition-colors" style={{ color: '#94A3B8' }}>Privacy Policy</a>
            </p>
          </form>
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: '#94A3B8' }}>
          Already have an account?{' '}
          <Link href="/login" className="font-semibold transition-colors hover:text-white" style={{ color: '#0066FF' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
