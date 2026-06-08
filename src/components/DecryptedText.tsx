"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: "hover" | "view" | "click";
  clickMode?: "once" | "toggle";
  revealDirection?: "start" | "end" | "center";
  sequential?: boolean;
  useOriginalCharsOnly?: boolean;
}

export default function DecryptedText({
  text,
  speed = 50,
  maxIterations = 10,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+",
  className = "",
  parentClassName = "",
  encryptedClassName = "",
  animateOn = "hover",
  clickMode = "once",
  revealDirection = "start",
  sequential = false,
  useOriginalCharsOnly = false,
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set());
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  // Character pool based on options
  const charPool = useMemo(() => {
    if (useOriginalCharsOnly) {
      const unique = Array.from(new Set(text.replace(/\s/g, "")));
      return unique.length > 0 ? unique.join("") : characters;
    }
    return characters;
  }, [text, characters, useOriginalCharsOnly]);

  // Pre-calculate the order of character reveals
  const getRevealOrder = useMemo(() => {
    const indices = Array.from({ length: text.length }, (_, i) => i);
    if (revealDirection === "end") {
      return indices.reverse();
    }
    if (revealDirection === "center") {
      const order: number[] = [];
      const mid = Math.floor(text.length / 2);
      let left = mid - 1;
      let right = mid;
      while (left >= 0 || right < text.length) {
        if (right < text.length) {
          order.push(right);
          right++;
        }
        if (left >= 0) {
          order.push(left);
          left--;
        }
      }
      return order;
    }
    return indices;
  }, [text.length, revealDirection]);

  // Safe animation trigger
  const startAnimation = () => {
    setIsAnimating((prev) => {
      if (prev) return prev;
      setRevealedIndices(new Set());
      return true;
    });
  };

  // Client-side mount confirmation
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Initialize display text exactly once upon client mount
  useEffect(() => {
    if (!isMounted) return;

    if (animateOn === "hover") {
      setDisplayText(text);
    } else {
      const initial = text
        .split("")
        .map((char) => (char === " " ? " " : charPool[Math.floor(Math.random() * charPool.length)]))
        .join("");
      setDisplayText(initial);
    }
  }, [isMounted, text, animateOn, charPool]);

  // Scrambling interval loop
  useEffect(() => {
    if (!isAnimating) return;

    const iterations = new Array(text.length).fill(0);
    const currentRevealed = new Set<number>();

    // Spaces are immediately revealed
    text.split("").forEach((char, idx) => {
      if (char === " ") {
        currentRevealed.add(idx);
      }
    });

    const intervalId = setInterval(() => {
      if (sequential) {
        const nextIndexToReveal = getRevealOrder.find((idx) => !currentRevealed.has(idx));
        if (nextIndexToReveal !== undefined) {
          iterations[nextIndexToReveal]++;
          if (iterations[nextIndexToReveal] >= maxIterations) {
            currentRevealed.add(nextIndexToReveal);
          }
        }
      } else {
        getRevealOrder.forEach((idx) => {
          if (!currentRevealed.has(idx)) {
            iterations[idx]++;
            if (iterations[idx] >= maxIterations) {
              currentRevealed.add(idx);
            }
          }
        });
      }

      // Generate current scrambled string
      const nextText = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (currentRevealed.has(idx)) return char;
          return charPool[Math.floor(Math.random() * charPool.length)];
        })
        .join("");

      setDisplayText(nextText);
      setRevealedIndices(new Set(currentRevealed));

      // Terminate once fully decrypted
      const allRevealed = text.split("").every((char, idx) => char === " " || currentRevealed.has(idx));
      if (allRevealed) {
        clearInterval(intervalId);
        setIsAnimating(false);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [isAnimating, text, speed, maxIterations, charPool, sequential, getRevealOrder]);

  // Viewport trigger
  useEffect(() => {
    if (!isMounted || animateOn !== "view") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isMounted, animateOn]);

  const handleMouseEnter = () => {
    if (animateOn === "hover") {
      startAnimation();
    }
  };

  const handleClick = () => {
    if (animateOn === "click") {
      if (clickMode === "once" && revealedIndices.size === text.length) {
        return;
      }
      startAnimation();
    }
  };

  // SSR Safe render fallback
  if (!isMounted) {
    return <span className={parentClassName}>{text}</span>;
  }

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      className={parentClassName}
      style={{ cursor: animateOn === "click" ? "pointer" : "default" }}
    >
      {displayText.split("").map((char, index) => {
        const isRevealed = char === " " || revealedIndices.has(index);
        const spanClass = isRevealed ? className : encryptedClassName;
        return (
          <span key={index} className={spanClass}>
            {char}
          </span>
        );
      })}
    </span>
  );
}
