import { Router } from "express";
import authRoutes from "./auth.route";
import commandeRoutes from "./commande.route";
import fournisseurRoutes from "./fournisseur.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/commandes", commandeRoutes);
router.use("/fournisseurs", fournisseurRoutes);

export default router;
