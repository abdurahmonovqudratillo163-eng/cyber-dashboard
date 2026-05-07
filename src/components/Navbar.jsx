// src/components/Navbar.jsx
// Top navigation bar with live stats ticker

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRealTimeClock } from '../hooks/useTyping';

const THREAT_LEVELS = ['LOW', 'MODERATE', 'ELEVATED', 'HIGH', 'CRITICAL'];

export default function Navbar({ currentPage }) {
  const { time } = useRealTimeClock();
  const [threatLevel] = useState('MODERATE');
  const [packets, setPackets] = useState(148293);

  // Simulate packet counter
  useEffect(() => {
    const interval = setInterval(() => {
      setPackets(prev => prev + Math.floor(Math.random() * 50) + 10);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 right-0 left-0 md:left-[220px] z-30 glass-strong border-b border-cyber-green/20 px-4 py-2 flex items-center justify-between"
    >
      {/* Left: breadcrumb */}
      <div className="flex items-center gap-2 pl-10 md:pl-0">
        <span className="text-cyber-green/30 font-mono text-xs">CYBER_OS</span>
        <span className="text-cyber-green/30 font-mono text-xs">/</span>
        <span className="text-cyber-green font-mono text-xs tracking-widest uppercase neon-text-sm">
          {currentPage}
        </span>
      </div>

      {/* Right: live indicators */}
      <div className="flex items-center gap-3 md:gap-5 text-xs font-mono">
        {/* Packet counter */}
        <div className="hidden sm:flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
          <span className="text-cyber-green/40">PKT:</span>
          <span className="neon-blue">{packets.toLocaleString()}</span>
        </div>

        {/* Threat level */}
        <div className="flex items-center gap-1.5">
          <div
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: threatLevel === 'MODERATE' ? '#ffb800' : '#00ff41' }}
          />
          <span className="text-cyber-green/40 hidden sm:inline">THREAT:</span>
          <span className={threatLevel === 'MODERATE' ? 'neon-yellow' : 'text-cyber-green'}>
            {threatLevel}
          </span>
        </div>

        {/* Time */}
        <div className="flex items-center gap-1.5 border-l border-cyber-green/10 pl-3">
          <span className="text-cyber-green neon-text-sm">{time}</span>
        </div>
      </div>
    </motion.header>
  );
}
