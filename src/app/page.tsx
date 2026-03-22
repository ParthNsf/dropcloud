'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Upload, Shield, Zap, Share2, Globe, Lock, HardDrive, ArrowRight, Check, Star, Cloud, Users, Download, Eye } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// ─── Floating File Card ────────────────────────────────────────────────────────
interface FloatingCardProps {
  fileName: string;
  fileType: string;
  fileSize: string;
  color: string;
  bg: string;
  icon: string;
  style: React.CSSProperties;
  animClass: string;
}

function FloatingCard({ fileName, fileType, fileSize, color, bg, icon, style, animClass }: FloatingCardProps) {
  return (
    <div
      className={`absolute rounded-xl px-3 py-2.5 flex items-center gap-2.5 ${animClass}`}
      style={{
        background: 'rgba(26, 34, 53, 0.85)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(30, 45, 69, 0.9)',
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${color}22`,
        minWidth: '160px',
        ...style,
      }}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base" style={{ background: bg }}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif', maxWidth: '110px' }}>{fileName}</p>
        <p className="text-[10px]" style={{ color, fontFamily: 'JetBrains Mono, monospace' }}>{fileType} · {fileSize}</p>
      </div>
    </div>
  );
}

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

// ─── Main Landing Page ────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const floatingCards = [
    { fileName: 'Project_Proposal.pdf', fileType: 'PDF', fileSize: '2.4 MB', color: '#EF4444', bg: 'rgba(239,68,68,0.15)', icon: '📄', style: { top: '12%', left: '-5%' }, animClass: 'float-card-1' },
    { fileName: 'Design_Assets.zip', fileType: 'Archive', fileSize: '50 MB', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', icon: '📦', style: { top: '28%', right: '-8%' }, animClass: 'float-card-2' },
    { fileName: 'Intro_Video.mp4', fileType: 'Video', fileSize: '150 MB', color: '#7C3AED', bg: 'rgba(124,58,237,0.15)', icon: '🎬', style: { bottom: '30%', left: '-6%' }, animClass: 'float-card-3' },
    { fileName: 'Team_Photo.jpg', fileType: 'Image', fileSize: '5 MB', color: '#10B981', bg: 'rgba(16,185,129,0.15)', icon: '🖼️', style: { bottom: '15%', right: '-4%' }, animClass: 'float-card-4' },
    { fileName: 'Q2_Report.xlsx', fileType: 'Sheet', fileSize: '1 MB', color: '#00D4FF', bg: 'rgba(0,212,255,0.15)', icon: '📊', style: { top: '55%', left: '-8%' }, animClass: 'float-card-5' },
    { fileName: 'API_Docs.docx', fileType: 'Doc', fileSize: '768 KB', color: '#0066FF', bg: 'rgba(0,102,255,0.15)', icon: '📝', style: { top: '5%', right: '5%' }, animClass: 'float-card-6' },
  ];

  const fileTypes = [
    { ext: 'PDF', icon: '📄', color: '#EF4444', bg: 'rgba(239,68,68,0.12)', desc: 'Documents' },
    { ext: 'MP4', icon: '🎬', color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', desc: 'Videos' },
    { ext: 'JPG', icon: '🖼️', color: '#10B981', bg: 'rgba(16,185,129,0.12)', desc: 'Images' },
    { ext: 'ZIP', icon: '📦', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', desc: 'Archives' },
    { ext: 'XLSX', icon: '📊', color: '#00D4FF', bg: 'rgba(0,212,255,0.12)', desc: 'Spreadsheets' },
    { ext: 'DOCX', icon: '📝', color: '#0066FF', bg: 'rgba(0,102,255,0.12)', desc: 'Word Docs' },
    { ext: 'PPTX', icon: '📋', color: '#F97316', bg: 'rgba(249,115,22,0.12)', desc: 'Presentations' },
    { ext: 'MP3', icon: '🎵', color: '#00D4FF', bg: 'rgba(0,212,255,0.12)', desc: 'Audio' },
    { ext: 'PNG', icon: '🎨', color: '#10B981', bg: 'rgba(16,185,129,0.12)', desc: 'PNG Images' },
    { ext: 'MOV', icon: '🎥', color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', desc: 'QuickTime' },
    { ext: 'RAR', icon: '🗜️', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', desc: 'Compressed' },
    { ext: 'TXT', icon: '📃', color: '#94A3B8', bg: 'rgba(148,163,184,0.12)', desc: 'Text Files' },
  ];

  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: '/mo',
      storage: '5 GB',
      color: '#94A3B8',
      features: ['5 GB storage', '10 file uploads/day', 'Public sharing', 'Basic support'],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: '₹299',
      period: '/mo',
      storage: '25 GB',
      color: '#0066FF',
      features: ['25 GB storage', 'Unlimited uploads', 'Private & public sharing', 'Priority support', 'Advanced analytics', 'Custom share links'],
      cta: 'Start Pro Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '₹799',
      period: '/mo',
      storage: '1 TB',
      color: '#7C3AED',
      features: ['1 TB storage', 'Team collaboration', 'Admin dashboard', 'API access', 'SSO & audit logs', 'Dedicated support'],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#0A0F1E', fontFamily: 'DM Sans, sans-serif' }}>
      <style>{`
        @keyframes float1 { 0%,100%{transform:translateY(0px) rotate(-2deg)} 50%{transform:translateY(-18px) rotate(1deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0px) rotate(2deg)} 50%{transform:translateY(-22px) rotate(-1deg)} }
        @keyframes float3 { 0%,100%{transform:translateY(0px) rotate(-1deg)} 50%{transform:translateY(-14px) rotate(2deg)} }
        @keyframes float4 { 0%,100%{transform:translateY(0px) rotate(1deg)} 50%{transform:translateY(-20px) rotate(-2deg)} }
        @keyframes float5 { 0%,100%{transform:translateY(0px) rotate(-3deg)} 50%{transform:translateY(-16px) rotate(1deg)} }
        @keyframes float6 { 0%,100%{transform:translateY(0px) rotate(2deg)} 50%{transform:translateY(-12px) rotate(-1deg)} }
        .float-card-1{animation:float1 6s ease-in-out infinite}
        .float-card-2{animation:float2 7s ease-in-out infinite 0.5s}
        .float-card-3{animation:float3 8s ease-in-out infinite 1s}
        .float-card-4{animation:float4 6.5s ease-in-out infinite 1.5s}
        .float-card-5{animation:float5 7.5s ease-in-out infinite 0.8s}
        .float-card-6{animation:float6 5.5s ease-in-out infinite 2s}
        @keyframes orb1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(40px,-30px) scale(1.1)} 66%{transform:translate(-20px,20px) scale(0.95)} }
        @keyframes orb2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-50px,20px) scale(1.05)} 66%{transform:translate(30px,-40px) scale(0.9)} }
        .orb1{animation:orb1 12s ease-in-out infinite}
        .orb2{animation:orb2 15s ease-in-out infinite 2s}
        @keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        .gradient-text-animated {
          background: linear-gradient(135deg, #0066FF, #00D4FF, #7C3AED, #0066FF);
          background-size: 300% 300%;
          animation: gradientShift 4s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @keyframes slideInLeft { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideInRight { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .animate-slide-left{animation:slideInLeft 0.7s cubic-bezier(0.4,0,0.2,1) forwards}
        .animate-slide-right{animation:slideInRight 0.7s cubic-bezier(0.4,0,0.2,1) forwards}
        .animate-slide-up{animation:slideInUp 0.6s cubic-bezier(0.4,0,0.2,1) forwards}
        .feature-card:hover{transform:translateY(-4px);border-color:rgba(0,102,255,0.4)!important}
        .feature-card{transition:transform 0.25s ease,border-color 0.25s ease}
        .plan-card:hover{transform:translateY(-6px)}
        .plan-card{transition:transform 0.3s cubic-bezier(0.4,0,0.2,1)}
        .filetype-chip:hover{transform:scale(1.05);border-color:rgba(0,102,255,0.4)!important}
        .filetype-chip{transition:transform 0.2s ease,border-color 0.2s ease}
      `}</style>

      {/* ── NAV ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{
          background: scrollY > 20 ? 'rgba(10,15,30,0.95)' : 'transparent',
          backdropFilter: scrollY > 20 ? 'blur(16px)' : 'none',
          borderBottom: scrollY > 20 ? '1px solid rgba(30,45,69,0.8)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)' }}>
            <Cloud size={16} className="text-white" />
          </div>
          <span className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>DropCloud</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'File Types', 'Pricing'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium transition-colors duration-150 hover:text-white" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium px-4 py-2 rounded-lg transition-all duration-150 hover:bg-[#1A2235]" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
            Sign In
          </Link>
          <Link href="/register" className="btn-primary text-sm px-4 py-2 flex items-center gap-1.5">
            Get Started <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="orb1 absolute w-[600px] h-[600px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #0066FF 0%, transparent 70%)', top: '-100px', left: '-100px' }} />
          <div className="orb2 absolute w-[500px] h-[500px] rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', bottom: '-50px', right: '-50px' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)' }} />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <div className="animate-slide-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold" style={{ background: 'rgba(0,102,255,0.12)', border: '1px solid rgba(0,102,255,0.25)', color: '#60A5FA', fontFamily: 'DM Sans, sans-serif' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF] animate-pulse" />
                Now with 25GB Pro storage — no credit card needed
              </div>
              <h1 className="text-5xl md:text-6xl font-black leading-[1.05] mb-6" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>
                Drop it.{' '}
                <span className="gradient-text-animated">Store it.</span>
                <br />Share it.
              </h1>
              <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                DropCloud gives you a secure, fast home for every file — PDFs, videos, archives, and more. Share with a link. Control who sees what.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <Link href="/register" className="btn-primary flex items-center gap-2 px-6 py-3 text-base">
                  Start for free <ArrowRight size={16} />
                </Link>
                <Link href="/login" className="flex items-center gap-2 px-6 py-3 text-base rounded-lg font-semibold transition-all duration-150 hover:bg-[#1A2235]" style={{ color: '#F1F5F9', border: '1px solid #1E2D45', fontFamily: 'DM Sans, sans-serif' }}>
                  Sign in
                </Link>
              </div>
              <div className="flex items-center gap-6">
                {[
                  { icon: Shield, label: 'End-to-end encrypted' },
                  { icon: Zap, label: 'Instant uploads' },
                  { icon: Globe, label: 'Share anywhere' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <Icon size={14} style={{ color: '#0066FF' }} />
                    <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Floating cards visual */}
            <div className="relative h-[480px] animate-slide-right hidden lg:block">
              {/* Central cloud orb */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48 rounded-full flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.2) 0%, rgba(0,102,255,0.05) 60%, transparent 100%)', border: '1px solid rgba(0,102,255,0.2)' }}>
                  <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(0,102,255,0.3), rgba(124,58,237,0.3))', border: '1px solid rgba(0,102,255,0.3)' }}>
                    <Cloud size={40} style={{ color: '#60A5FA' }} />
                  </div>
                  {/* Orbit ring */}
                  <div className="absolute inset-0 rounded-full" style={{ border: '1px dashed rgba(0,102,255,0.2)', animation: 'spin 20s linear infinite' }} />
                </div>
              </div>
              {/* Floating file cards */}
              {floatingCards.map((card) => (
                <FloatingCard key={card.fileName} {...card} />
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Scroll to explore</span>
          <div className="w-5 h-8 rounded-full border border-[#1E2D45] flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-[#0066FF]" style={{ animation: 'slideInUp 1.5s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}>Why DropCloud</p>
            <h2 className="text-4xl font-black mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>
              Built for how you actually work
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              No bloat. No complexity. Just fast, reliable file storage with the controls you need.
            </p>
          </div>

          {/* Bento grid — varied sizes */}
          <div className="grid grid-cols-12 gap-4">
            {/* Large feature — Upload speed */}
            <div className="feature-card col-span-12 md:col-span-7 p-6 rounded-2xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,102,255,0.15)' }}>
                  <Zap size={22} style={{ color: '#0066FF' }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Blazing fast uploads</h3>
                  <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Multi-threaded chunked uploads with real-time progress. Files up to 5GB per upload on Pro.</p>
                </div>
              </div>
              {/* Mini progress demo */}
              <div className="space-y-2 mt-4">
                {[{ name: 'design_v3.fig', pct: 100, color: '#10B981' }, { name: 'video_export.mp4', pct: 72, color: '#0066FF' }, { name: 'backup.zip', pct: 38, color: '#0066FF' }].map((f) => (
                  <div key={f.name} className="flex items-center gap-3">
                    <span className="text-xs w-32 truncate" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{f.name}</span>
                    <div className="flex-1 h-1.5 rounded-full" style={{ background: '#1E2D45' }}>
                      <div className="h-full rounded-full" style={{ width: `${f.pct}%`, background: f.color === '#10B981' ? 'linear-gradient(90deg,#10B981,#34D399)' : 'linear-gradient(90deg,#0066FF,#00D4FF)', transition: 'width 1s ease' }} />
                    </div>
                    <span className="text-xs font-mono" style={{ color: f.color, fontFamily: 'JetBrains Mono, monospace' }}>{f.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="feature-card col-span-12 md:col-span-5 p-6 rounded-2xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(124,58,237,0.15)' }}>
                <Shield size={22} style={{ color: '#7C3AED' }} />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Zero-knowledge security</h3>
              <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>AES-256 encryption at rest. TLS 1.3 in transit. Your files, only yours.</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {['AES-256', 'TLS 1.3', 'SOC 2'].map((badge) => (
                  <span key={badge} className="text-[11px] font-semibold px-2 py-1 rounded-full" style={{ background: 'rgba(124,58,237,0.12)', color: '#A78BFA', border: '1px solid rgba(124,58,237,0.2)', fontFamily: 'JetBrains Mono, monospace' }}>{badge}</span>
                ))}
              </div>
            </div>

            {/* Sharing */}
            <div className="feature-card col-span-12 md:col-span-4 p-6 rounded-2xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(0,212,255,0.12)' }}>
                <Share2 size={22} style={{ color: '#00D4FF' }} />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>One-click sharing</h3>
              <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Generate shareable links instantly. Set expiry, password-protect, or keep private.</p>
            </div>

            {/* Storage */}
            <div className="feature-card col-span-12 md:col-span-4 p-6 rounded-2xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(16,185,129,0.12)' }}>
                <HardDrive size={22} style={{ color: '#10B981' }} />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Smart storage</h3>
              <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Visual breakdown of your storage by file type. Always know what's taking up space.</p>
            </div>

            {/* Access control */}
            <div className="feature-card col-span-12 md:col-span-4 p-6 rounded-2xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(245,158,11,0.12)' }}>
                <Lock size={22} style={{ color: '#F59E0B' }} />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Granular access</h3>
              <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Public, private, or shared-with-specific-users. Full control over every file.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FILE TYPE SUPPORT GRID ── */}
      <section id="file-types" className="py-20 relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,102,255,0.04) 0%, transparent 70%)' }} />
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}>Supported Formats</p>
            <h2 className="text-4xl font-black mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Every file type, handled</h2>
            <p className="text-base" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>From PDFs to 4K videos — if you can create it, DropCloud can store it.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {fileTypes.map((ft) => (
              <div
                key={ft.ext}
                className="filetype-chip flex flex-col items-center gap-2 p-4 rounded-xl cursor-default"
                style={{ background: ft.bg, border: `1px solid ${ft.color}22` }}
              >
                <span className="text-2xl">{ft.icon}</span>
                <span className="text-xs font-bold" style={{ color: ft.color, fontFamily: 'JetBrains Mono, monospace' }}>.{ft.ext}</span>
                <span className="text-[10px] text-center" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{ft.desc}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-sm" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            + dozens more formats supported. No conversion needed.
          </p>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'rgba(0,102,255,0.04)', borderTop: '1px solid #1E2D45', borderBottom: '1px solid #1E2D45' }} />
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: 120000, suffix: '+', label: 'Active users', color: '#0066FF' },
              { icon: Upload, value: 50, suffix: 'M+', label: 'Files stored', color: '#7C3AED' },
              { icon: Download, value: 99.9, suffix: '%', label: 'Uptime SLA', color: '#10B981' },
              { icon: Eye, value: 2, suffix: 'B+', label: 'File views served', color: '#00D4FF' },
            ].map(({ icon: Icon, value, suffix, label, color }) => (
              <div key={label} className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-1" style={{ background: `${color}18` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <span className="text-3xl font-black count-up" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>
                  <AnimatedCounter target={value} suffix={suffix} />
                </span>
                <span className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING PREVIEW ── */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}>Pricing</p>
            <h2 className="text-4xl font-black mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Simple, honest pricing</h2>
            <p className="text-base" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>No hidden fees. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="plan-card relative p-6 rounded-2xl flex flex-col"
                style={{
                  background: plan.popular ? `linear-gradient(135deg, rgba(0,102,255,0.12), rgba(0,102,255,0.04))` : 'rgba(26,34,53,0.6)',
                  border: plan.popular ? '1px solid rgba(0,102,255,0.4)' : '1px solid #1E2D45',
                  boxShadow: plan.popular ? '0 0 40px rgba(0,102,255,0.1)' : 'none',
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold" style={{ background: '#0066FF', color: 'white', fontFamily: 'DM Sans, sans-serif' }}>
                    <Star size={10} fill="white" /> Most Popular
                  </div>
                )}
                <div className="mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: plan.color, fontFamily: 'DM Sans, sans-serif' }}>{plan.name}</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-4xl font-black" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{plan.period}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold" style={{ color: plan.color, fontFamily: 'JetBrains Mono, monospace' }}>{plan.storage} storage</div>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                      <Check size={14} style={{ color: plan.color, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className="w-full text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                  style={{
                    background: plan.popular ? '#0066FF' : 'rgba(26,34,53,0.8)',
                    color: plan.popular ? 'white' : '#F1F5F9',
                    border: plan.popular ? 'none' : '1px solid #1E2D45',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER WITH CTA ── */}
      <footer className="relative pt-20 pb-10 overflow-hidden" style={{ borderTop: '1px solid #1E2D45' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,102,255,0.06) 0%, transparent 60%)' }} />
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
          {/* CTA Banner */}
          <div className="rounded-2xl p-8 md:p-12 mb-16 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(0,102,255,0.15), rgba(124,58,237,0.1))', border: '1px solid rgba(0,102,255,0.25)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,102,255,0.1) 0%, transparent 70%)' }} />
            <h2 className="text-3xl md:text-4xl font-black mb-4 relative" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>
              Ready to drop your first file?
            </h2>
            <p className="text-base mb-8 max-w-md mx-auto relative" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              Join 120,000+ users who trust DropCloud for their most important files.
            </p>
            <div className="flex flex-wrap gap-3 justify-center relative">
              <Link href="/register" className="btn-primary flex items-center gap-2 px-8 py-3 text-base">
                Create free account <ArrowRight size={16} />
              </Link>
              <Link href="/login" className="flex items-center gap-2 px-8 py-3 text-base rounded-lg font-semibold transition-all duration-150 hover:bg-[#1A2235]" style={{ color: '#F1F5F9', border: '1px solid rgba(255,255,255,0.15)', fontFamily: 'DM Sans, sans-serif' }}>
                Sign in to existing account
              </Link>
            </div>
          </div>

          {/* Footer links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)' }}>
                  <Cloud size={13} className="text-white" />
                </div>
                <span className="font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>DropCloud</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Secure cloud storage for everyone. Drop it. Store it. Share it.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'File Types', 'Security'] },
              { title: 'Account', links: ['Sign In', 'Register', 'Dashboard', 'Storage'] },
              { title: 'Company', links: ['About', 'Blog', 'Privacy', 'Terms'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm transition-colors duration-150 hover:text-white" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6" style={{ borderTop: '1px solid #1E2D45' }}>
            <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>© 2026 DropCloud. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-xs transition-colors duration-150 hover:text-white" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
