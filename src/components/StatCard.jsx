// src/components/StatCard.jsx
// Individual stat card for the dashboard grid

import { motion } from 'framer-motion';
import { useCounter } from '../hooks/useTyping';

const COLOR_MAP = {
  green: {
    text: 'text-cyber-green neon-text-sm',
    border: 'border-cyber-green/20',
    bar: 'bg-cyber-green',
    glow: 'shadow-neon-sm',
    bg: 'bg-cyber-green/5',
    dot: 'bg-cyber-green',
  },
  blue: {
    text: 'neon-blue',
    border: 'border-cyber-blue/20',
    bar: 'bg-cyber-blue',
    glow: 'shadow-neon-blue',
    bg: 'bg-cyber-blue/5',
    dot: 'bg-cyber-blue',
  },
  yellow: {
    text: 'neon-yellow',
    border: 'border-cyber-yellow/20',
    bar: 'bg-cyber-yellow',
    glow: '',
    bg: 'bg-cyber-yellow/5',
    dot: 'bg-cyber-yellow',
  },
  red: {
    text: 'neon-red',
    border: 'border-cyber-red/20',
    bar: 'bg-cyber-red',
    glow: 'shadow-neon-red',
    bg: 'bg-cyber-red/5',
    dot: 'bg-cyber-red',
  },
};

const STATUS_LABEL = {
  normal: { label: 'NOMINAL', color: 'text-cyber-green/60' },
  warning: { label: 'WARNING', color: 'neon-yellow' },
  critical: { label: 'CRITICAL', color: 'neon-red' },
};

export default function StatCard({ label, value, unit, color = 'green', status = 'normal', index = 0 }) {
  const c = COLOR_MAP[color] || COLOR_MAP.green;
  const s = STATUS_LABEL[status] || STATUS_LABEL.normal;
  const animatedValue = useCounter(value, 1500);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={`glass cyber-hover rounded border ${c.border} p-4 flex flex-col gap-3 cursor-default`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-cyber-green/50 tracking-widest uppercase">
          {label}
        </span>
        <div className={`w-2 h-2 rounded-full ${c.dot} animate-pulse`} />
      </div>

      {/* Value */}
      <div className="flex items-end gap-1">
        <span className={`text-3xl font-display font-bold ${c.text}`}>
          {animatedValue % 1 !== 0 ? value.toFixed(1) : animatedValue}
        </span>
        <span className={`text-sm font-mono mb-1 ${c.text} opacity-60`}>{unit}</span>
      </div>

      {/* Progress bar */}
      {unit === '%' && (
        <div className="cyber-progress h-1.5">
          <motion.div
            className={`h-full ${c.bar}`}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 1.2, delay: index * 0.08 + 0.3 }}
            style={{ boxShadow: `0 0 6px currentColor` }}
          />
        </div>
      )}

      {/* Status */}
      <div className="flex items-center gap-2 text-xs font-mono">
        <span className={s.color}>● {s.label}</span>
      </div>
    </motion.div>
  );
}
