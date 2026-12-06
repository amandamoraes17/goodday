import { Router } from "express";
import { communityData } from "../data/community.js";

const router = Router();

router.get("/preview", (_req, res) => {
  res.json(communityData);
});

export default router;
