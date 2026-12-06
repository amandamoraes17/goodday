import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { ActivityIcon, ArrowRightIcon, FlameIcon } from "../ui/Icons";
import { PixelOrbCorner } from "../ui/PixelOrbCorner";

export function ExploreSection({
  activities,
  selectedActivityId,
  onSelectActivity,
  onOpenJoin,
}) {
  const current =
    activities.find((item) => item.id === selectedActivityId) || activities[0];

  if (!current) return null;

  return (
    <div className="lp-band">
      <PixelOrbCorner side="left" accent="orange" phase={2.1} />
      <section id="explorar" className="gd-section lp-band-inner">
      <div data-reveal="">
        <SectionHeader
          kicker="EXPLORAR ATIVIDADES"
          title="Veja o que está acontecendo no Gooday"
          subtitle="Selecione uma modalidade para visualizar grupos abertos, próximos encontros e desafios ativos na plataforma."
          align="center"
        />
      </div>

      <div className="lp-live-box" data-reveal="delay-1">
        <div className="lp-tiles" role="tablist" aria-label="Modalidades do Gooday">
          {activities.map((activity) => (
            <button
              key={activity.id}
              type="button"
              role="tab"
              aria-selected={activity.id === current.id}
              className={`lp-tile ${activity.id === current.id ? "is-active" : ""}`}
              onClick={() => onSelectActivity(activity.id)}
            >
              <ActivityIcon id={activity.id} size={26} />
              {activity.label}
            </button>
          ))}
        </div>

        <div className="lp-explore-detail">
          <div className="lp-explore-head">
            <div>
              <span className="gd-eyebrow">PRÓXIMO ENCONTRO · {current.label}</span>
              <h3 className="gd-h3" style={{ marginTop: "6px" }}>{current.title}</h3>
            </div>
            <Button variant="energy" size="sm" onClick={() => onOpenJoin(current.label)}>
              Participar em {current.label} <ArrowRightIcon size={13} />
            </Button>
          </div>

          <dl className="lp-dl">
            <div>
              <dt>NÍVEL &amp; RITMO:</dt>
              <dd>{current.level}</dd>
            </div>
            <div>
              <dt>HORÁRIO &amp; LOCAL:</dt>
              <dd>{current.schedule}</dd>
            </div>
            <div>
              <dt>PARTICIPANTES:</dt>
              <dd>{current.confirmed} confirmados ({current.firstTimers} indo pela 1ª vez)</dd>
            </div>
            <div>
              <dt>DESAFIO ATIVO:</dt>
              <dd style={{ color: "var(--gd-orange-500)", fontWeight: 600 }}>
                <FlameIcon size={15} /> {current.challenge}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      </section>
    </div>
  );
}
