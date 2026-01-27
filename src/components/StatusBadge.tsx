import { useState, useEffect, useRef } from 'react';

export default function StatusBadge() {
  const [text, setText] = useState('Exploring opportunities');
  const [fade, setFade] = useState(true);
  const [containerWidth, setContainerWidth] = useState<number | 'auto'>('auto');
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // 1. Logic for Time/Status
    const hour = new Date().getHours();
    const isNight = hour >= 20 || hour < 6;

    const statuses = [
      'Exploring opportunities',
      'Moding Satisfactory',
      'Tweaking my Vim config',
      'Making tomato bisque',
    ];

    if (isNight) {
      statuses.push('Exploring Dungeons');
    }

    let currentIndex = 0;

    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        currentIndex = (currentIndex + 1) % statuses.length;
        const newText = statuses[currentIndex];
        setText(newText);
        setFade(true);
      }, 500);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  // 2. The Precision Math
  useEffect(() => {
    if (textRef.current) {
      // 16px (pl) + 8px (icon) + 8px (gap) + text + 16px (pr)
      const paddingX = 32; // px-4 * 2
      const iconSize = 8; // w-2
      const gap = 8; // mr-2

      // We add a tiny 1px buffer just to prevent sub-pixel wrapping on some screens
      const newWidth =
        textRef.current.offsetWidth + paddingX + iconSize + gap + 1;

      setContainerWidth(newWidth);
    }
  }, [text]);

  return (
    <div
      className='inline-flex items-center justify-start px-4 h-8 rounded-full bg-slate-900 border border-slate-800 transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap'
      style={{ width: containerWidth }}
    >
      {/* Icon: Pinned Left */}
      <span className='relative flex h-2 w-2 flex-shrink-0 mr-2'>
        <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75'></span>
        <span className='relative inline-flex rounded-full h-2 w-2 bg-emerald-500'></span>
      </span>

      {/* Visible Text */}
      <span
        className={`text-slate-400 text-sm font-medium transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
      >
        {text}
      </span>

      {/* Ghost Text (Hidden Measurement) */}
      <span
        ref={textRef}
        className='absolute invisible text-sm font-medium whitespace-nowrap'
        aria-hidden='true'
      >
        {text}
      </span>
    </div>
  );
}
