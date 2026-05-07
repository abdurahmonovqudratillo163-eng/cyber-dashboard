// src/components/LoadingScreen.jsx
// Full-screen boot sequence loading animation

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_MESSAGES = [
  '[  0.001 ] BIOS v2.4.7 initialized',
  '[  0.045 ] Detecting hardware configuration...',
  '[  0.123 ] CPU: CyberCore i9-X @ 4.8GHz [16 cores]',
  '[  0.201 ] RAM: 128GB DDR5 ECC [VERIFIED]',
  '[  0.344 ] Mounting encrypted volumes... [AES-256-XTS]',
  '[  0.512 ] Loading kernel: CyberOS 4.2.1-hardened',
  '[  0.678 ] Starting network daemon...',
  '[  0.834 ] Initializing firewall rules [1337 active]',
  '[  1.012 ] Connecting to secure proxy...',
  '[  1.234 ] VPN tunnel established [WireGuard]',
  '[  1.456 ] Loading threat intelligence database...',
  '[  1.689 ] System integrity check... [PASSED]',
  '[  1.901 ] All subsystems nominal.',
  '[  2.000 ] Welcome, OPERATOR. Access granted.',
];

export default function LoadingScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_MESSAGES.length) {
        setVisibleLines(prev => [...prev, BOOT_MESSAGES[i]]);
        setProgress(Math.round(((i + 1) / BOOT_MESSAGES.length) * 100));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 500);
      }
    }, 130);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 grid-overlay opacity-30" />

          {/* Scan line */}
          <div
            className="absolute left-0 right-0 h-px bg-cyber-green opacity-20 pointer-events-none"
            style={{
              animation: 'scan 3s linear infinite',
              boxShadow: '0 0 20px #00ff41',
            }}
          />

          {/* Logo */}
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="text-4xl md:text-6xl font-display font-black tracking-widest neon-text mb-2"
            >
              CYBER<span className="text-white/20">_</span>OS
            </div>
            <div className="text-xs tracking-[0.4em] text-cyber-green/60 font-mono">
              SECURE OPERATING ENVIRONMENT v4.2.1
            </div>
          </motion.div>

          {/* Terminal boot log */}
          <div className="w-full max-w-2xl mx-4 mb-6">
            <div className="glass-strong rounded border border-cyber-green/20 p-4 h-48 overflow-hidden font-mono text-xs">
              <AnimatePresence>
                {visibleLines.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`leading-6 ${
                      line.includes('PASSED') || line.includes('granted') || line.includes('nominal')
                        ? 'text-cyber-green neon-text-sm'
                        : line.includes('VERIFIED') || line.includes('established')
                        ? 'text-cyber-blue neon-blue'
                        : 'text-cyber-green/70'
                    }`}
                  >
                    {line}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-2xl mx-4">
            <div className="flex justify-between text-xs font-mono text-cyber-green/60 mb-2">
              <span>LOADING SYSTEM...</span>
              <span>{progress}%</span>
            </div>
            <div className="cyber-progress h-2 relative overflow-hidden">
              <motion.div
                className="cyber-progress-fill h-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
              {/* Shimmer */}
              <div
                className="absolute inset-0 loading-bar"
                style={{ width: '25%' }}
              />
            </div>
          </div>

          {/* Corner decorations */}
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-6 h-6 border-cyber-green opacity-40`}
              style={{
                borderTop: i < 2 ? '2px solid #00ff41' : 'none',
                borderBottom: i >= 2 ? '2px solid #00ff41' : 'none',
                borderLeft: i % 2 === 0 ? '2px solid #00ff41' : 'none',
                borderRight: i % 2 === 1 ? '2px solid #00ff41' : 'none',
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
