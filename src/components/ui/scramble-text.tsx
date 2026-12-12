"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScramble } from "use-scramble";

interface ScrambleTextProps {
  children: string;
  className?: string;
  tag?: "span" | "p" | "h1" | "h2" | "h3";
  playOnMount?: boolean;
  speed?: number;
  tick?: number;
  step?: number;
  chance?: number;
  scramble?: number;
  seed?: number;
  range?: { 0: number; 1: number } & number[];
  multiline?: boolean;
  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
}

const DEFAULT_OPTIONS = {
  speed: 0.45,
  tick: 1,
  step: 1,
  chance: 1,
  scramble: 6,
  seed: 2,
  range: Object.assign([65, 125], { 0: 65, 1: 125 }) as { 0: number; 1: number } & number[],
};

function ScrambleTextAnimated({
  text,
  className = "",
  multiline = false,
  onAnimationStart,
  onAnimationEnd,
}: {
  text: string;
  className?: string;
  multiline?: boolean;
  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
}) {
  const { ref, replay } = useScramble({
    text,
    playOnMount: false,
    speed: DEFAULT_OPTIONS.speed,
    tick: DEFAULT_OPTIONS.tick,
    step: DEFAULT_OPTIONS.step,
    chance: DEFAULT_OPTIONS.chance,
    scramble: DEFAULT_OPTIONS.scramble,
    seed: DEFAULT_OPTIONS.seed,
    range: DEFAULT_OPTIONS.range,
    onAnimationStart,
    onAnimationEnd,
  });

  const prefersReducedMotion = useRef(false);
  const cooldownRef = useRef<number>(Date.now());
  const replayRef = useRef(replay);
  replayRef.current = replay;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mediaQuery.matches;

    const handleChange = () => {
      prefersReducedMotion.current = mediaQuery.matches;
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const handleAnimationStart = useCallback(() => {
    onAnimationStart?.();
  }, [onAnimationStart]);

  const handleAnimationEnd = useCallback(() => {
    onAnimationEnd?.();
  }, [onAnimationEnd]);

  const handleTabReturn = useCallback(() => {
    const now = Date.now();
    if (now - cooldownRef.current > 2000) {
      cooldownRef.current = now;
      replayRef.current();
    }
  }, []);

  useEffect(() => {
    let rafId: number;
    rafId = requestAnimationFrame(() => {
      replayRef.current();
      cooldownRef.current = Date.now();
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        handleTabReturn();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [handleTabReturn]);

  if (prefersReducedMotion.current) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  const wrapperClass = multiline ? "relative block" : "relative inline-block";
  const animatedClass = multiline
    ? "absolute inset-0 overflow-hidden aria-live-polite"
    : "absolute inset-0 overflow-hidden whitespace-nowrap aria-live-polite";
  const cloneClass = multiline ? "invisible" : "invisible whitespace-nowrap";

  return (
    <span className={wrapperClass} aria-hidden="true">
      <span className={cloneClass} aria-hidden="true">
        {text}
      </span>
      <span ref={ref} className={`${className} ${animatedClass}`} />
    </span>
  );
}

export function ScrambleText({
  children,
  className = "",
  tag: Tag = "span",
  playOnMount = false,
  speed = DEFAULT_OPTIONS.speed,
  tick = DEFAULT_OPTIONS.tick,
  step = DEFAULT_OPTIONS.step,
  chance = DEFAULT_OPTIONS.chance,
  scramble = DEFAULT_OPTIONS.scramble,
  seed = DEFAULT_OPTIONS.seed,
  range = DEFAULT_OPTIONS.range,
  multiline = false,
  onAnimationStart,
  onAnimationEnd,
}: ScrambleTextProps) {
  const animatedRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (playOnMount && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;
      animatedRef.current?.querySelector("span")?.dispatchEvent(new Event("animationstart"));
    }
  }, [playOnMount]);

  return (
    <Tag className={className}>
      <ScrambleTextAnimated
        text={children}
        multiline={multiline}
        onAnimationStart={onAnimationStart}
        onAnimationEnd={onAnimationEnd}
      />
    </Tag>
  );
}