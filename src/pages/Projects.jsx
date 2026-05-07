// src/pages/Projects.jsx
// Projects showcase + Skills section

import { motion } from 'framer-motion';
import { projects, skills } from '../data/fakeData';

const STATUS_STYLE = {
  ACTIVE: 'text-cyber-green border-cyber-green/40',
  BETA: 'neon-blue border-cyber-blue/40',
  STABLE: 'neon-yellow border-cyber-yellow/40',
};

const COLOR_MAP = {
  green: { bar: 'bg-cyber-green', text: 'text-cyber-green', glow: '0 0 6px #00ff41' },
  blue: { bar: 'bg-cyber-blue', text: 'neon-blue', glow: '0 0 6px #00d4ff' },
  yellow: { bar: 'bg-cyber-yellow', text: 'neon-yellow', glow: '0 0 6px #ffb800' },
  red: { bar: 'bg-cyber-red', text: 'neon-red', glow: '0 0 6px #ff003c' },
};

export default function Projects() {
  return (
    <div className="py-6 px-4 max-w-6xl mx-auto">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8"
      >
        <div className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1">
          // ACTIVE OPERATIONS
        </div>
        <h2 className="text-2xl font-display font-bold neon-text">PROJECTS</h2>
      </motion.div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-4 mb-12">
        {projects.map((proj, i) => {
          const c = COLOR_MAP[proj.color] || COLOR_MAP.green;
          return (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass cyber-hover rounded border border-cyber-green/15 p-5 flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-mono text-cyber-green/30 mb-1">PROJECT_{proj.id.toString().padStart(3, '0')}</div>
                  <h3 className={`text-xl font-display font-bold ${c.text}`}>{proj.name}</h3>
                </div>
                <span className={`text-xs font-mono border rounded px-2 py-0.5 ${STATUS_STYLE[proj.status] || STATUS_STYLE.ACTIVE}`}>
                  {proj.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs font-mono text-cyber-green/60 leading-relaxed">
                {proj.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {proj.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2 py-0.5 border border-cyber-green/20 text-cyber-green/50 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Progress */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-cyber-green/40">COMPLETION</span>
                  <span className={c.text}>{proj.progress}%</span>
                </div>
                <div className="cyber-progress h-1.5">
                  <motion.div
                    className={`h-full ${c.bar}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${proj.progress}%` }}
                    transition={{ duration: 1.2, delay: i * 0.1 + 0.3 }}
                    style={{ boxShadow: c.glow }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Skills section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-xs font-mono text-cyber-green/40 tracking-widest mb-1">
          // CAPABILITY MATRIX
        </div>
        <h2 className="text-2xl font-display font-bold neon-text mb-6">SKILLS</h2>

        <div className="glass-strong rounded border border-cyber-green/20 p-6">
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {skills.map((skill, i) => {
              const c = COLOR_MAP[skill.color] || COLOR_MAP.green;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.07 }}
                >
                  <div className="flex justify-between items-center mb-2 text-xs font-mono">
                    <span className="text-cyber-green/70 tracking-wider">{skill.name}</span>
                    <span className={c.text}>{skill.level}%</span>
                  </div>
                  <div className="cyber-progress h-1.5">
                    <motion.div
                      className={`h-full ${c.bar}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.6 + i * 0.07 }}
                      style={{ boxShadow: c.glow }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
