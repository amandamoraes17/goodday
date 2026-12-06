import { useEffect, useRef } from "react";

/**
 * Esfera orgânica volumétrica (plasma orb) renderizada através de uma matriz fina
 * de micro-pixels + camada de bloom atmosférico.
 * Quando `revealed` passa para true (no 100% do preloader), a esfera dispara
 * uma expansão cinemática suave do núcleo até o tamanho total.
 */
export function DotMatrixHaloCanvas({ progressRef, revealed = true }) {
  const canvasRef = useRef(null);
  const revealedAtRef = useRef(revealed ? performance.now() : null);

  useEffect(() => {
    if (revealed && revealedAtRef.current === null) {
      revealedAtRef.current = performance.now();
    }
  }, [revealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return undefined;

    const glowCanvas = document.createElement("canvas");
    const glowCtx = glowCanvas.getContext("2d");

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let cell = 6;
    let cols = 0;
    let rows = 0;
    let glowImg = null;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(480, Math.floor(rect?.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cell = width < 640 ? 7 : 6;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      glowCanvas.width = cols;
      glowCanvas.height = rows;
      glowImg = glowCtx ? glowCtx.createImageData(cols, rows) : null;
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (event) => {
      pointer.tx = event.clientX / Math.max(1, window.innerWidth);
      pointer.ty = event.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const startTime = performance.now();

    const render = (now) => {
      if (isVisible && glowCtx && glowImg) {
        const t = prefersReduced ? 2.4 : (now - startTime) * 0.00075;
        const scrollP = progressRef?.current ?? 0;

        // Progresso da ignição pós-100% do preloader (0 -> 1 em ~1.1s)
        let ignite = 0;
        if (prefersReduced) {
          ignite = 1;
        } else if (revealedAtRef.current !== null) {
          const dt = Math.max(0, (now - revealedAtRef.current) / 1100);
          ignite = 1 - Math.pow(1 - Math.min(1, dt), 3.2);
        }

        pointer.x += (pointer.tx - pointer.x) * 0.055;
        pointer.y += (pointer.ty - pointer.y) * 0.055;

        ctx.fillStyle = "#020204";
        ctx.fillRect(0, 0, width, height);

        // Grade LED sutil sempre presente
        ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
        const bgStep = cell * 2;
        for (let y = cell * 0.5; y < height; y += bgStep) {
          for (let x = cell * 0.5; x < width; x += bgStep) {
            ctx.fillRect(x, y, 1.5, 1.5);
          }
        }

        if (ignite > 0.01) {
          const shiftX = width >= 960 ? Math.max(0, (scrollP - 0.58) / 0.42) * (width * 0.2) : 0;
          const cx = (width * 0.5 + shiftX + (pointer.x - 0.5) * 34) / cell;
          const cy = (height * 0.5 + (pointer.y - 0.5) * 24) / cell;

          const baseMin = Math.min(cols, rows);
          const scrollPulse = 1 + Math.sin(Math.min(1, scrollP * 1.35) * Math.PI) * 0.12;
          const igniteScale = 0.28 + ignite * 0.72;
          const sphereR = baseMin * (width < 640 ? 0.44 : 0.49) * scrollPulse * igniteScale;

          const lobe1x = cx + Math.cos(t * 0.72 + 0.3) * sphereR * 0.78;
          const lobe1y = cy + Math.sin(t * 0.58 + 0.3) * sphereR * 0.55;
          const lobe2x = cx + Math.cos(-t * 0.61 + 2.4) * sphereR * 0.74;
          const lobe2y = cy + Math.sin(-t * 0.49 + 2.4) * sphereR * 0.62;
          const lobe3x = cx + Math.cos(t * 0.45 + 4.3) * sphereR * 0.68;
          const lobe3y = cy + Math.sin(t * 0.67 + 4.3) * sphereR * 0.66;

          const data = glowImg.data;
          const pixelList = [];

          for (let gy = 0; gy < rows; gy++) {
            const dy = gy - cy;
            for (let gx = 0; gx < cols; gx++) {
              const dx = (gx - cx) * 0.92;
              const dist = Math.hypot(dx, dy);
              const angle = Math.atan2(dy, dx);

              const morph =
                Math.sin(angle * 2 + t * 1.05) * 0.11 +
                Math.cos(angle * 3 - t * 0.82) * 0.085 +
                Math.sin(angle * 5 + t * 0.64) * 0.042 +
                Math.cos(angle * 4 + t * 1.35) * 0.03;

              const rLocal = sphereR * (1 + morph);
              const normR = dist / Math.max(1, rLocal);

              let rim = 0;
              if (normR < 1.0) {
                rim = Math.pow(normR, 4.2) * 0.95;
              } else {
                const outer = (normR - 1.0) / 0.36;
                rim = Math.exp(-outer * outer * 2.4) * 0.95;
              }

              const d1 = Math.hypot(gx - lobe1x, gy - lobe1y) / (sphereR * 0.42);
              const d2 = Math.hypot(gx - lobe2x, gy - lobe2y) / (sphereR * 0.38);
              const d3 = Math.hypot(gx - lobe3x, gy - lobe3y) / (sphereR * 0.34);
              const lobes =
                Math.exp(-d1 * d1 * 2.2) * 0.38 +
                Math.exp(-d2 * d2 * 2.2) * 0.32 +
                Math.exp(-d3 * d3 * 2.2) * 0.28;

              const centerMask = Math.min(1, Math.pow(dist / (sphereR * 0.56), 2.1));
              const intensity =
                Math.min(1, (rim + lobes * centerMask) * (0.78 + 0.22 * Math.sin(angle * 2 - t * 1.1))) *
                ignite;

              const idx = (gy * cols + gx) * 4;

              if (intensity < 0.045) {
                data[idx] = 0;
                data[idx + 1] = 0;
                data[idx + 2] = 0;
                data[idx + 3] = 0;
                continue;
              }

              const warmWave = 0.5 + 0.5 * Math.sin(angle * 1.6 - t * 0.75 + 0.6);
              const orangeMix = Math.pow(warmWave, 2.4) * (0.38 + scrollP * 0.28);
              const highlight = Math.pow(intensity, 2.6) * 58;

              const r = Math.min(255, Math.round(138 * (1 - orangeMix) + 250 * orangeMix + highlight));
              const g = Math.min(255, Math.round(68 * (1 - orangeMix) + 146 * orangeMix + highlight * 0.7));
              const b = Math.min(255, Math.round(248 * (1 - orangeMix) + 64 * orangeMix + highlight * 0.45));
              const a = Math.min(255, Math.round(intensity * 235));

              data[idx] = r;
              data[idx + 1] = g;
              data[idx + 2] = b;
              data[idx + 3] = a;

              pixelList.push(gx, gy, r, g, b, intensity);
            }
          }

          glowCtx.putImageData(glowImg, 0, 0);
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.filter = "blur(24px)";
          ctx.globalAlpha = 0.52 * ignite;
          ctx.drawImage(glowCanvas, 0, 0, width, height);
          ctx.restore();

          const maxDot = cell - 2.1;
          for (let i = 0; i < pixelList.length; i += 6) {
            const gx = pixelList[i];
            const gy = pixelList[i + 1];
            const r = pixelList[i + 2];
            const g = pixelList[i + 3];
            const b = pixelList[i + 4];
            const intensity = pixelList[i + 5];

            const size = Math.max(1.5, maxDot * (0.45 + intensity * 0.55));
            const px = gx * cell + (cell - size) * 0.5;
            const py = gy * cell + (cell - size) * 0.5;

            ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(0.96, intensity * 0.98).toFixed(3)})`;
            ctx.fillRect(px, py, size, size);
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
    };
  }, [progressRef]);

  return <canvas ref={canvasRef} className="cine-canvas" aria-hidden="true" />;
}
