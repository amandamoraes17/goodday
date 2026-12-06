export function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-top">
        <div>
          <div className="lp-brand">
            <span className="lp-brand-mark" aria-hidden="true">G</span>
            <span>Gooday</span>
          </div>
          <p style={{ marginTop: "12px", fontSize: "14px", maxWidth: "360px" }}>
            App social gratuito onde pessoas compartilham atividades físicas, entram em grupos,
            participam de eventos presenciais e criam amizades reais.
          </p>
        </div>

        <div>
          <h4>Produto</h4>
          <ul className="lp-footer-links">
            <li><a href="#hero">Home do App</a></li>
            <li><a href="#funcionalidades">Funcionalidades</a></li>
            <li><a href="#explorar">Explorar Modalidades</a></li>
            <li><a href="#como-entrar">Como Entrar</a></li>
          </ul>
        </div>

        <div>
          <h4>Comunidade</h4>
          <ul className="lp-footer-links">
            <li><a href="#diretrizes" onClick={(e) => e.preventDefault()}>Diretrizes da Comunidade</a></li>
            <li><a href="#privacidade" onClick={(e) => e.preventDefault()}>Política de Privacidade</a></li>
            <li><a href="#termos" onClick={(e) => e.preventDefault()}>Termos de Uso</a></li>
            <li><a href="#contato" onClick={(e) => e.preventDefault()}>Contato</a></li>
          </ul>
        </div>
      </div>

      <p className="lp-disclaimer">
        © {new Date().getFullYear()} Gooday. Todos os direitos reservados.
      </p>
    </footer>
  );
}
