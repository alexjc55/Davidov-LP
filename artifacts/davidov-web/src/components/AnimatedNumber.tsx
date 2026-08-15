import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

// Animates the numeric part of a stat string ("120", "1,500", "24/7", "15+")
// counting up when it enters the viewport. Non-numeric prefix/suffix stays as-is.

export function AnimatedNumber({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = value.match(/(\d[\d.,]*)/);
  const [text, setText] = useState(match ? value.replace(match[1], '0') : value);

  useEffect(() => {
    if (!inView || !match) return;
    const raw = match[1];
    const hasComma = raw.includes(',');
    const decimals = raw.includes('.') ? (raw.split('.')[1]?.length ?? 0) : 0;
    const target = parseFloat(raw.replace(/,/g, ''));
    if (Number.isNaN(target)) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        let s = v.toFixed(decimals);
        if (hasComma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: decimals });
        setText(value.replace(raw, s));
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={className} dir="ltr">
      {text}
    </span>
  );
}
