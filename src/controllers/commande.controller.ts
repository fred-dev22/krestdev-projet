import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function getMesCommandes(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.userId!;
    const commandes = await prisma.commande.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    res.json(commandes);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erreur lors de la récupération des commandes" });
  }
}

export async function createCommande(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.userId!;
    const { name, price, picture, description } = req.body as {
      name?: string;
      price?: number;
      picture?: string;
      description?: string;
    };

    if (name === undefined || price === undefined) {
      res.status(400).json({ message: "Les champs name et price sont requis" });
      return;
    }

    const commande = await prisma.commande.create({
      data: {
        userId,
        name,
        price: Number(price),
        picture: picture ?? null,
        description: description ?? null,
      },
    });

    res.status(201).json(commande);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erreur lors de la création de la commande" });
  }
}
