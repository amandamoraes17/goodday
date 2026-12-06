import express from "express";
import cors from "cors";
import leadsRouter from "./routes/leads.js";
import communityRouter from "./routes/community.js";

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "gooday-server", timestamp: new Date().toISOString() });
});

app.use("/api/leads", leadsRouter);
app.use("/api/community", communityRouter);

app.listen(PORT, () => {
  console.log(`[Gooday API] Rodando em http://localhost:${PORT}`);
});
