import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = (result.error as ZodError).errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }));
      res.status(422).json({ success: false, errors });
      return;
    }
    req.body = result.data;
    next();
  };

export const requireAdmin =
  (req: Request, res: Response, next: NextFunction): void => {
    const secret = req.headers["x-admin-secret"];
    if (!secret || secret !== process.env.ADMIN_SECRET) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }
    next();
  };
