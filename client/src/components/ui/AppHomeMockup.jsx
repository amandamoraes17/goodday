import { useEffect, useState } from "react";
import {
  ActivityIcon,
  CalendarIcon,
  CheckIcon,
  FeedIcon,
  FlameIcon,
  MapPinIcon,
  TrophyIcon,
  UsersIcon,
} from "./Icons";

const FEED_POSTS = [
  {
    id: "p1",
    user: "Camila Rocha",
    handle: "@camila.r",
    initials: "CR",
    time: "há 18 min",
    activityId: "corrida",
    tag: "Corrida Leve · 3,2 km",
    photo: "/images/hero-community.jpg",
    caption: "Primeiro treino com o grupo do Parque Central! Ritmo super leve e café depois.",
    kudos: 28,
    comments: 7,
  },
  {
    id: "p2",
    user: "Lucas Mendes",
    handle: "@lucasm",
    initials: "LM",
    time: "há 1h",
    activityId: "funcional",
    tag: "Funcional no Parque · 45 min",
    photo: "/images/events-group.jpg",
    caption: "Dia 4/7 do desafio em equipe entregue com a galera.",
    kudos: 41,
    comments: 12,
  },
  {
    id: "p3",
    user: "Rafaela & Turma",
    handle: "@gooday.sp",
    initials: "RT",
    time: "há 3h",
    activityId: "bike",
    tag: "Pedal + Café Pós-Treino",
    photo: "/images/social-coffee.jpg",
    caption: "15km de manhã e novas amizades garantidas no pós-treino.",
    kudos: 54,
    comments: 15,
  },
];

const CHALLENGES = [
  { id: "c1", title: "Rotina Ativa · 7 Dias", members: "342 participando", progress: 72, step: "5/7 dias" },
  { id: "c2", title: "40 km em Equipe no Mês", members: "189 participando", progress: 58, step: "23/40 km" },
  { id: "c3", title: "3 Encontros Presenciais", members: "215 participando", progress: 66, step: "2/3 eventos" },
];

const TABS = [
  { id: "feed", label: "Feed", icon: FeedIcon },
  { id: "grupos", label: "Grupos", icon: UsersIcon },
  { id: "eventos", label: "Eventos", icon: CalendarIcon },
  { id: "desafios", label: "Desafios", icon: TrophyIcon },
];

export function AppHomeMockup({ activities = [], onOpenJoin }) {
  const [activeTab, setActiveTab] = useState("feed");
  const [likedIds, setLikedIds] = useState(["p1"]);
  const [joinedIds, setJoinedIds] = useState(["corrida"]);
  const [userInteracted, setUserInteracted] = useState(false);

  // Alterna suavemente entre Feed -> Grupos -> Eventos -> Desafios até o usuário interagir
  useEffect(() => {
    if (userInteracted) return undefined;
    const order = ["feed", "grupos", "eventos", "desafios"];
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const nextIndex = (order.indexOf(prev) + 1) % order.length;
        return order[nextIndex];
      });
    }, 5200);
    return () => clearInterval(timer);
  }, [userInteracted]);

  const handleTabClick = (tabId) => {
    setUserInteracted(true);
    setActiveTab(tabId);
  };

  const toggleLike = (id) => {
    setUserInteracted(true);
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleJoin = (id) => {
    setUserInteracted(true);
    setJoinedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="app-stage">
      {/* Glows atmosféricos atrás do celular */}
      <div className="app-orb app-orb--violet" aria-hidden="true" />
      <div className="app-orb app-orb--orange" aria-hidden="true" />

      {/* Cards flutuantes animados ao redor do app */}
      <div className="app-float app-float--top" aria-hidden="true">
        <span className="app-float-dot" />
        <div>
          <strong>+6 pessoas entraram</strong>
          <small>Corrida Leve 3km · Sábado</small>
        </div>
      </div>

      <div className="app-float app-float--bottom" aria-hidden="true">
        <span className="app-float-icon">
          <TrophyIcon size={15} />
        </span>
        <div>
          <strong>Desafio 7 Dias · 5/7</strong>
          <div className="app-mini-bar"><i style={{ width: "72%" }} /></div>
        </div>
      </div>

      {/* Device Frame da Home do App Gooday */}
      <div className="app-device" role="region" aria-label="Prévia interativa da Home do aplicativo Gooday">
        <div className="app-notch" aria-hidden="true" />

        {/* Topbar do App */}
        <div className="app-topbar">
          <div className="app-topbar-brand">
            <span className="app-logo-mini">G</span>
            <div>
              <strong>Gooday</strong>
              <small>São Paulo · Perto de você</small>
            </div>
          </div>
          <span className="app-streak-pill">
            <FlameIcon size={12} /> 5d
          </span>
        </div>

        {/* Barra de Story / Atividades rápidas */}
        <div className="app-pills-strip">
          {["Corrida", "Bike", "Trilha", "Funcional", "Vôlei"].map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`app-filter-pill ${idx === 0 ? "is-active" : ""}`}
              onClick={() => handleTabClick("grupos")}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Conteúdo Dinâmico da Tela */}
        <div className="app-screen" key={activeTab}>
          {activeTab === "feed" && (
            <div className="app-feed-list">
              {FEED_POSTS.slice(0, 2).map((post) => {
                const liked = likedIds.includes(post.id);
                return (
                  <article key={post.id} className="app-post">
                    <div className="app-post-head">
                      <span className="app-post-avatar">{post.initials}</span>
                      <div className="app-post-meta">
                        <strong>{post.user}</strong>
                        <small>{post.tag} · {post.time}</small>
                      </div>
                    </div>

                    <div className="app-post-photo">
                      <img src={post.photo} alt={post.caption} />
                      <span className="app-post-badge">
                        <ActivityIcon id={post.activityId} size={12} /> {post.tag}
                      </span>
                    </div>

                    <p className="app-post-caption">{post.caption}</p>

                    <div className="app-post-actions">
                      <button
                        type="button"
                        className={`app-kudos-btn ${liked ? "is-liked" : ""}`}
                        onClick={() => toggleLike(post.id)}
                      >
                        <FlameIcon size={13} />
                        <span>{post.kudos + (liked ? 1 : 0)} incentivos</span>
                      </button>
                      <small>{post.comments} comentários</small>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === "grupos" && (
            <div className="app-list">
              <div className="app-list-title">Grupos abertos perto de você</div>
              {(activities.length ? activities : []).slice(0, 4).map((group) => {
                const joined = joinedIds.includes(group.id);
                return (
                  <div key={group.id} className="app-row-card">
                    <span className="app-row-icon">
                      <ActivityIcon id={group.id} size={16} />
                    </span>
                    <div className="app-row-info">
                      <strong>{group.title}</strong>
                      <small>{group.level} · {group.confirmed + (joined ? 1 : 0)} membros</small>
                    </div>
                    <button
                      type="button"
                      className={`app-mini-btn ${joined ? "is-done" : ""}`}
                      onClick={() => toggleJoin(group.id)}
                    >
                      {joined ? <CheckIcon size={12} /> : "Entrar"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "eventos" && (
            <div className="app-list">
              <div className="app-list-title">Próximos encontros presenciais</div>
              <div className="app-event-hero">
                <img src="/images/events-group.jpg" alt="Encontro no parque" />
                <div className="app-event-overlay">
                  <span>SÁB · 07:30</span>
                  <strong>Corrida Leve 3km + Café</strong>
                  <small><MapPinIcon size={11} /> Parque Central · 24 confirmados</small>
                </div>
              </div>
              {(activities.length ? activities : []).slice(1, 3).map((ev) => {
                const joined = joinedIds.includes(`ev-${ev.id}`);
                return (
                  <div key={ev.id} className="app-row-card">
                    <span className="app-row-icon">
                      <CalendarIcon size={15} />
                    </span>
                    <div className="app-row-info">
                      <strong>{ev.title}</strong>
                      <small>{ev.schedule}</small>
                    </div>
                    <button
                      type="button"
                      className={`app-mini-btn ${joined ? "is-done" : ""}`}
                      onClick={() => toggleJoin(`ev-${ev.id}`)}
                    >
                      {joined ? "Vou!" : "Ir"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "desafios" && (
            <div className="app-list">
              <div className="app-list-title">Desafios ativos da semana</div>
              {CHALLENGES.map((ch) => (
                <div key={ch.id} className="app-challenge-card">
                  <div className="app-challenge-top">
                    <strong>{ch.title}</strong>
                    <span>{ch.step}</span>
                  </div>
                  <small>{ch.members}</small>
                  <div className="app-challenge-bar">
                    <i style={{ width: `${ch.progress}%` }} />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="gd-btn gd-btn--primary gd-btn--sm"
                style={{ width: "100%", marginTop: "6px" }}
                onClick={() => onOpenJoin("Corrida")}
              >
                Participar de um desafio
              </button>
            </div>
          )}
        </div>

        {/* Bottom Tab Bar interativa do App */}
        <div className="app-tabbar" role="tablist" aria-label="Telas da Home do Gooday">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`app-tab-btn ${active ? "is-active" : ""}`}
                onClick={() => handleTabClick(tab.id)}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="app-stage-hint">
        Clique nas abas acima (<strong>Feed · Grupos · Eventos · Desafios</strong>) para explorar o app ao vivo
      </p>
    </div>
  );
}
