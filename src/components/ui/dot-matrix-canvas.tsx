"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface DotMatrixCanvasProps {
  src: string;
  alt: string;
  cellSize?: number; // em CSS pixels, padrão 10
  gap?: number; // porcentagem de espaçamento entre 0 e 60, padrão 10
  contrast?: number; // multiplicador de contraste, padrão 1.15
  className?: string;
}

/** Luminance midpoint used for contrast adjustment */
const MIDPOINT = 0.5;
/** Perceptual gamma exponent for dot density (matches human vision response) */
const DENSITY_EXPONENT = 0.85;
/** Minimum visible radius in CSS pixels (sub-pixel threshold) */
const MIN_VISIBLE_RADIUS = 0.2;
/** Default theme luminance threshold for light/dark detection */
const LIGHT_THEME_THRESHOLD = 0.5;
/**
 * Noise-cut threshold for the light theme. Sampled pixels above this
 * luminance are treated as background and emit no dot, removing residual
 * speckles on light backgrounds.
 */
const LUMINANCE_THRESHOLD = 0.88;
/** Gamma exponent applied in the light theme to open midtones. */
const GAMMA_LIGHT = 1.25;
/** Cap device pixel ratio so retina screens don't over-size the canvas. */
const MAX_DPR = 2;
/** Offscreen sampling resolution for the luminance matrix (small, fixed). */
const SAMPLE_COLS = 60;
const SAMPLE_ROWS = 80;

function parseRgbLuminance(rgbString: string): number {
  const match = rgbString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (!match) return MIDPOINT;
  const [, r, g, b] = match.map(Number);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number
): void {
  const imgAspect = img.width / img.height;
  const targetAspect = targetWidth / targetHeight;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX = 0;
  let offsetY = 0;

  if (imgAspect > targetAspect) {
    drawHeight = targetHeight;
    drawWidth = targetHeight * imgAspect;
    offsetX = (targetWidth - drawWidth) / 2;
  } else {
    drawWidth = targetWidth;
    drawHeight = targetWidth / imgAspect;
    offsetY = (targetHeight - drawHeight) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

/**
 * Amostra a luminância da imagem uma única vez em uma offscreen pequena e
 * retorna um Float32Array com um valor de luminância por célula.
 * Reusado em resize e troca de tema — nenhuma nova chamada a getImageData.
 */
function sampleLuminanceMatrix(
  img: HTMLImageElement,
  cols: number,
  rows: number
): Float32Array {
  const offscreen = document.createElement("canvas");
  offscreen.width = cols;
  offscreen.height = rows;
  const offscreenCtx = offscreen.getContext("2d", { alpha: false });
  if (!offscreenCtx) return new Float32Array(cols * rows);

  drawImageCover(offscreenCtx, img, cols, rows);
  const data = offscreenCtx.getImageData(0, 0, cols, rows).data;
  const matrix = new Float32Array(cols * rows);
  for (let i = 0; i < cols * rows; i++) {
    const base = i * 4;
    const r = data[base];
    const g = data[base + 1];
    const b = data[base + 2];
    matrix[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return matrix;
}

export function DotMatrixCanvas({
  src,
  alt,
  cellSize = 10,
  gap = 10,
  contrast = 1.15,
  className,
}: DotMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const mutationObserverRef = useRef<MutationObserver | null>(null);
  const mediaQueryRef = useRef<MediaQueryList | null>(null);
  const layoutTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intersectionObserverRef = useRef<IntersectionObserver | null>(null);
  const renderTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRenderingRef = useRef(false);
  const pendingRenderRef = useRef(false);
  const luminanceMatrixRef = useRef<Float32Array | null>(null);
  const sampledColsRef = useRef<number>(0);
  const sampledRowsRef = useRef<number>(0);

  const doRender = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || isRenderingRef.current) {
      pendingRenderRef.current = true;
      return;
    }

    isRenderingRef.current = true;

    try {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        isRenderingRef.current = false;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const canvasWidth = Math.round(rect.width * dpr);
      const canvasHeight = Math.round(rect.height * dpr);

      if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
      }

      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const styles = getComputedStyle(canvas);
      const ink = styles.color;
      const paper = styles.backgroundColor;

      const paperLuminance = parseRgbLuminance(paper);
      const isLightTheme = paperLuminance > LIGHT_THEME_THRESHOLD;

      const cols = Math.max(1, Math.round(rect.width / cellSize));
      const rows = Math.max(1, Math.round(rect.height / cellSize));

      if (!imageRef.current) {
        imageRef.current = await loadImage(src);
      }
      const img = imageRef.current;

      // Amostra a matriz de luminância uma única vez após o load da imagem.
      // Resize e troca de tema reusam essa matriz — nenhuma nova getImageData.
      const needsResample =
        !luminanceMatrixRef.current ||
        sampledColsRef.current !== cols ||
        sampledRowsRef.current !== rows;

      if (needsResample) {
        luminanceMatrixRef.current = sampleLuminanceMatrix(img, cols, rows);
        sampledColsRef.current = cols;
        sampledRowsRef.current = rows;
      }
      const matrix = luminanceMatrixRef.current;
      if (!matrix) {
        isRenderingRef.current = false;
        return;
      }

      ctx.clearRect(0, 0, rect.width, rect.height);

      ctx.fillStyle = ink;

      const cellW = rect.width / cols;
      const cellH = rect.height / rows;
      const maxDiameter = Math.min(cellW, cellH) * (1 - gap / 100);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          const lum = matrix[index];
          const adjusted = Math.min(1, Math.max(0, (lum - MIDPOINT) * contrast + MIDPOINT));

          let density: number;
          if (isLightTheme) {
            // Halftone de impressão: sombras = pontos maiores, altas luzes = sumem.
            const gammaAdjusted = Math.pow(adjusted, GAMMA_LIGHT);
            density = 1 - gammaAdjusted;
            // Corte de ruído: fundo claro (acima do threshold) não gera ponto.
            if (lum > LUMINANCE_THRESHOLD) density = 0;
          } else {
            density = adjusted;
          }

          const radius = (maxDiameter * Math.pow(density, DENSITY_EXPONENT)) / 2;

          if (radius >= MIN_VISIBLE_RADIUS) {
            const x = col * cellW + cellW / 2;
            const y = row * cellH + cellH / 2;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("DotMatrixCanvas render error:", error);
      }
    } finally {
      isRenderingRef.current = false;
      if (pendingRenderRef.current) {
        pendingRenderRef.current = false;
        requestAnimationFrame(doRender);
      }
    }
  }, [src, cellSize, gap, contrast]);

  const scheduleRender = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    animationRef.current = requestAnimationFrame(doRender);
  }, [doRender]);

  // Debounced resize render: evita thrashing em resize contínuo.
  const debouncedResizeRender = useCallback(() => {
    if (renderTimeoutRef.current) {
      clearTimeout(renderTimeoutRef.current);
    }
    renderTimeoutRef.current = setTimeout(() => {
      scheduleRender();
    }, 150);
  }, [scheduleRender]);

  useEffect(() => {
    setMounted(true);
    scheduleRender();

    const canvas = canvasRef.current;
    if (!canvas) return;

    // IntersectionObserver: pausa o trabalho quando fora do viewport.
    intersectionObserverRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting) {
          if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
          }
        } else {
          scheduleRender();
        }
      },
      { threshold: 0 }
    );
    intersectionObserverRef.current.observe(canvas);

    // ResizeObserver no pai do canvas (layout inicial e mudanças de tamanho).
    resizeObserverRef.current = new ResizeObserver(debouncedResizeRender);
    resizeObserverRef.current.observe(canvas.parentElement!);

    // Fallback: render após o layout se estabilizar (pai pode não disparar ResizeObserver inicialmente).
    layoutTimeoutRef.current = setTimeout(() => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        scheduleRender();
      }
    }, 100);

    const handleThemeChange = () => {
      // Invalida a matriz amostrada para que as novas cores de tema sejam lidas.
      luminanceMatrixRef.current = null;
      scheduleRender();
    };

    // Observa a meta[name="color-scheme"] (autoridade do tema).
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      mutationObserverRef.current = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type === "attributes" && mutation.attributeName === "content") {
            handleThemeChange();
            break;
          }
        }
      });
      mutationObserverRef.current.observe(meta, { attributes: true, attributeFilter: ["content"] });
    }

    // Observa document.documentElement (style.colorScheme definido por theme-toggle.tsx).
    const htmlObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes" && (mutation.attributeName === "style" || mutation.attributeName === "class")) {
          handleThemeChange();
          break;
        }
      }
    });
    htmlObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });

    mediaQueryRef.current = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQueryRef.current.addEventListener("change", handleThemeChange);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      if (mutationObserverRef.current) {
        mutationObserverRef.current.disconnect();
      }
      if (htmlObserver) {
        htmlObserver.disconnect();
      }
      if (intersectionObserverRef.current) {
        intersectionObserverRef.current.disconnect();
      }
      if (mediaQueryRef.current) {
        mediaQueryRef.current.removeEventListener("change", handleThemeChange);
      }
      if (layoutTimeoutRef.current) {
        clearTimeout(layoutTimeoutRef.current);
      }
      if (renderTimeoutRef.current) {
        clearTimeout(renderTimeoutRef.current);
      }
      if (imageRef.current) {
        imageRef.current.onload = null;
        imageRef.current.onerror = null;
      }
    };
  }, [src, cellSize, gap, contrast, doRender, scheduleRender, debouncedResizeRender]);

  if (!mounted) {
    return (
      <canvas
        ref={canvasRef}
        className={cn("block h-full w-full bg-background text-foreground transition-none", className)}
        role="img"
        aria-label={alt}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={cn("block h-full w-full bg-background text-foreground transition-none", className)}
      role="img"
      aria-label={alt}
    />
  );
}
