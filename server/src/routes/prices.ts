import { Router, Request, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { requireAdmin } from "../middleware/validate";

const router = Router();

// GET /api/prices — public: returns all material prices
router.get("/", async (_req: Request, res: Response): Promise<void> => {
  try {
    const prices = await prisma.materialPrice.findMany({
      orderBy: { label: "asc" },
    });
    res.json({ success: true, data: prices });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch prices" });
  }
});

const PriceUpdateSchema = z.array(
  z.object({
    label:  z.string().min(1),
    value:  z.string().min(1),
    unit:   z.string().min(1),
    change: z.number(),
  })
);

// PUT /api/prices — admin: bulk upsert prices
router.put("/", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const result = PriceUpdateSchema.safeParse(req.body);
  if (!result.success) {
    res.status(422).json({ success: false, errors: result.error.errors });
    return;
  }

  try {
    // Upsert each item by label
    const ops = result.data.map((item) =>
      prisma.materialPrice.upsert({
        where:  { label: item.label },
        update: { value: item.value, unit: item.unit, change: item.change },
        create: item,
      })
    );
    await prisma.$transaction(ops);
    res.json({ success: true, updated: result.data.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update prices" });
  }
});

// PATCH /api/prices/:label — admin: update a single price
router.patch("/:label", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { value, unit, change } = req.body as {
    value?: string; unit?: string; change?: number;
  };
  try {
    const price = await prisma.materialPrice.update({
      where: { label: decodeURIComponent(req.params.label) },
      data: {
        ...(value  !== undefined && { value }),
        ...(unit   !== undefined && { unit }),
        ...(change !== undefined && { change }),
      },
    });
    res.json({ success: true, data: price });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update price" });
  }
});

export default router;
