// src/components/ActivityLog.jsx
// Live scrolling activity/security log feed

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { activityLogs } from '../data/fakeData';

// Random new log entries to simulate live feed
const LIVE_EVENTS = [
  { type: 'INFO', ip: '10.0.0.12', msg: 'Health check passed', color: 'blue' },
  { type: 'WARNING', ip: '77.88.9.32', msg: 'Unusual traffic pattern detected', color: 'yellow' },
  { type: 'SUCCESS', ip: '192.168.1.1', msg: 'Backup sync completed', color: 'green' },
  { type: 'BLOCKED', ip: '45.148.10.73', msg: 'SQL injection attempt blocked', color: 'red' },
  { type: 'INFO', ip: '172.16.0.5', msg: 'New device connected to VPN', color: 'blue' },
  { type: 'SUCCESS', ip: '192.168.1.1', msg: 'Patch applied: kernel 5.15.92', color: 'green' },
];

const TYPE_COLOR = {
  SUCCESS: 'text-cyber-green neon-text-sm',
  WARNING: 'neon-yellow',
  BLOCKED: 'neon-red',
  INFO: 'neon-blue',
};

export default function ActivityLog({ maxHeight = '380px' }) {
  const [logs, setLogs] = useState(activityLogs);

  // Simulate live log injection every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const time = now.toTimeString().split(' ')[0];
      const event = LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)];
      setLogs(prev => [{ id: Date.now(), time, ...event }, ...prev].slice(0, 20));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-strong rounded border border-cyber-green/20 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-green/10 bg-black/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-red animate-pulse shadow-neon-red" />
          <span className="text-xs font-display tracking-widest text-cyber-green/80 uppercase">
            Security Event Log
          </span>
        </div>
        <span className="text-xs font-mono text-cyber-green/40">{logs.length} events</span>
      </div>

      {/* Log entries */}
      <div
        className="overflow-y-auto p-3 space-y-1 font-mono text-xs"
        style={{ maxHeight }}
      >
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-2 py-1.5 px-2 rounded hover:bg-cyber-green/5 transition-colors border-l-2 border-transparent hover:border-cyber-green/30"
            >
              <span className="text-cyber-green/30 shrink-0">{log.time}</span>
              <span className={`shrink-0 w-16 text-center rounded px-1 ${TYPE_COLOR[log.type] || 'text-cyber-green/60'}`}
                style={{ fontSize: '10px', border: '1px solid currentColor', opacity: 0.9 }}
              >
                {log.type}
              </span>
              <span className="text-cyber-blue/60 shrink-0">{log.ip}</span>
              <span className="text-cyber-green/70">{log.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
