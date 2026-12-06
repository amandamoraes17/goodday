import { useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { ArrowRightIcon, CheckIcon } from "../ui/Icons";
import { PixelOrbCorner } from "../ui/PixelOrbCorner";
import { handleSpotlightMove } from "../../hooks/useReveal";

const STEPS = [
  {
    num: "01",
    title: "Crie seu perfil gratuito",
    desc: "Cadastre seu nome, e-mail e o que você curte fazer (ou quer experimentar pela primeira vez). Sem cartão e sem burocracia.",
  },
  {
    num: "02",
    title: "Escolha grupos e eventos",
    desc: "Filtre por região, horário e nível de ritmo. Veja quem já confirmou presença antes mesmo de sair de casa.",
  },
  {
    num: "03",
    title: "Treine junto e compartilhe",
    desc: "Apareça no encontro, publique sua atividade no feed, entre em desafios com a turma e faça amizades reais.",
  },
];

const ACTIVITIES = ["Corrida", "Bike", "Trilha", "Funcional", "Academia", "Vôlei"];

export function HowToJoinSection({
  selectedActivity,
  onSubmit,
  loading,
  error,
  signupResult,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [activity, setActivity] = useState(selectedActivity || "Corrida");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const ok = await onSubmit({ name, email, activity });
    if (ok) {
      setName("");
      setEmail("");
    }
  };

  return (
    <div className="lp-band">
      <PixelOrbCorner side="right" accent="violet" phase={4.0} />
      <section id="como-entrar" className="gd-section lp-band-inner">
      <div data-reveal="">
        <SectionHeader
          eyebrow="COMO ENTRAR"
          title="Do cadastro ao seu primeiro encontro em 3 passos"
          subtitle="O Gooday é 100% gratuito e aberto para iniciantes e praticantes."
        />
      </div>

      <div className="join-steps" data-reveal="delay-1">
        <div className="lp-timeline-spine" aria-hidden="true" />
        <div className="join-steps-grid">
          {STEPS.map((step) => (
            <article
              key={step.num}
              className="join-step-card lp-spotlight"
              onMouseMove={handleSpotlightMove}
            >
              <span className="join-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>

      <div id="acesso" className="join-panel" data-reveal="delay-2">
        {signupResult ? (
          <div className="join-success" aria-live="polite">
            <div className="lp-check-circle" aria-hidden="true">
              <CheckIcon size={22} />
            </div>
            <div>
              <span className="gd-eyebrow" style={{ color: "var(--gd-success)" }}>
                PERFIL CRIADO · ACESSO LIBERADO
              </span>
              <h3 className="gd-h3" style={{ marginTop: "6px" }}>
                Bem-vindo ao Gooday, {signupResult.lead.name}!
              </h3>
              <p className="gd-lead" style={{ marginTop: "8px", fontSize: "15px" }}>
                {signupResult.alreadyRegistered
                  ? "Seu e-mail já está ativo na comunidade."
                  : `Seu cadastro (${signupResult.lead.email}) foi confirmado.`}{" "}
                Já separamos os grupos de <strong style={{ color: "#fff" }}>{signupResult.lead.activity}</strong>, eventos da semana e seu primeiro desafio.
              </p>
              <div className="join-unlocked-pills">
                {signupResult.unlocked.map((item) => (
                  <span key={item.id} className="gd-badge gd-badge--success">
                    <CheckIcon size={11} /> {item.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="join-panel-grid">
            <div>
              <span className="gd-eyebrow">COMECE AGORA · 100% GRATUITO</span>
              <h3 className="gd-h2" style={{ marginTop: "10px", fontSize: "clamp(26px, 3.6vw, 38px)" }}>
                Entre para a comunidade Gooday
              </h3>
              <p style={{ color: "var(--gd-text-soft)", marginTop: "12px", maxWidth: "420px" }}>
                Deixe seu nome e e-mail para liberar seu acesso aos grupos locais, agenda de eventos
                e feed de atividades.
              </p>
            </div>

            <form className="join-form" onSubmit={handleSubmit}>
              <div className="join-form-row">
                <input
                  className="gd-input"
                  type="text"
                  placeholder="Seu primeiro nome"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <input
                  className="gd-input"
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div className="join-form-row">
                <select
                  className="gd-input"
                  value={activity}
                  onChange={(event) => setActivity(event.target.value)}
                  aria-label="Modalidade favorita"
                >
                  {ACTIVITIES.map((item) => (
                    <option key={item} value={item}>
                      Modalidade inicial: {item}
                    </option>
                  ))}
                </select>
                <Button variant="energy" size="lg" type="submit" disabled={loading}>
                  {loading ? "Entrando..." : <>Criar acesso grátis <ArrowRightIcon size={15} /></>}
                </Button>
              </div>
              {error && <p className="lp-form-error" role="alert">{error}</p>}
            </form>
          </div>
        )}
      </div>
      </section>
    </div>
  );
}
