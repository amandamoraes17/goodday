import { useState } from "react";
import { Button } from "../ui/Button";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "../ui/Icons";
import { useScrollProgress } from "../../hooks/useScrollProgress";

export function Navbar({ onOpenJoin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  return (
    <nav className="lp-nav" aria-label="Navegação principal">
      <div className="lp-nav-inner">
        <a href="#hero" className="lp-brand">
          <span className="lp-brand-mark" aria-hidden="true">G</span>
          <span>Gooday</span>
        </a>

        <div className={`lp-nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#hero" onClick={() => setMenuOpen(false)}>O App</a>
          <a href="#funcionalidades" onClick={() => setMenuOpen(false)}>Funcionalidades</a>
          <a href="#explorar" onClick={() => setMenuOpen(false)}>Explorar</a>
          <a href="#como-entrar" onClick={() => setMenuOpen(false)}>Como Entrar</a>
        </div>

        <div className="lp-nav-actions">
          <Button variant="primary" size="sm" onClick={() => onOpenJoin("Corrida")}>
            Começar <ArrowRightIcon size={13} />
          </Button>
          <button
            type="button"
            className="lp-menu-toggle"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={16} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      <div
        className="lp-nav-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </nav>
  );
}
