// src/components/Sidebar.jsx
// Collapsible sidebar navigation

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveClock from './LiveClock';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', icon: '⌂', desc: 'Landing' },
  { id: 'dashboard', label: 'DASHBOARD', icon: '◈', desc: 'System Monitor' },
  { id: 'projects', label: 'PROJECTS', icon: '◆', desc: 'Operations' },
  { id: 'contact', label: 'CONTACT', icon: '◉', desc: 'Secure Channel' },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(prev => !prev)}
        className="md:hidden fixed top-4 left-4 z-50 cyber-btn px-3 py-2 text-xs"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/60 z-30"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 220 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`
          fixed top-0 left-0 h-screen z-40 flex flex-col glass-strong border-r border-cyber-green/20
          transition-transform duration-300
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        style={{ minWidth: collapsed ? 64 : 220 }}
      >
        {/* Logo */}
        <div className="p-4 border-b border-cyber-green/10 flex items-center justify-between">
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <div className="text-lg font-display font-black neon-text tracking-widest whitespace-nowrap">
                  CYBER_OS
                </div>
                <div className="text-xs font-mono text-cyber-green/40 tracking-widest">
                  v4.2.1-hardened
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setCollapsed(prev => !prev)}
            className="hidden md:flex w-8 h-8 items-center justify-center text-cyber-green/50 hover:text-cyber-green transition-colors text-sm"
          >
            {collapsed ? '›' : '‹'}
          </button>
        </div>

        {/* Operator badge */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 py-3 border-b border-cyber-green/10"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded border border-cyber-green/30 bg-cyber-green/10 flex items-center justify-center text-xs font-display text-cyber-green">
                  OP
                </div>
                <div>
                  <div className="text-xs font-mono text-cyber-green/80">OPERATOR</div>
                  <div className="text-xs font-mono text-cyber-green/30">Clearance: ALPHA</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav items */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded text-left
                  transition-all duration-200 font-mono text-xs group relative
                  ${isActive
                    ? 'bg-cyber-green/10 text-cyber-green border border-cyber-green/30'
                    : 'text-cyber-green/50 hover:text-cyber-green hover:bg-cyber-green/5 border border-transparent'}
                `}
              >
                <span className={`text-base ${isActive ? 'neon-text' : ''}`}>{item.icon}</span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="tracking-widest whitespace-nowrap">{item.label}</div>
                      <div className="text-cyber-green/30 text-xs whitespace-nowrap">{item.desc}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-cyber-green rounded-full"
                    style={{ boxShadow: '0 0 8px #00ff41' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Clock at bottom */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-3 border-t border-cyber-green/10"
            >
              <LiveClock />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status bar */}
        <div className="px-3 py-2 border-t border-cyber-green/10">
          <div className="flex items-center gap-2 justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
            {!collapsed && (
              <span className="text-xs font-mono text-cyber-green/40">SECURE</span>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
}
