'use client';

import { useEffect, useState } from 'react';
import { Typewriter } from 'react-simple-typewriter';

type Props = {
    words: string[ ];
    className?: string;
    loop: number;
    cursorStyle: string;
    typeSpeed: number;
    deleteSpeed: number;
    delaySpeed: number;
  };

const TypeWriterText = ({ words, className, loop, cursorStyle, typeSpeed, deleteSpeed, delaySpeed }: Props) => {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  if (reduceMotion) {
    return (
      <span dir="rtl" className={`whitespace-nowrap ${className}`}>
        {words[0]}
      </span>
    );
  }

  return (
    <span dir="rtl" className={`whitespace-nowrap ${className}`}>
      <Typewriter
        words={words}
        loop={loop}
        cursor
        cursorStyle={cursorStyle}
        typeSpeed={typeSpeed}
        deleteSpeed={deleteSpeed}
        delaySpeed={delaySpeed}
      />
    </span>
  );
};

export default TypeWriterText;
