// src/pages/Dashboard.jsx
// Main cyber security monitoring dashboard

import { motion } from 'framer-motion';
import StatCard from '../components/StatCard';
import ActivityLog from '../components/ActivityLog';
import NetworkChart from '../components/NetworkChart';
import LiveClock from '../components/LiveClock';
import { systemStats, networkNodes } from '../data/fakeData';

const STATUS_COLOR = {
  online: 'bg-cyber-green shadow-neon-sm',
  warning: 'bg-cyber-yellow',
  offline: 'bg-cyber-red shadow-neon-red',
};

export default function Dashboard() {
  return (
    <div className="py-6 px-4 max-w-7xl mx-auto">
      {/* Page title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <div className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1">
            // SYSTEM MONITOR
          </div>
          <h2 className="text-2xl font-display font-bold neon-text">CYBER DASHBOARD</h2>
        </div>
        <div className="hidden md:block">
          <LiveClock compact />
        </div>
      </motion.div>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {systemStats.map((stat, i) => (
          <StatCard key={stat.id} {...stat} index={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <NetworkChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ActivityLog maxHeight="260px" />
        </motion.div>
      </div>

      {/* Network nodes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-strong rounded border border-cyber-green/20 overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-cyber-green/10 bg-black/20">
          <span className="text-xs font-display tracking-widest text-cyber-green/80 uppercase">
            ◈ Network Topology
          </span>
        </div>
        <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {networkNodes.map((node, i) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.07 }}
              className="glass cyber-hover rounded border border-cyber-green/10 p-3 text-center"
            >
              {/* Node icon */}
              <div className="relative inline-flex items-center justify-center w-10 h-10 mb-2 mx-auto">
                <div className="w-10 h-10 rounded border border-cyber-green/20 bg-cyber-green/5 flex items-center justify-center">
                  <span className="text-lg">◈</span>
                </div>
                <div
                  className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${STATUS_COLOR[node.status]}`}
                />
              </div>
              <div className="text-xs font-display text-cyber-green/80 tracking-wider mb-0.5">
                {node.label}
              </div>
              <div className="text-xs font-mono text-cyber-green/40 mb-1">{node.ip}</div>
              <div className={`text-xs font-mono ${
                node.status === 'online' ? 'text-cyber-green' :
                node.status === 'warning' ? 'neon-yellow' : 'neon-red'
              }`}>
                {node.status === 'offline' ? 'OFFLINE' : `${node.ping}ms`}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
