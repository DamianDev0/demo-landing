'use client';
import { useEffect, useRef, DependencyList } from 'react';
import gsap from 'gsap';

type GSAPCallback = () => void | gsap.core.Tween | gsap.core.Timeline;

export const useGSAP = (
  callback: GSAPCallback,
  deps: DependencyList = []
): React.RefObject<gsap.Context | null> => {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    contextRef.current = gsap.context(() => {
      callback();
    });

    return () => {
      contextRef.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return contextRef;
};

export const useGSAPRef = () => {
  const ref = useRef<HTMLElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const currentAnimation = animationRef.current;

    return () => {
      currentAnimation?.kill(); 
    };
  }, []);

  return { ref, animationRef };
};
