"use client";

import React, { useEffect, useState } from 'react';

export const Bubbles = () => {
  const [bubbles, setBubbles] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const createBubble = () => {
      const size = `${Math.random() * 40 + 10}px`;
      const left = `${Math.random() * 100}%`;
      const animationDuration = `${Math.random() * 10 + 8}s`;
      const animationDelay = `${Math.random() * 5}s`;

      return (
        <div
          key={Date.now() + Math.random()}
          className="bubble"
          style={{
            width: size,
            height: size,
            left,
            animationDuration,
            animationDelay,
          }}
        />
      );
    };

    const interval = setInterval(() => {
      if (bubbles.length < 20) {
        setBubbles(prev => [...prev, createBubble()]);
      }
    }, 1000);

    // Clean up old bubbles
    const cleanupInterval = setInterval(() => {
        setBubbles(prev => prev.slice(Math.max(prev.length - 20, 0)));
    }, 15000);


    return () => {
        clearInterval(interval);
        clearInterval(cleanupInterval);
    }
  }, [bubbles.length]);

  return <>{bubbles}</>;
};
