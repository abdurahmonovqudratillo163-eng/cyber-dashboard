// src/components/NetworkChart.jsx
// Animated network I/O bar chart (no heavy chart libraries)

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { networkActivity } from '../data/fakeData';

export default function NetworkChart() {
  const [data, setData] = useState(networkActivity);
  const maxVal = Math.max(...data.flatMap(d => [d.inbound, d.outbound])) * 1.2;

  // Live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      setData(prev => [
        ...prev.slice(-11),
        {
          time,
          inbound: Math.floor(Math.random() * 130) + 20,
          outbound: Math.floor(Math.random() * 90) + 15,
        },
      ]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-strong rounded border border-cyber-green/20 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-green/10 bg-black/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
          <span className="text-xs font-display tracking-widest text-cyber-green/80 uppercase">
            Network Activity
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-cyber-green" />
            <span className="text-cyber-green/60">IN</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-cyber-blue" />
            <span className="text-cyber-blue/60">OUT</span>
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="p-4">
        <div className="flex items-end gap-1 h-32">
          {data.map((point, i) => (
            <div key={i} className="flex-1 flex items-end gap-px">
              {/* Inbound bar */}
              <motion.div
                className="flex-1 bg-cyber-green/70 rounded-t"
                style={{ boxShadow: '0 0 4px #00ff41' }}
                initial={{ height: 0 }}
                animate={{ height: `${(point.inbound / maxVal) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.02 }}
              />
              {/* Outbound bar */}
              <motion.div
                className="flex-1 rounded-t"
                style={{ background: '#00d4ff', boxShadow: '0 0 4px #00d4ff', opacity: 0.7 }}
                initial={{ height: 0 }}
                animate={{ height: `${(point.outbound / maxVal) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.02 + 0.1 }}
              />
            </div>
          ))}
        </div>

        {/* X axis labels */}
        <div className="flex gap-1 mt-2">
          {data.map((point, i) => (
            <div
              key={i}
              className="flex-1 text-center text-cyber-green/30 font-mono"
              style={{ fontSize: '8px' }}
            >
              {i % 3 === 0 ? point.time : ''}
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex gap-4 mt-3 pt-3 border-t border-cyber-green/10">
          {[
            { label: 'AVG IN', val: `${Math.round(data.reduce((s, d) => s + d.inbound, 0) / data.length)} MB/s`, color: 'text-cyber-green' },
            { label: 'AVG OUT', val: `${Math.round(data.reduce((s, d) => s + d.outbound, 0) / data.length)} MB/s`, color: 'neon-blue' },
            { label: 'PEAK', val: `${Math.max(...data.map(d => d.inbound))} MB/s`, color: 'neon-yellow' },
          ].map(item => (
            <div key={item.label} className="flex-1 text-center">
              <div className="text-xs font-mono text-cyber-green/30">{item.label}</div>
              <div className={`text-sm font-display font-bold ${item.color}`}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
