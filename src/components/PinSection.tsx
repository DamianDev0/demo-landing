'use client';
import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PinSectionProps {
  children: ReactNode;
  pinDuration?: number;
  animateContent?: boolean;
  className?: string;
}

export default function PinSection({ 
  children, 
  pinDuration = 2000,
  animateContent = true,
  className = ''
}: Readonly<PinSectionProps>) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      // Pin the section
      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: true,
        start: 'top top',
        end: `+=${pinDuration}`,
        scrub: true,
        anticipatePin: 1,
      });

      // Animate content if enabled
      if (animateContent && contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { 
            opacity: 0, 
            scale: 0.8,
            y: 50 
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'center center',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [pinDuration, animateContent]);

  return (
    <div 
      ref={sectionRef} 
      className={`h-screen flex items-center justify-center ${className}`}
    >
      <div ref={contentRef} className="content">
        {children}
      </div>
    </div>
  );
}