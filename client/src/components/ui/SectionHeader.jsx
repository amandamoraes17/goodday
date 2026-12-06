export function SectionHeader({ kicker, eyebrow, title, subtitle, align = "left" }) {
  return (
    <div className={`lp-section-head lp-section-head--${align}`}>
      {kicker ? (
        <div className="gd-kicker">{kicker}</div>
      ) : (
        eyebrow && <span className="gd-eyebrow">{eyebrow}</span>
      )}
      <h2 className="gd-h2 lp-section-title">{title}</h2>
      {subtitle && <p className="gd-lead lp-section-subtitle">{subtitle}</p>}
    </div>
  );
}
