import { Router } from "express";
import { createFournisseur, updateFournisseur } from "../controllers/fournisseur.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);
router.post("/", createFournisseur);
router.patch("/:id", updateFournisseur);

export default router;
