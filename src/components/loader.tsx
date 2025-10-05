"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleProgress(prev: number) {
      if (prev >= 100) {
        clearInterval(interval);
        setTimeout(() => onComplete(), 500);
        return 100;
      }
      return prev + 1;
    }

    const interval = setInterval(() => {
      setProgress(handleProgress);
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <StyledWrapper>
      <div className="loader-wrapper">
        <div className="text-container">
          {"Loading".split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="loader-letter">
              {letter}
            </span>
          ))}
        </div>
        <div className="loader" />
        <div className="progress">{progress}%</div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .loader-wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 200px;
    height: 200px;
    font-family: "Inter", sans-serif;
    font-size: 1.4em;
    font-weight: 400;
    color: white;
    border-radius: 50%;
    background-color: transparent;
    user-select: none;
  }

  .text-container {
    position: relative;
    z-index: 2;
  }

  .loader {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background-color: transparent;
    animation: loader-rotate 2s linear infinite;
    z-index: 0;
  }

  .progress {
    margin-top: 1rem;
    font-size: 1.1rem;
    font-weight: 500;
    color: white;
    opacity: 0.85;
  }

  /* 🎨 Animación con degradado naranja → rosado */
  @keyframes loader-rotate {
    0% {
      transform: rotate(0deg);
      box-shadow: 0 10px 20px 0 #fff inset, 0 20px 30px 0 #ff9966 inset,
        0 60px 60px 0 #ff5e62 inset;
    }
    50% {
      transform: rotate(180deg);
      box-shadow: 0 10px 20px 0 #fff inset, 0 20px 10px 0 #ff9966 inset,
        0 40px 60px 0 #ff5e62 inset;
    }
    100% {
      transform: rotate(360deg);
      box-shadow: 0 10px 20px 0 #fff inset, 0 20px 30px 0 #ff9966 inset,
        0 60px 60px 0 #ff5e62 inset;
    }
  }

  .loader-letter {
    display: inline-block;
    opacity: 0.4;
    transform: translateY(0);
    animation: loader-letter-anim 2s infinite;
    z-index: 1;
  }

  .loader-letter:nth-child(1) {
    animation-delay: 0s;
  }
  .loader-letter:nth-child(2) {
    animation-delay: 0.1s;
  }
  .loader-letter:nth-child(3) {
    animation-delay: 0.2s;
  }
  .loader-letter:nth-child(4) {
    animation-delay: 0.3s;
  }
  .loader-letter:nth-child(5) {
    animation-delay: 0.4s;
  }
  .loader-letter:nth-child(6) {
    animation-delay: 0.5s;
  }
  .loader-letter:nth-child(7) {
    animation-delay: 0.6s;
  }

  @keyframes loader-letter-anim {
    0%,
    100% {
      opacity: 0.4;
      transform: translateY(0);
    }
    20% {
      opacity: 1;
      transform: scale(1.2);
    }
    40% {
      opacity: 0.7;
      transform: translateY(0);
    }
  }
`;

export default Loader;
