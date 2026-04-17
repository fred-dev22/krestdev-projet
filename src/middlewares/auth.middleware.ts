import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const jwtSecretRaw = process.env.JWT_SECRET;
if (jwtSecretRaw === undefined || jwtSecretRaw === "") {
  throw new Error("JWT_SECRET est requis dans .env");
}
const JWT_SECRET: string = jwtSecretRaw;

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    res.status(401).json({ message: "Token manquant" });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !("userId" in decoded) ||
      typeof (decoded as { userId: unknown }).userId !== "number"
    ) {
      res.status(401).json({ message: "Token invalide" });
      return;
    }
    req.userId = (decoded as { userId: number }).userId;
    next();
  } catch {
    res.status(401).json({ message: "Token invalide ou expiré" });
  }
}
