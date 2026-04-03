import { Router, Request, Response } from "express";
import path from "path";
import fs from "fs";
import prisma from "../lib/prisma";
import { requireAdmin } from "../middleware/validate";

const router = Router();

// Ensure uploads directory exists
const UPLOADS_DIR = path.join(__dirname, "../../uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

/**
 * POST /api/documents/upload
 * Accepts multipart/form-data with fields: projectId, file
 * Uses raw body parsing — integrate multer in index.ts for this route.
 *
 * For now this route stores the file metadata after the frontend
 * uploads to a static path. A full multer integration is wired in index.ts.
 */
router.post("/", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { projectId, name, fileUrl, fileType } = req.body as {
    projectId: string; name: string; fileUrl: string; fileType?: string;
  };

  if (!projectId || !name || !fileUrl) {
    res.status(422).json({ success: false, message: "projectId, name and fileUrl are required" });
    return;
  }

  try {
    const doc = await prisma.document.create({
      data: {
        projectId: Number(projectId),
        name,
        fileUrl,
        fileType: fileType ?? "pdf",
      },
    });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to save document" });
  }
});

// GET /api/documents?projectId=1
router.get("/", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const projectId = req.query.projectId ? Number(req.query.projectId) : undefined;
  try {
    const docs = await prisma.document.findMany({
      where: projectId ? { projectId } : undefined,
      orderBy: { uploadedAt: "desc" },
      include: { project: { select: { title: true } } },
    });
    res.json({ success: true, data: docs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch documents" });
  }
});

// DELETE /api/documents/:id
router.delete("/:id", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.document.delete({ where: { id: Number(req.params.id) } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete document" });
  }
});

export default router;
