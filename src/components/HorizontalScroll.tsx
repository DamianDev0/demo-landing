"use client";

import { useEffect, useRef, ReactNode, ReactElement } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HorizontalScrollProps {
  items: ReactNode[];
  speed?: number;
  snap?: boolean;
  className?: string;
}

export default function HorizontalScroll({
  items,
  speed = 1,
  snap = true,
  className = "",
}: Readonly<HorizontalScrollProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".horizontal-section");

      if (sections.length === 0) return;

      const scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: speed,
          snap: snap ? 1 / (sections.length - 1) : undefined,
          end: () => `+=${scrollRef.current?.offsetWidth || 0}`,
          anticipatePin: 1,
        },
      });

      return () => {
        scrollTween.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, [items.length, speed, snap]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={scrollRef} className="flex w-fit">
        {items.map((item, index) => {
          const key =
            (item as ReactElement)?.key?.toString() ??
            `horizontal-section-${index}`;

          return (
            <div
              key={key}
              className="horizontal-section min-w-screen h-screen flex items-center justify-center flex-shrink-0"
            >
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
}
