import { Router } from "express";
import { createCommande, getMesCommandes } from "../controllers/commande.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);
router.get("/", getMesCommandes);
router.post("/", createCommande);

export default router;
