import { Router, Request, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { sendContactNotification } from "../lib/mailer";
import { validate, requireAdmin } from "../middleware/validate";

const router = Router();

const ContactSchema = z.object({
  name:        z.string().min(2).max(100),
  email:       z.string().email(),
  phone:       z.string().max(20).optional(),
  projectType: z.string().optional(),
  message:     z.string().min(10).max(2000),
});

// POST /api/contact
router.post("/", validate(ContactSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const msg = await prisma.contactMessage.create({ data: req.body });

    sendContactNotification(req.body).catch((err) =>
      console.error("Mailer error:", err)
    );

    res.status(201).json({ success: true, id: msg.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to save message" });
  }
});

// GET /api/contact — admin: list all messages
router.get("/", requireAdmin, async (_req: Request, res: Response): Promise<void> => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json({ success: true, data: messages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch messages" });
  }
});

export default router;
