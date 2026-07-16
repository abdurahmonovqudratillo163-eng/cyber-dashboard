// src/pages/Home.jsx
// Hacker-style landing / hero page

import { motion } from 'framer-motion';
import TypingText from '../components/TypingText';
import Terminal from '../components/Terminal';
import { homeTypingLines, ipTracker } from '../data/fakeData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Home({ onNavigate }) {
  return (
    <div className="min-h-screen py-8 px-4 relative">
      {/* Hero section */}
      <div className="max-w-6xl mx-auto">
        {/* Top badge */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyber-green/40" />
          <span className="text-xs font-mono text-cyber-green/50 tracking-widest px-3 py-1 border border-cyber-green/20 rounded">
            ◈ CYBER SECURITY SYSTEM ONLINE
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyber-green/40" />
        </motion.div>

        {/* Main title */}
        <motion.div {...fadeUp(0.1)} className="mb-4">
          <div className="text-xs font-mono text-cyber-green/40 tracking-[0.5em] mb-3">
            // OPERATOR PROFILE LOADED
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black leading-none mb-2">
            <span className="neon-text block">YOUR DEVICE</span>
            <span className="text-white/10 block">_HACKED</span>
          </h1>
          <div className="text-xl md:text-2xl font-mono mt-4 h-8">
            <TypingText
              lines={homeTypingLines}
              speed={70}
              deleteSpeed={35}
              pause={2200}
              prefix="// "
              className="text-cyber-green/80"
            />
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div {...fadeUp(0.25)} className="grid grid-cols-3 md:grid-cols-6 gap-3 my-8">
          {[
            { label: 'SYSTEMS', val: '42' },
            { label: 'UPTIME', val: '99.7%' },
            { label: 'THREATS', val: '1.3K' },
            { label: 'BLOCKED', val: '99.9%' },
            { label: 'LATENCY', val: '2ms' },
            { label: 'NODES', val: '256' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="glass cyber-hover rounded border border-cyber-green/15 p-3 text-center"
            >
              <div className="text-xl md:text-2xl font-display font-bold neon-text">{item.val}</div>
              <div className="text-xs font-mono text-cyber-green/40 mt-1">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Terminal */}
          <motion.div {...fadeUp(0.4)} className="h-80">
            <Terminal />
          </motion.div>

          {/* IP Tracker */}
          <motion.div {...fadeUp(0.5)}>
            <div className="glass-strong rounded border border-cyber-red/20 overflow-hidden h-full">
              <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-red/10 bg-black/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyber-red animate-pulse shadow-neon-red" />
                  <span className="text-xs font-display tracking-widest text-cyber-red/80 uppercase">
                    IP Intelligence
                  </span>
                </div>
                <span className="text-xs font-mono neon-red">⚠ HIGH RISK</span>
              </div>

              <div className="p-4 space-y-3 font-mono text-xs">
                {[
                  { label: 'TARGET IP', val: ipTracker.ip, color: 'neon-red' },
                  { label: 'HOSTNAME', val: ipTracker.hostname, color: 'text-cyber-green/70' },
                  { label: 'LOCATION', val: `${ipTracker.city}, ${ipTracker.country}`, color: 'neon-blue' },
                  { label: 'ISP', val: ipTracker.isp, color: 'text-cyber-green/70' },
                  { label: 'ORG / ASN', val: ipTracker.org, color: 'text-cyber-green/70' },
                  { label: 'TOR EXIT', val: ipTracker.tor ? 'YES — DETECTED' : 'NO', color: ipTracker.tor ? 'neon-red' : 'text-cyber-green' },
                  { label: 'THREAT', val: ipTracker.threat, color: 'neon-red' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-cyber-green/5">
                    <span className="text-cyber-green/40 tracking-widest">{row.label}</span>
                    <span className={row.color}>{row.val}</span>
                  </div>
                ))}

                {/* Map coordinates */}
                <div className="mt-4 glass rounded border border-cyber-green/10 p-3 text-center">
                  <div className="text-cyber-green/30 text-xs mb-1">COORDINATES</div>
                  <div className="neon-blue">
                    {ipTracker.lat}°N {Math.abs(ipTracker.lon)}°E
                  </div>
                  <div className="mt-2 text-xs text-cyber-green/30">
                    [GEOLOCATION MAPPED]
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.6)} className="flex flex-wrap gap-4 mt-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="cyber-btn px-6 py-3 text-sm tracking-widest"
          >
            ◈ LAUNCH DASHBOARD
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="cyber-btn px-6 py-3 text-sm tracking-widest border-cyber-blue text-cyber-blue"
            style={{ borderColor: '#00d4ff', color: '#00d4ff' }}
          >
            ◆ VIEW PROJECTS
          </button>
        </motion.div>
      </div>
    </div>
  );
}
