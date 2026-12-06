const FALLBACK_COMMUNITY = {
  stats: {
    activeMembers: 2480,
    weeklyGroups: 64,
    monthlyEvents: 18,
    firstWeekCompletionRate: 89,
  },
  activities: [
    {
      id: "corrida",
      label: "CORRIDA",
      icon: "🏃",
      title: "Corrida Leve 3km + Café Pós-Treino",
      level: "Iniciante / Ritmo Conversa",
      schedule: "Sábado, 07:30 · Parque Central",
      confirmed: 24,
      firstTimers: 14,
      challenge: "Desafio 7 Dias: 3 saídas leves na semana",
    },
    {
      id: "bike",
      label: "BIKE",
      icon: "🚴",
      title: "Pedal Noturno Urbano 15km",
      level: "Iniciante a Intermediário",
      schedule: "Quinta, 19:45 · Praça da Ciclovia",
      confirmed: 18,
      firstTimers: 9,
      challenge: "Desafio Coletivo: 40km em equipe no mês",
    },
    {
      id: "trilha",
      label: "TRILHA",
      icon: "🥾",
      title: "Trilha do Mirante ao Nascer do Sol",
      level: "Leve · 4km ida e volta",
      schedule: "Domingo, 06:30 · Portaria Sul",
      confirmed: 31,
      firstTimers: 19,
      challenge: "Desafio Natureza: 2 trilhas no mês",
    },
    {
      id: "funcional",
      label: "FUNCIONAL",
      icon: "⚡",
      title: "Funcional no Parque + Alongamento em Grupo",
      level: "Todos os níveis · Sem equipamento",
      schedule: "Terça e Quinta, 18:30 · Gramado Norte",
      confirmed: 27,
      firstTimers: 16,
      challenge: "Desafio 7 Dias: 4 treinos de 30min",
    },
    {
      id: "academia",
      label: "ACADEMIA",
      icon: "🏋️",
      title: "Dupla & Trio de Treino Sem Vergonha",
      level: "Iniciante · Apoio mútuo",
      schedule: "Segunda, Quarta e Sexta · Flexível por bairro",
      confirmed: 39,
      firstTimers: 25,
      challenge: "Desafio 7 Dias: quebrar a trava da 1ª semana",
    },
    {
      id: "volei",
      label: "VÔLEI",
      icon: "🏐",
      title: "Vôlei Recreativo & Beach Tennis Aberto",
      level: "Descontraído · Sem panelinha",
      schedule: "Sábado, 16:00 · Quadras do Parque",
      confirmed: 22,
      firstTimers: 11,
      challenge: "Desafio Social: 2 jogos + 3 novos amigos",
    },
  ],
};

export async function fetchCommunityPreview() {
  try {
    const response = await fetch("/api/community/preview");
    if (!response.ok) throw new Error("API indisponível");
    return await response.json();
  } catch {
    return FALLBACK_COMMUNITY;
  }
}

export async function registerLead({ name, email, activity }) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, activity }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Não foi possível concluir seu cadastro. Tente novamente.");
  }

  return data;
}
