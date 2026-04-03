import { Router, Request, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { sendBookingConfirmation } from "../lib/mailer";
import { validate, requireAdmin } from "../middleware/validate";

const router = Router();

const BookingSchema = z.object({
  service:          z.string().min(1),
  consultationType: z.string().min(1),
  date:             z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time:             z.string().min(1),
  name:             z.string().min(2).max(100),
  email:            z.string().email(),
  phone:            z.string().min(7).max(20),
  company:          z.string().max(100).optional(),
  location:         z.string().min(2).max(200),
  projectType:      z.string().min(1),
  budget:           z.string().optional(),
  description:      z.string().max(2000).optional(),
});

// POST /api/bookings — create a new booking
router.post("/", validate(BookingSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const booking = await prisma.booking.create({ data: req.body });

    // Fire-and-forget emails (don't block the response)
    sendBookingConfirmation({
      name:             booking.name,
      email:            booking.email,
      service:          booking.service,
      consultationType: booking.consultationType,
      date:             booking.date,
      time:             booking.time,
    }).catch((err) => console.error("Mailer error:", err));

    res.status(201).json({ success: true, id: booking.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create booking" });
  }
});

// GET /api/bookings — admin: list all bookings
router.get("/", requireAdmin, async (_req: Request, res: Response): Promise<void> => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json({ success: true, data: bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch bookings" });
  }
});

// PATCH /api/bookings/:id/status — admin: update booking status
router.patch("/:id/status", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { status } = req.body as { status: string };
  const allowed = ["pending", "confirmed", "cancelled"];
  if (!allowed.includes(status)) {
    res.status(400).json({ success: false, message: "Invalid status" });
    return;
  }
  try {
    const booking = await prisma.booking.update({
      where: { id: Number(req.params.id) },
      data: { status },
    });
    res.json({ success: true, data: booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update booking" });
  }
});

export default router;
