import { useEffect, useState } from "react";
import { Button } from "./Button";
import { ArrowRightIcon, CloseIcon } from "./Icons";

const ACTIVITIES = ["Corrida", "Bike", "Trilha", "Funcional", "Academia", "Vôlei"];

export function SignupModal({ isOpen, defaultActivity = "Corrida", onClose, onSubmit, loading, error }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [activity, setActivity] = useState(defaultActivity);

  useEffect(() => {
    setActivity(defaultActivity || "Corrida");
  }, [defaultActivity]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({ name, email, activity });
  };

  return (
    <div className="lp-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="signup-modal-title" onClick={onClose}>
      <div className="lp-modal" onClick={(event) => event.stopPropagation()}>
        <button className="lp-modal-close" type="button" onClick={onClose} aria-label="Fechar janela">
          <CloseIcon size={16} />
        </button>

        <span className="gd-eyebrow">GOODAY · ACESSO GRATUITO</span>
        <h3 id="signup-modal-title" className="gd-h3" style={{ marginTop: "10px" }}>
          Crie seu perfil no Gooday
        </h3>
        <p className="lp-modal-desc">
          Escolha sua atividade favorita para ver grupos abertos, eventos da semana e desafios ativos.
        </p>

        <form className="lp-modal-form" onSubmit={handleSubmit}>
          <label className="lp-field">
            <span>Primeiro nome</span>
            <input
              className="gd-input"
              type="text"
              placeholder="Ex.: Amanda"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              autoFocus
            />
          </label>

          <label className="lp-field">
            <span>E-mail</span>
            <input
              className="gd-input"
              type="email"
              placeholder="voce@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="lp-field">
            <span>Atividade inicial</span>
            <select
              className="gd-input"
              value={activity}
              onChange={(event) => setActivity(event.target.value)}
            >
              {ACTIVITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="lp-form-error" role="alert">{error}</p>}

          <Button variant="energy" size="lg" type="submit" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Criando perfil..." : <>Entrar no Gooday <ArrowRightIcon size={15} /></>}
          </Button>
        </form>
      </div>
    </div>
  );
}
