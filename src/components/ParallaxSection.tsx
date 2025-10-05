'use client';
import { useEffect, useRef, ReactNode, CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down';
  className?: string;
  style?: CSSProperties;
}

export default function ParallaxSection({ 
  children, 
  speed = 0.5,
  direction = 'up',
  className = '',
  style = {}
}: Readonly<ParallaxSectionProps>) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      const yMovement = direction === 'up' ? -1 : 1;

      gsap.to(sectionRef.current, {
        y: () => window.innerHeight * speed * yMovement,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [speed, direction]);

  return (
    <div 
      ref={sectionRef} 
      className={`parallax-section ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}