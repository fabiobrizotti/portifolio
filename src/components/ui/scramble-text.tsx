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
  speed: 0.15,
  tick: 1,
  step: 1,
  chance: 1,
  scramble: 6,
  seed: 2,
  // A-Z apenas (65-90): exclui "_" (95) e glyphs de largura discrepante,
  // evitando layout shift durante o scramble de títulos curtos.
  range: [65, 90] as { 0: number; 1: number } & number[],
};

function ScrambleTextAnimated({
  text,
  className = "",
  multiline = false,
  speed = DEFAULT_OPTIONS.speed,
  tick = DEFAULT_OPTIONS.tick,
  step = DEFAULT_OPTIONS.step,
  chance = DEFAULT_OPTIONS.chance,
  scramble = DEFAULT_OPTIONS.scramble,
  seed = DEFAULT_OPTIONS.seed,
  range = DEFAULT_OPTIONS.range,
  onAnimationStart,
  onAnimationEnd,
}: {
  text: string;
  className?: string;
  multiline?: boolean;
  speed?: number;
  tick?: number;
  step?: number;
  chance?: number;
  scramble?: number;
  seed?: number;
  range?: { 0: number; 1: number } & number[];
  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
}) {
  const { ref } = useScramble({
    text,
    playOnMount: false,
    speed,
    tick,
    step,
    chance,
    scramble,
    seed,
    range,
    onAnimationStart,
    onAnimationEnd,
  });

  const prefersReducedMotion = useRef(false);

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
      <span ref={ref} className={`${className} ${animatedClass}`}>{text}</span>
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

  // Dispara a animação exatamente uma vez no mount, somente quando playOnMount
  // for true. Nunca reinicia ao rolar, trocar tema ou voltar da aba.
  useEffect(() => {
    if (!playOnMount || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    animatedRef.current?.querySelector("span")?.dispatchEvent(new Event("animationstart"));
  }, [playOnMount]);

  return (
    <Tag className={className}>
      <ScrambleTextAnimated
        text={children}
        multiline={multiline}
        speed={speed}
        tick={tick}
        step={step}
        chance={chance}
        scramble={scramble}
        seed={seed}
        range={range}
        onAnimationStart={onAnimationStart}
        onAnimationEnd={onAnimationEnd}
      />
    </Tag>
  );
}
