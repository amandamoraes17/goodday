import { useEffect, useState } from "react";
import { FlameIcon, RunIcon } from "./Icons";

const WORKOUT_PHASES = [
  { min: 0, text: "AQUECIMENTO · INICIANDO TREINO" },
  { min: 30, text: "EM RITMO · CONECTANDO SUA TURMA" },
  { min: 68, text: "SPRINT FINAL · QUASE NA META" },
  { min: 98, text: "META 100% CONCLUÍDA" },
];

const RING_RADIUS = 112;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const TICK_COUNT = 48;

export function IntroPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1750;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let unmountTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Curva atlética suave: arranca forte, mantém ritmo e fecha o anel em 100%
      const eased = 1 - Math.pow(1 - t, 2.5);
      setProgress(Math.min(100, eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = prevOverflow;
          onComplete();
        }, 200);
        unmountTimer = window.setTimeout(() => {
          setDone(true);
        }, 800);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  if (done) return null;

  const pct = Math.round(progress);
  const ratio = progress / 100;
  const dashOffset = RING_CIRCUMFERENCE * (1 - ratio);

  // Posição da ponta luminosa correndo ao redor do anel
  const headAngle = -Math.PI / 2 + ratio * Math.PI * 2;
  const headX = 140 + Math.cos(headAngle) * RING_RADIUS;
  const headY = 140 + Math.sin(headAngle) * RING_RADIUS;

  // Telemetria simulada de treino
  const distanceKm = (ratio * 5.0).toFixed(1);
  const bpm = Math.round(74 + ratio * 74);
  const activeTicks = Math.round(ratio * TICK_COUNT);

  const statusText =
    [...WORKOUT_PHASES].reverse().find((s) => pct >= s.min)?.text ||
    WORKOUT_PHASES[0].text;

  return (
    <div
      className={`preloader ${exiting ? "is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Carregando treino Gooday: ${pct}%`}
    >
      <div className="preloader-grid" aria-hidden="true" />
      <div className="preloader-glow" style={{ "--load": `${pct}%` }} aria-hidden="true" />

      <div className="preloader-top">
        <span className="lp-brand">
          <span className="lp-brand-mark" aria-hidden="true">G</span>
          <span>Gooday</span>
        </span>
        <span className="preloader-status">{statusText}</span>
      </div>

      <div className="preloader-center">
        {/* ANEL DE ATIVIDADE ESPORTIVA PREENCHENDO 0 -> 100% */}
        <div className={`preloader-ring-wrap ${pct === 100 ? "is-complete" : ""}`}>
          <svg className="preloader-ring-svg" viewBox="0 0 280 280" aria-hidden="true">
            <defs>
              <linearGradient id="gdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A956F5" />
                <stop offset="55%" stopColor="#D977D8" />
                <stop offset="100%" stopColor="#FA923C" />
              </linearGradient>
              <filter id="gdRingGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Marcadores de cronômetro/pista ao redor */}
            {Array.from({ length: TICK_COUNT }).map((_, i) => {
              const a = -Math.PI / 2 + (i / TICK_COUNT) * Math.PI * 2;
              const isMajor = i % 12 === 0;
              const r1 = isMajor ? 127 : 130;
              const r2 = 136;
              const lit = i <= activeTicks;
              return (
                <line
                  key={i}
                  x1={140 + Math.cos(a) * r1}
                  y1={140 + Math.sin(a) * r1}
                  x2={140 + Math.cos(a) * r2}
                  y2={140 + Math.sin(a) * r2}
                  stroke={lit ? (i > TICK_COUNT * 0.65 ? "#FA923C" : "#B983F5") : "#23232A"}
                  strokeWidth={isMajor ? 2 : 1.2}
                  opacity={lit ? 0.95 : 0.6}
                />
              );
            })}

            {/* Trilha base do anel */}
            <circle
              cx="140"
              cy="140"
              r={RING_RADIUS}
              fill="none"
              stroke="#18181D"
              strokeWidth="12"
            />

            {/* Progresso luminoso do treino */}
            <circle
              cx="140"
              cy="140"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#gdRingGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 140 140)"
              filter="url(#gdRingGlow)"
            />

            {/* Ponto luminoso na ponta da volta */}
            {ratio > 0.02 && (
              <circle
                cx={headX}
                cy={headY}
                r="7"
                fill="#FFFFFF"
                filter="url(#gdRingGlow)"
              />
            )}
          </svg>

          <div className="preloader-ring-core">
            <span className="preloader-ring-label">
              <FlameIcon size={13} /> META DE TREINO
            </span>
            <div className="preloader-number">
              <span>{String(pct).padStart(2, "0")}</span>
              <em>%</em>
            </div>
            <span className="preloader-ring-sub">
              {distanceKm} km · {bpm} bpm
            </span>
          </div>
        </div>

        {/* PISTA HORIZONTAL COM CORREDOR AVANÇANDO ATÉ 100% */}
        <div className="preloader-track">
          <div className="preloader-track-rail">
            <div className="preloader-track-fill" style={{ width: `${progress}%` }} />
            <span
              className="preloader-runner"
              style={{ left: `${progress}%` }}
              aria-hidden="true"
            >
              <RunIcon size={18} />
            </span>
          </div>
          <div className="preloader-track-marks">
            <span>0 km</span>
            <span>2.5 km</span>
            <span>5.0 km · META</span>
          </div>
        </div>
      </div>

      <div className="preloader-bottom">
        <span>FEED · GRUPOS · EVENTOS · DESAFIOS</span>
        <span>GOODAY V1.0</span>
      </div>
    </div>
  );
}
