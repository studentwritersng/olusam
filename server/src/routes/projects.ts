import { Router, Request, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { validate, requireAdmin } from "../middleware/validate";

const router = Router();

const ProjectSchema = z.object({
  title:          z.string().min(2).max(200),
  category:       z.string().min(1),
  location:       z.string().min(2).max(200),
  timeline:       z.string().min(1),
  status:         z.enum(["In Progress", "Completed", "On Hold"]),
  progress:       z.number().int().min(0).max(100).default(0),
  featured:       z.boolean().default(false),
  description:    z.string().min(10),
  problem:        z.string().optional(),
  solution:       z.string().optional(),
  costEfficiency: z.string().optional(),
  coverImageUrl:  z.string().optional(),
  beforeImageUrl: z.string().optional(),
  afterImageUrl:  z.string().optional(),
  milestones: z.array(z.object({
    label:     z.string(),
    date:      z.string(),
    completed: z.boolean().default(false),
  })).optional(),
});

const ProgressSchema = z.object({
  progress: z.number().int().min(0).max(100),
  status:   z.enum(["In Progress", "Completed", "On Hold"]).optional(),
});

// GET /api/projects — public
router.get("/", async (_req: Request, res: Response): Promise<void> => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: { milestones: { orderBy: { id: "asc" } }, documents: true },
    });
    res.json({ success: true, data: projects });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch projects" });
  }
});

// GET /api/projects/:id — public
router.get("/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: Number(req.params.id) },
      include: { milestones: { orderBy: { id: "asc" } }, documents: true },
    });
    if (!project) { res.status(404).json({ success: false, message: "Not found" }); return; }
    res.json({ success: true, data: project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch project" });
  }
});

// POST /api/projects — admin
router.post("/", requireAdmin, validate(ProjectSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const { milestones, ...data } = req.body;
    const project = await prisma.project.create({
      data: {
        ...data,
        ...(milestones && { milestones: { create: milestones } }),
      },
      include: { milestones: true },
    });
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create project" });
  }
});

// PUT /api/projects/:id — admin: full update
router.put("/:id", requireAdmin, validate(ProjectSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const { milestones, ...data } = req.body;
    const id = Number(req.params.id);

    // Replace milestones if provided
    if (milestones) {
      await prisma.milestone.deleteMany({ where: { projectId: id } });
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        ...data,
        ...(milestones && { milestones: { create: milestones } }),
      },
      include: { milestones: true, documents: true },
    });
    res.json({ success: true, data: project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update project" });
  }
});

// PATCH /api/projects/:id/progress — admin: update progress only
router.patch("/:id/progress", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const result = ProgressSchema.safeParse(req.body);
  if (!result.success) { res.status(422).json({ success: false, errors: result.error.errors }); return; }
  try {
    const project = await prisma.project.update({
      where: { id: Number(req.params.id) },
      data: result.data,
    });
    res.json({ success: true, data: project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update progress" });
  }
});

// PATCH /api/projects/:id/milestones/:milestoneId — admin: toggle milestone
router.patch("/:id/milestones/:milestoneId", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { completed } = req.body as { completed: boolean };
  try {
    const milestone = await prisma.milestone.update({
      where: { id: Number(req.params.milestoneId) },
      data: { completed },
    });
    res.json({ success: true, data: milestone });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update milestone" });
  }
});

// DELETE /api/projects/:id — admin
router.delete("/:id", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.project.delete({ where: { id: Number(req.params.id) } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete project" });
  }
});

export default router;
