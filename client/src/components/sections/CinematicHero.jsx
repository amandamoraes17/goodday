import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/Button";
import { AppHomeMockup } from "../ui/AppHomeMockup";
import { DotMatrixHaloCanvas } from "../ui/DotMatrixHaloCanvas";
import { ArrowRightIcon, CalendarIcon, FeedIcon, TrophyIcon, UsersIcon } from "../ui/Icons";

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

export function CinematicHero({ revealed = true, stats, activities, onOpenJoin }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const progressRef = useRef(0);
  const [act, setAct] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return undefined;

    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 960;
      if (!isDesktop) {
        progressRef.current = 0;
        stage.style.setProperty("--intro-opacity", "1");
        stage.style.setProperty("--intro-y", "0px");
        stage.style.setProperty("--intro-scale", "1");
        stage.style.setProperty("--app-opacity", "1");
        stage.style.setProperty("--app-y", "0px");
        stage.style.setProperty("--app-scale", "1");
        stage.style.setProperty("--app-rot", "0deg");
        stage.style.setProperty("--app-x", "0px");
        stage.style.setProperty("--act2-caption", "0");
        stage.style.setProperty("--copy-opacity", "1");
        stage.style.setProperty("--copy-x", "0px");
        return;
      }

      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = clamp01(-rect.top / maxScroll);
      progressRef.current = raw;

      // Ato 1 (0 -> 0.34): Abertura cinematográfica sai suavemente para cima
      const introOut = easeOutCubic((raw - 0.08) / 0.28);
      const introOpacity = clamp01(1 - introOut * 1.15);
      const introY = -introOut * 64;
      const introScale = 1 - introOut * 0.08;

      // Ato 2 (0.22 -> 0.56): App emerge em 3D no centro da tela
      const appIn = easeOutCubic((raw - 0.2) / 0.34);
      const appOpacity = clamp01(appIn * 1.15);
      const appY = (1 - appIn) * 110;
      const appScale = 0.84 + appIn * 0.16;
      const appRot = (1 - appIn) * 18;

      // Legenda superior do Ato 2 (visível só enquanto o app está centralizado)
      const capIn = easeOutCubic((raw - 0.32) / 0.16);
      const capOut = easeOutCubic((raw - 0.58) / 0.14);
      const act2Caption = clamp01(capIn * (1 - capOut));

      // Ato 3 (0.60 -> 0.94): App desliza para a direita e entra a Hero Split à esquerda
      const split = easeOutCubic((raw - 0.6) / 0.32);
      const maxShift = Math.min(255, Math.max(170, window.innerWidth * 0.21));
      const appX = split * maxShift;
      const copyOpacity = clamp01((split - 0.12) / 0.88);
      const copyX = (1 - split) * -48;

      stage.style.setProperty("--intro-opacity", introOpacity.toFixed(3));
      stage.style.setProperty("--intro-y", `${introY.toFixed(1)}px`);
      stage.style.setProperty("--intro-scale", introScale.toFixed(3));
      stage.style.setProperty("--app-opacity", appOpacity.toFixed(3));
      stage.style.setProperty("--app-y", `${appY.toFixed(1)}px`);
      stage.style.setProperty("--app-scale", appScale.toFixed(3));
      stage.style.setProperty("--app-rot", `${appRot.toFixed(2)}deg`);
      stage.style.setProperty("--app-x", `${appX.toFixed(1)}px`);
      stage.style.setProperty("--act2-caption", act2Caption.toFixed(3));
      stage.style.setProperty("--copy-opacity", copyOpacity.toFixed(3));
      stage.style.setProperty("--copy-x", `${copyX.toFixed(1)}px`);

      const nextAct = raw < 0.3 ? 1 : raw < 0.68 ? 2 : 3;
      setAct((prev) => (prev === nextAct ? prev : nextAct));
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyProgress);
      }
    };

    applyProgress();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const scrollToAct = (targetRatio) => {
    const track = trackRef.current;
    if (!track) return;
    const isDesktop = window.innerWidth >= 960;
    if (!isDesktop) {
      document.getElementById("hero-app")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: trackTop + maxScroll * targetRatio,
      behavior: "smooth",
    });
  };

  return (
    <header id="hero" ref={trackRef} className="cine-track">
      <div ref={stageRef} className={`cine-stage cine-act-${act} ${revealed ? "is-revealed" : "is-waiting"}`}>
        {/* Fundo Dot-Matrix animado */}
        <DotMatrixHaloCanvas progressRef={progressRef} revealed={revealed} />
        <div className="cine-vignette" aria-hidden="true" />

        {/* ATO 1 — ABERTURA CINEMATOGRÁFICA (REFERÊNCIA) */}
        <div className="cine-intro" aria-hidden={act !== 1 ? undefined : false}>
          <div className="cine-release-pill">GOODAY · V1.0 · APP SOCIAL DE ATIVIDADES</div>

          <h1 className="cine-title">
            <span className="cine-title-top">GOODAY</span>
            <span className="cine-title-sub">TREINE JUNTO</span>
          </h1>

          <p className="cine-lead">
            A rede social gratuita onde atividades físicas viram encontros reais.
            <br />
            Compartilhe treinos, entre em grupos abertos, eventos e desafios.
          </p>

          <div className="cine-actions">
            <Button variant="energy" size="lg" onClick={() => onOpenJoin("Corrida")}>
              Começar no Gooday <ArrowRightIcon size={15} />
            </Button>
            <Button variant="ghost" size="lg" onClick={() => scrollToAct(0.5)}>
              Ver o App ao Vivo
            </Button>
          </div>

          <button
            type="button"
            className="cine-scroll-cue"
            onClick={() => scrollToAct(0.5)}
          >
            <span>Role para revelar a Home do app</span>
            <i className="cine-scroll-line" aria-hidden="true" />
          </button>
        </div>

        {/* ATO 2 & ATO 3 — PALCO DO APP + HERO SPLIT */}
        <div id="hero-app" className="cine-product-layer">
          {/* Legenda minimalista durante o Ato 2 (App centralizado) */}
          <div className="cine-act2-header" aria-hidden="true">
            <span className="cine-release-pill">POR DENTRO DO GOODAY</span>
            <p>Feed real · Grupos abertos · Eventos presenciais · Desafios</p>
          </div>

          <div className="cine-split-grid">
            {/* Coluna Esquerda (entra no Ato 3) */}
            <div className="cine-copy-col">
              <div className="lp-live-pill">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Gooday · Rede social de atividades físicas · 100% grátis</span>
              </div>

              <h2 className="cine-hero-h2">
                Atividades físicas que viram <em>encontros reais</em>.
              </h2>

              <p className="gd-lead lp-hero-sub">
                O <strong style={{ color: "#fff" }}>Gooday</strong> conecta você a pessoas no seu
                ritmo. Publique seus treinos no feed, entre em grupos abertos para fazer amizades,
                participe de eventos presenciais e encare desafios em equipe.
              </p>

              <div className="lp-hero-features-inline">
                <span><FeedIcon size={14} /> Feed real</span>
                <span><UsersIcon size={14} /> Grupos abertos</span>
                <span><CalendarIcon size={14} /> Eventos locais</span>
                <span><TrophyIcon size={14} /> Desafios</span>
              </div>

              <div className="lp-hero-cta-row">
                <Button variant="primary" size="lg" onClick={() => onOpenJoin("Corrida")}>
                  Entrar no Gooday <ArrowRightIcon size={16} />
                </Button>
                <a href="#como-entrar" className="gd-btn gd-btn--ghost">
                  Ver como entrar
                </a>
              </div>

              <div className="lp-hero-metrics">
                <div>
                  <strong>+{stats.activeMembers.toLocaleString("pt-BR")}</strong>
                  <span>pessoas ativas</span>
                </div>
                <div>
                  <strong>{stats.weeklyGroups}</strong>
                  <span>grupos na semana</span>
                </div>
                <div>
                  <strong>{stats.monthlyEvents}</strong>
                  <span>eventos por mês</span>
                </div>
              </div>
            </div>

            {/* Palco do App (entra centralizado no Ato 2 e desliza para a direita no Ato 3) */}
            <div className="cine-app-col">
              <AppHomeMockup activities={activities} onOpenJoin={onOpenJoin} />
            </div>
          </div>
        </div>

        {/* Indicador lateral dos 3 atos (desktop) */}
        <div className="cine-rail" aria-label="Navegação da apresentação">
          <button
            type="button"
            className={act === 1 ? "is-active" : ""}
            onClick={() => scrollToAct(0)}
          >
            <span>01</span> Intro
          </button>
          <button
            type="button"
            className={act === 2 ? "is-active" : ""}
            onClick={() => scrollToAct(0.5)}
          >
            <span>02</span> O App
          </button>
          <button
            type="button"
            className={act === 3 ? "is-active" : ""}
            onClick={() => scrollToAct(0.98)}
          >
            <span>03</span> Visão Geral
          </button>
        </div>
      </div>
    </header>
  );
}
