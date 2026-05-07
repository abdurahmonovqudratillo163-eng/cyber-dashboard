// src/components/LiveClock.jsx
// Real-time digital clock with cyber styling

import { useRealTimeClock } from '../hooks/useTyping';

export default function LiveClock({ compact = false }) {
  const { time, date } = useRealTimeClock();

  if (compact) {
    return (
      <div className="font-mono text-cyber-green/80 text-sm neon-text-sm">
        {time}
      </div>
    );
  }

  return (
    <div className="glass neon-border rounded p-4 text-center">
      <div className="text-xs font-mono text-cyber-green/50 tracking-widest mb-1">
        SYSTEM TIME
      </div>
      <div className="text-3xl font-display font-bold neon-text tracking-widest">
        {time}
      </div>
      <div className="text-xs font-mono text-cyber-green/60 mt-1 tracking-widest">
        {date}
      </div>
      <div className="flex items-center justify-center gap-2 mt-2">
        <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
        <span className="text-xs font-mono text-cyber-green/50">UTC +5</span>
      </div>
    </div>
  );
}
