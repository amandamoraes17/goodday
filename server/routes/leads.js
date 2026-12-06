import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEADS_FILE = path.join(__dirname, "..", "data", "leads.json");

async function readLeads() {
  try {
    const raw = await fs.readFile(LEADS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveLeads(leads) {
  await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

router.get("/", async (_req, res) => {
  const leads = await readLeads();
  res.json({ total: leads.length });
});

router.post("/", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const activity = String(req.body?.activity ?? "Corrida").trim() || "Corrida";
  const city = String(req.body?.city ?? "").trim();

  if (name.length < 2) {
    return res.status(400).json({ error: "Informe seu primeiro nome (mínimo 2 caracteres)." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Informe um endereço de e-mail válido." });
  }

  const leads = await readLeads();
  const existing = leads.find((item) => item.email === email);

  const record = existing ?? {
    id: `gd_${Date.now()}`,
    name,
    email,
    activity,
    city,
    createdAt: new Date().toISOString(),
  };

  if (!existing) {
    leads.push(record);
    await saveLeads(leads);
  }

  return res.status(201).json({
    ok: true,
    alreadyRegistered: Boolean(existing),
    lead: {
      id: record.id,
      name: record.name,
      email: record.email,
      activity: record.activity,
    },
    totalCommunityLeads: leads.length,
    unlocked: [
      {
        id: "grupos",
        title: "Grupos abertos da sua região",
        detail: `Filtrados para ${record.activity} e outras modalidades no seu ritmo.`,
      },
      {
        id: "eventos",
        title: "Calendário de eventos presenciais desta semana",
        detail: "Confirme presença com 1 toque e chegue sabendo quem está te esperando.",
      },
      {
        id: "desafio-7d",
        title: "Desafio Guiado de 7 Dias",
        detail: "Meta simples para criar tração já na primeira semana — sem pressão.",
      },
      {
        id: "feed",
        title: "Perfil liberado no Feed de Atividades",
        detail: "Compartilhe cada passo e faça amizades reais com quem vive a mesma fase.",
      },
    ],
  });
});

export default router;
