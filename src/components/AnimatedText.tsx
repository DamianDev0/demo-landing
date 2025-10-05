'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
  trigger?: 'load' | 'scroll';
}

export default function AnimatedText({ 
  text, 
  className = '',
  stagger = 0.03,
  trigger = 'load'
}: Readonly<AnimatedTextProps>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      const chars = containerRef.current.querySelectorAll('.char');

      if (trigger === 'scroll') {
        gsap.from(chars, {
          opacity: 0,
          y: 50,
          rotationX: -90,
          stagger: stagger,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        });
      } else {
        gsap.from(chars, {
          opacity: 0,
          y: 50,
          rotationX: -90,
          stagger: stagger,
          ease: 'back.out(1.7)',
          delay: 0.2,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [stagger, trigger]);

  return (
    <div ref={containerRef} className={`animated-text ${className}`}>
      {text.split('').map((char, index) => (
        <span 
          key={`${char}-${index}`} 
          className="char inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}