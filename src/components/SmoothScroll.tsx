"use client";
import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

interface SmoothScrollProps {
  children: ReactNode;
  speed?: number;
  effects?: boolean;
  smoothTouch?: boolean;
}

export default function SmoothScroll({
  children,
  speed = 1,
  effects = true,
  smoothTouch = false,
}: Readonly<SmoothScrollProps>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let smoother: ScrollSmoother | null = null;

    const initSmoother = () => {
      if (scrollerRef.current && contentRef.current) {
        smoother = ScrollSmoother.create({
          wrapper: scrollerRef.current,
          content: contentRef.current,
          smooth: speed,
          effects: effects,
          smoothTouch: smoothTouch,
        });
      }
    };

    initSmoother();

    return () => {
      smoother?.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [speed, effects, smoothTouch]);

  return (
    <div ref={scrollerRef} id="smooth-wrapper" className="overflow-hidden">
      <div ref={contentRef} id="smooth-content">
        {children}
      </div>
    </div>
  );
}
