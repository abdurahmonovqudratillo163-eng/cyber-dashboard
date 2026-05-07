// src/components/Terminal.jsx
// Animated terminal window with auto-typing boot sequence

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { terminalLines } from '../data/fakeData';

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([]);
  const bottomRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, history]);

  // Auto-type boot sequence
  useEffect(() => {
    terminalLines.forEach(({ delay, text, color }) => {
      setTimeout(() => {
        setLines(prev => [...prev, { text, color }]);
      }, delay);
    });
  }, []);

  const handleCommand = (e) => {
    if (e.key !== 'Enter') return;
    const cmd = inputValue.trim().toLowerCase();
    if (!cmd) return;

    const responses = {
      help: ['Available commands:', '  scan  - Scan network', '  status - System status', '  clear - Clear terminal', '  whoami - Current user'],
      scan: ['Scanning 192.168.1.0/24...', '> 12 hosts found', '> 3 ports open: 22, 80, 443', '> No critical vulnerabilities'],
      status: ['CPU: 73% | RAM: 61% | NET: OK', 'Uptime: 99.7% | Threat Level: MODERATE'],
      whoami: ['OPERATOR :: ACCESS LEVEL 5 :: CLEARANCE: ALPHA'],
      clear: null,
    };

    const output = responses[cmd] || [`bash: ${cmd}: command not found`];

    if (cmd === 'clear') {
      setLines([]);
      setHistory([]);
    } else {
      setHistory(prev => [
        ...prev,
        { type: 'input', text: `operator@cyber:~$ ${inputValue}` },
        ...output.map(t => ({ type: 'output', text: t })),
      ]);
    }
    setInputValue('');
  };

  const colorClass = {
    green: 'text-cyber-green',
    blue: 'neon-blue',
    yellow: 'neon-yellow',
    red: 'neon-red',
    white: 'text-white/80',
  };

  return (
    <div className="glass-strong rounded border border-cyber-green/20 overflow-hidden shadow-card h-full flex flex-col">
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-green/10 bg-black/30">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-cyber-green/80" />
        </div>
        <span className="text-xs font-mono text-cyber-green/50 ml-2 tracking-widest">
          CYBER-TERMINAL v4.2 — operator@cyber:~
        </span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          <span className="text-xs font-mono text-cyber-green/40">CONNECTED</span>
        </div>
      </div>

      {/* Terminal body */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-6 min-h-0">
        {/* Boot sequence lines */}
        <AnimatePresence>
          {lines.map((line, i) => (
            <motion.div
              key={`boot-${i}`}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className={colorClass[line.color] || 'text-cyber-green/80'}
            >
              {line.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Command history */}
        {history.map((entry, i) => (
          <motion.div
            key={`hist-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={
              entry.type === 'input'
                ? 'text-cyber-blue neon-blue mt-2'
                : 'text-cyber-green/80'
            }
          >
            {entry.text}
          </motion.div>
        ))}

        {/* Input line */}
        {lines.length >= terminalLines.length && (
          <div className="flex items-center mt-2">
            <span className="text-cyber-blue neon-blue">operator@cyber:~$&nbsp;</span>
            <input
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleCommand}
              className="flex-1 bg-transparent text-cyber-green outline-none font-mono text-xs caret-cyber-green"
              placeholder="type 'help' for commands..."
              autoFocus
              spellCheck={false}
            />
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
