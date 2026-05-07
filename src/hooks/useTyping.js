// src/hooks/useTyping.js
// Reusable hook for typewriter animation effect

import { useState, useEffect } from 'react';

/**
 * useTyping - Animates text appearing character by character
 * @param {string[]} lines - Array of strings to type through
 * @param {number} speed - Typing speed in ms per character
 * @param {number} deleteSpeed - Deleting speed in ms per character
 * @param {number} pause - Pause duration after full word is typed
 */
export function useTyping(lines, speed = 80, deleteSpeed = 40, pause = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!lines || lines.length === 0) return;

    const currentLine = lines[lineIndex % lines.length];

    if (isPaused) {
      const timer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pause);
      return () => clearTimeout(timer);
    }

    if (isDeleting) {
      if (charIndex > 0) {
        const timer = setTimeout(() => {
          setDisplayText(currentLine.substring(0, charIndex - 1));
          setCharIndex(prev => prev - 1);
        }, deleteSpeed);
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        setLineIndex(prev => (prev + 1) % lines.length);
        return;
      }
    }

    if (charIndex < currentLine.length) {
      const timer = setTimeout(() => {
        setDisplayText(currentLine.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setIsPaused(true);
    }
  }, [charIndex, isDeleting, isPaused, lineIndex, lines, speed, deleteSpeed, pause]);

  return displayText;
}

/**
 * useCounter - Animates a number counting up
 * @param {number} target - Target number to count to
 * @param {number} duration - Duration in ms
 */
export function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

/**
 * useRealTimeClock - Returns live updating time string
 */
export function useRealTimeClock() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toTimeString().split(' ')[0]);
      setDate(now.toDateString().toUpperCase());
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return { time, date };
}
