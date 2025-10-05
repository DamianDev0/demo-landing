"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import Loader from "./loader";

export function FirstTimeLoader({ onComplete }: { readonly onComplete: () => void }) {
  const [isLoading, setIsLoading] = useState(true);
  const [showBlackTransition, setShowBlackTransition] = useState(false);
  const [hideContent, setHideContent] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carouselRef.current) {
      const carousel = carouselRef.current;
      const totalWidth = carousel.scrollWidth / 2;

      gsap.to(carousel, {
        x: -totalWidth,
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }
  }, []);

  const handleLoaderComplete = () => {
    setHideContent(true);
    setTimeout(() => setShowBlackTransition(true), 500);
    setTimeout(() => {
      setIsLoading(false);
      onComplete(); 
    }, 2000);
  };

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#e8e5f0] overflow-hidden">
      <AnimatePresence>
        {!hideContent && (
          <motion.div
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none">
              <div ref={carouselRef} className="flex whitespace-nowrap">
                {[...Array(6)].map((_, index) => {
                  const text =
                    index % 2 === 0 ? "CREATIVE DEVELOP" : "CREATIVE DESIGN";
                  return (
                    <span
                      key={`${text}-${index}`}
                      className="text-[8rem] font-black text-black/80 mx-8"
                    >
                      {text}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <Loader onComplete={handleLoaderComplete} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBlackTransition && (
          <motion.div
            className="absolute inset-0 bg-black z-50"
            initial={{ scale: 0, borderRadius: "50%" }}
            animate={{ scale: 3, borderRadius: "0%" }}
            transition={{
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1],
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
