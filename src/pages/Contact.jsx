// src/pages/Contact.jsx
// Secure contact / communication channel page

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CONTACT_CHANNELS = [
  { label: 'ENCRYPTED EMAIL', val: 'operator@cyberosec.net', icon: '◉', color: 'text-cyber-green' },
  { label: 'SECURE SIGNAL', val: '+1 (XXX) XXX-XXXX', icon: '◈', color: 'neon-blue' },
  { label: 'ONION ADDR', val: 'cyberop7x...onion', icon: '◆', color: 'neon-yellow' },
  { label: 'PGP KEY', val: '0xDEADBEEF 4A2F...', icon: '⬡', color: 'neon-red' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 2000);
  };

  const inputClass =
    'w-full bg-black/40 border border-cyber-green/20 rounded px-3 py-2 font-mono text-xs text-cyber-green placeholder-cyber-green/20 outline-none focus:border-cyber-green/50 focus:shadow-neon-sm transition-all duration-200';

  return (
    <div className="py-6 px-4 max-w-5xl mx-auto">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8"
      >
        <div className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1">
          // OPEN SECURE CHANNEL
        </div>
        <h2 className="text-2xl font-display font-bold neon-text">CONTACT</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {/* Status */}
          <div className="glass-strong rounded border border-cyber-green/20 p-4">
            <div className="text-xs font-mono text-cyber-green/40 mb-3 tracking-widest">OPERATOR STATUS</div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cyber-green animate-pulse shadow-neon-sm" />
              <span className="text-sm font-mono text-cyber-green/80">AVAILABLE FOR CONTRACTS</span>
            </div>
            <div className="mt-3 font-mono text-xs text-cyber-green/40">
              Response time: <span className="text-cyber-green/70">&lt; 24 hours</span>
            </div>
          </div>

          {/* Channels */}
          <div className="glass-strong rounded border border-cyber-green/20 overflow-hidden">
            <div className="px-4 py-3 border-b border-cyber-green/10 bg-black/20">
              <span className="text-xs font-display tracking-widest text-cyber-green/70">SECURE CHANNELS</span>
            </div>
            <div className="p-4 space-y-4">
              {CONTACT_CHANNELS.map((ch, i) => (
                <motion.div
                  key={ch.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <span className={`text-lg ${ch.color}`}>{ch.icon}</span>
                  <div>
                    <div className="text-xs font-mono text-cyber-green/30 tracking-wider">{ch.label}</div>
                    <div className={`text-xs font-mono ${ch.color} group-hover:brightness-125 transition-all`}>
                      {ch.val}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div className="glass rounded border border-cyber-yellow/20 p-4">
            <div className="flex items-start gap-2">
              <span className="neon-yellow text-xs mt-0.5">⚠</span>
              <div className="text-xs font-mono text-cyber-green/50 leading-relaxed">
                All communications are end-to-end encrypted using AES-256-GCM.
                Messages are auto-deleted after 72 hours.
              </div>
            </div>
          </div>
        </motion.div>

        {/* Message form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-strong rounded border border-cyber-green/20 overflow-hidden h-full">
            <div className="px-4 py-3 border-b border-cyber-green/10 bg-black/20 flex items-center justify-between">
              <span className="text-xs font-display tracking-widest text-cyber-green/70">ENCRYPTED MESSAGE</span>
              <span className="text-xs font-mono text-cyber-green/30">AES-256-GCM</span>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1 block">NAME</label>
                  <input
                    className={inputClass}
                    placeholder="OPERATOR_NAME"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1 block">EMAIL</label>
                  <input
                    className={inputClass}
                    placeholder="secure@domain.net"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1 block">SUBJECT</label>
                <input
                  className={inputClass}
                  placeholder="CONTRACT / INQUIRY / OTHER"
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                />
              </div>

              <div>
                <label className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1 block">MESSAGE</label>
                <textarea
                  className={`${inputClass} resize-none h-28`}
                  placeholder="// Enter encrypted message..."
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                />
              </div>

              {/* Submit button */}
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-4 border border-cyber-green/30 rounded bg-cyber-green/5"
                  >
                    <div className="neon-text font-display tracking-widest">◈ MESSAGE TRANSMITTED</div>
                    <div className="text-xs font-mono text-cyber-green/40 mt-1">Encrypted and delivered securely</div>
                  </motion.div>
                ) : (
                  <motion.button
                    key="btn"
                    onClick={handleSubmit}
                    disabled={status === 'sending'}
                    className="cyber-btn w-full py-3 text-sm tracking-widest"
                  >
                    {status === 'sending' ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-3 h-3 border border-cyber-green border-t-transparent rounded-full animate-spin" />
                        ENCRYPTING...
                      </span>
                    ) : '◉ TRANSMIT SECURE MESSAGE'}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
