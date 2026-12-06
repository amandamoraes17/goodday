import { useEffect, useRef } from "react";

/**
 * Fragmento vivo da mesma esfera orgânica pixelada posicionado nos cantos
 * esquerdo ou direito ao longo das seções da página.
 * Só renderiza enquanto está visível no viewport (IntersectionObserver).
 */
export function PixelOrbCorner({ side = "right", accent = "violet", phase = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const glowCanvas = document.createElement("canvas");
    const glowCtx = glowCanvas.getContext("2d");
    if (!glowCtx) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = 440;
    const cell = 7;
    const grid = Math.ceil(size / cell);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    glowCanvas.width = grid;
    glowCanvas.height = grid;
    const glowImg = glowCtx.createImageData(grid, grid);

    let rafId = 0;
    let isVisible = false;
    const startTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(canvas);

    const render = (now) => {
      if (isVisible) {
        const t = (prefersReduced ? 1.8 : (now - startTime) * 0.00065) + phase;
        ctx.clearRect(0, 0, size, size);

        // Centro deslocado para fora da borda para mostrar um "pedaço" orgânico da esfera
        const cx = side === "right" ? grid * 0.92 : grid * 0.08;
        const cy = grid * 0.5;
        const sphereR = grid * 0.62;

        const data = glowImg.data;
        const dots = [];

        for (let gy = 0; gy < grid; gy++) {
          const dy = gy - cy;
          for (let gx = 0; gx < grid; gx++) {
            const dx = gx - cx;
            const dist = Math.hypot(dx, dy);
            const angle = Math.atan2(dy, dx);

            const morph =
              Math.sin(angle * 2 + t * 1.05) * 0.12 +
              Math.cos(angle * 3 - t * 0.8) * 0.09 +
              Math.sin(angle * 5 + t * 0.55) * 0.045;

            const rLocal = sphereR * (1 + morph);
            const normR = dist / Math.max(1, rLocal);

            let rim = 0;
            if (normR < 1.0) {
              rim = Math.pow(normR, 3.8) * 0.85;
            } else {
              const outer = (normR - 1.0) / 0.34;
              rim = Math.exp(-outer * outer * 2.5) * 0.85;
            }

            // Fade suave nas bordas do canvas para nunca parecer um quadrado cortado
            const edgeY = 1 - Math.pow(Math.abs((gy / grid) * 2 - 1), 3.2);
            const edgeX =
              side === "right"
                ? Math.min(1, gx / (grid * 0.35))
                : Math.min(1, (grid - gx) / (grid * 0.35));

            const intensity = Math.min(1, rim * edgeY * edgeX * (0.76 + 0.24 * Math.sin(angle * 2 - t)));
            const idx = (gy * grid + gx) * 4;

            if (intensity < 0.05) {
              data[idx] = 0;
              data[idx + 1] = 0;
              data[idx + 2] = 0;
              data[idx + 3] = 0;
              continue;
            }

            const waveMix = 0.5 + 0.5 * Math.sin(angle * 1.8 - t * 0.8);
            const orangeBias =
              accent === "orange"
                ? 0.45 + waveMix * 0.45
                : Math.pow(waveMix, 2.2) * 0.42;

            const r = Math.min(255, Math.round(145 * (1 - orangeBias) + 250 * orangeBias + intensity * 30));
            const g = Math.min(255, Math.round(70 * (1 - orangeBias) + 146 * orangeBias + intensity * 18));
            const b = Math.min(255, Math.round(248 * (1 - orangeBias) + 60 * orangeBias));
            const a = Math.min(255, Math.round(intensity * 195));

            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = a;

            dots.push(gx, gy, r, g, b, intensity);
          }
        }

        glowCtx.putImageData(glowImg, 0, 0);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.filter = "blur(22px)";
        ctx.globalAlpha = 0.44;
        ctx.drawImage(glowCanvas, 0, 0, size, size);
        ctx.restore();

        const maxDot = cell - 2.3;
        for (let i = 0; i < dots.length; i += 6) {
          const gx = dots[i];
          const gy = dots[i + 1];
          const r = dots[i + 2];
          const g = dots[i + 3];
          const b = dots[i + 4];
          const intensity = dots[i + 5];

          const dSize = Math.max(1.4, maxDot * (0.4 + intensity * 0.6));
          const px = gx * cell + (cell - dSize) * 0.5;
          const py = gy * cell + (cell - dSize) * 0.5;

          ctx.fillStyle = `rgba(${r},${g},${b},${(intensity * 0.78).toFixed(3)})`;
          ctx.fillRect(px, py, dSize, dSize);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [side, accent, phase]);

  return (
    <div className={`orb-corner orb-corner--${side}`} aria-hidden="true">
      <canvas ref={canvasRef} className="orb-corner-canvas" />
    </div>
  );
}
