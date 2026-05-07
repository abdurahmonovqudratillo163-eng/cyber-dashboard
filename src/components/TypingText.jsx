// src/components/TypingText.jsx
// Reusable typewriter animation component

import { useTyping } from '../hooks/useTyping';

export default function TypingText({
  lines,
  speed = 80,
  deleteSpeed = 40,
  pause = 2000,
  className = '',
  prefix = '> ',
  showCursor = true,
}) {
  const text = useTyping(lines, speed, deleteSpeed, pause);

  return (
    <span className={`font-mono ${className}`}>
      <span className="text-cyber-green/50">{prefix}</span>
      <span>{text}</span>
      {showCursor && (
        <span
          className="inline-block w-2 h-4 bg-cyber-green ml-1 align-middle"
          style={{ animation: 'blink 1s step-end infinite' }}
        />
      )}
    </span>
  );
}
