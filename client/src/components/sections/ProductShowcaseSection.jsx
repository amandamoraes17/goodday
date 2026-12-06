import { SectionHeader } from "../ui/SectionHeader";
import { CalendarIcon, FeedIcon, FlameIcon, TrophyIcon, UsersIcon } from "../ui/Icons";
import { PixelOrbCorner } from "../ui/PixelOrbCorner";
import { handleSpotlightMove } from "../../hooks/useReveal";

export function ProductShowcaseSection() {
  return (
    <div className="lp-band">
      <PixelOrbCorner side="right" accent="violet" phase={0.4} />
      <section id="funcionalidades" className="gd-section lp-band-inner">
      <div data-reveal="">
        <SectionHeader
          eyebrow="POR DENTRO DO APP"
          title="Tudo o que você faz no Gooday"
          subtitle="Quatro experiências conectadas para tirar o exercício do isolamento e transformar sua rotina em comunidade."
        />
      </div>

      <div className="bento-grid" data-reveal="delay-1">
        {/* Card 1 — Feed de Atividades (wide) */}
        <article className="bento-card bento-card--wide lp-spotlight" onMouseMove={handleSpotlightMove}>
          <div className="bento-card-content">
            <span className="bento-badge">
              <FeedIcon size={14} /> 01 · Feed de Atividades
            </span>
            <h3>Compartilhe seus treinos sem pressão de performance</h3>
            <p>
              Publique caminhadas, corridas, pedais, treinos na academia ou esportes no parque.
              Acompanhe seus amigos, envie incentivos e celebre cada passo — do primeiro 2 km ao
              longão de domingo.
            </p>
          </div>
          <div className="bento-media">
            <img
              src="/images/hero-community.jpg"
              alt="Amigos compartilhando uma corrida leve ao entardecer no parque"
            />
            <div className="bento-media-chip">
              <FlameIcon size={13} /> 28 incentivos no último treino
            </div>
          </div>
        </article>

        {/* Card 2 — Grupos & Amizades */}
        <article className="bento-card lp-spotlight" onMouseMove={handleSpotlightMove}>
          <span className="bento-badge">
            <UsersIcon size={14} /> 02 · Grupos &amp; Amizades
          </span>
          <h3>Encontre pessoas no seu ritmo</h3>
          <p>
            Explore grupos abertos por bairro, modalidade e nível — inclusive turmas feitas para
            quem está começando do zero ou não quer ir sozinho.
          </p>
          <div className="bento-mini-ui">
            <div className="bento-group-pill">
              <span className="bento-dot" />
              <div>
                <strong>Corrida Iniciante · Parque Central</strong>
                <small>24 membros · Ritmo conversa</small>
              </div>
              <em>Aberto</em>
            </div>
            <div className="bento-group-pill">
              <span className="bento-dot bento-dot--violet" />
              <div>
                <strong>Dupla de Academia · Sem Vergonha</strong>
                <small>39 membros · Horários flexíveis</small>
              </div>
              <em>Aberto</em>
            </div>
          </div>
        </article>

        {/* Card 3 — Desafios Coletivos */}
        <article className="bento-card lp-spotlight" onMouseMove={handleSpotlightMove}>
          <span className="bento-badge bento-badge--orange">
            <TrophyIcon size={14} /> 03 · Desafios
          </span>
          <h3>Constância que fica leve em equipe</h3>
          <p>
            Participe de desafios semanais e mensais — de completar 7 dias ativos a metas coletivas
            de distância com a sua turma.
          </p>
          <div className="bento-mini-ui">
            <div className="bento-challenge">
              <div>
                <strong>Desafio 7 Dias Ativos</strong>
                <span>5/7</span>
              </div>
              <div className="gd-progress-bar" style={{ "--gd-progress": "72%" }} />
            </div>
            <div className="bento-challenge">
              <div>
                <strong>Meta Coletiva · 40 km no Mês</strong>
                <span>58%</span>
              </div>
              <div className="gd-progress-bar" style={{ "--gd-progress": "58%" }} />
            </div>
          </div>
        </article>

        {/* Card 4 — Eventos Presenciais (wide) */}
        <article className="bento-card bento-card--wide lp-spotlight" onMouseMove={handleSpotlightMove}>
          <div className="bento-card-content">
            <span className="bento-badge bento-badge--orange">
              <CalendarIcon size={14} /> 04 · Eventos Presenciais
            </span>
            <h3>Do app para o parque, a trilha e o café pós-treino</h3>
            <p>
              Veja a agenda de treinos coletivos, trilhas e encontrões acontecendo perto de você.
              Confirme presença em um toque e chegue sabendo quem vai estar lá.
            </p>
          </div>
          <div className="bento-media-split">
            <img src="/images/events-group.jpg" alt="Celebração após treino coletivo no parque" />
            <img src="/images/social-coffee.jpg" alt="Amigos conversando em café pós-treino" />
          </div>
        </article>
      </div>
      </section>
    </div>
  );
}
