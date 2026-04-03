import { Router, Request, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { validate, requireAdmin } from "../middleware/validate";

const router = Router();

const UserSchema = z.object({
  name:   z.string().min(2).max(100),
  email:  z.string().email(),
  role:   z.enum(["admin", "staff", "viewer"]).default("staff"),
  active: z.boolean().default(true),
});

// GET /api/users — admin
router.get("/", requireAdmin, async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ success: true, data: users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch users" });
  }
});

// POST /api/users — admin
router.post("/", requireAdmin, validate(UserSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.create({ data: req.body });
    res.status(201).json({ success: true, data: user });
  } catch (err: any) {
    if (err.code === "P2002") {
      res.status(409).json({ success: false, message: "Email already exists" });
      return;
    }
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create user" });
  }
});

// PATCH /api/users/:id — admin
router.patch("/:id", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { name, role, active } = req.body as { name?: string; role?: string; active?: boolean };
  try {
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: {
        ...(name   !== undefined && { name }),
        ...(role   !== undefined && { role }),
        ...(active !== undefined && { active }),
      },
    });
    res.json({ success: true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update user" });
  }
});

// DELETE /api/users/:id — admin
router.delete("/:id", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.user.delete({ where: { id: Number(req.params.id) } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete user" });
  }
});

export default router;
