export function ActivityMarquee({ activities }) {
  const items = [
    "FEED DE ATIVIDADES",
    "GRUPOS ABERTOS PERTO DE VOCÊ",
    "EVENTOS PRESENCIAIS",
    "DESAFIOS COLETIVOS",
    "AMIZADES REAIS",
    ...activities.map((a) => `${a.label} · ${a.confirmed} CONFIRMADOS`),
  ];

  const loopItems = [...items, ...items];

  return (
    <div className="lp-marquee" aria-label="Destaques do Gooday">
      <div className="lp-marquee-track">
        {loopItems.map((text, idx) => (
          <span key={`${text}-${idx}`} className="lp-marquee-item">
            <span className="lp-marquee-dot" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
