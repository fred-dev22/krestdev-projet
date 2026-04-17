import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function createFournisseur(req: Request, res: Response): Promise<void> {
  try {
    const { nom, zoneLivraison, email, telephone } = req.body as {
      nom?: string;
      zoneLivraison?: string;
      email?: string;
      telephone?: string;
    };

    if (!nom || !zoneLivraison) {
      res.status(400).json({ message: "Les champs nom et zoneLivraison sont requis" });
      return;
    }

    const fournisseur = await prisma.fournisseur.create({
      data: {
        nom,
        zoneLivraison,
        email: email ?? null,
        telephone: telephone ?? null,
      },
    });

    res.status(201).json(fournisseur);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erreur lors de la création du fournisseur" });
  }
}

export async function updateFournisseur(req: Request, res: Response): Promise<void> {
  try {
    const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = Number.parseInt(String(rawId), 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ message: "Identifiant invalide" });
      return;
    }

    const { nom, zoneLivraison, email, telephone } = req.body as {
      nom?: string;
      zoneLivraison?: string;
      email?: string | null;
      telephone?: string | null;
    };

    const data: {
      nom?: string;
      zoneLivraison?: string;
      email?: string | null;
      telephone?: string | null;
    } = {};
    if (nom !== undefined) data.nom = nom;
    if (zoneLivraison !== undefined) data.zoneLivraison = zoneLivraison;
    if (email !== undefined) data.email = email;
    if (telephone !== undefined) data.telephone = telephone;

    if (Object.keys(data).length === 0) {
      res.status(400).json({ message: "Aucun champ à mettre à jour" });
      return;
    }

    const fournisseur = await prisma.fournisseur.update({
      where: { id },
      data,
    });

    res.json(fournisseur);
  } catch (e: unknown) {
    if (
      typeof e === "object" &&
      e !== null &&
      "code" in e &&
      (e as { code: string }).code === "P2025"
    ) {
      res.status(404).json({ message: "Fournisseur non trouvé" });
      return;
    }
    console.error(e);
    res.status(500).json({ message: "Erreur lors de la mise à jour du fournisseur" });
  }
}
