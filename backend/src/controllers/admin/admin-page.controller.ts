import { Request, Response, NextFunction } from "express";
import { prisma } from "../../config/prisma";
import { auditLogService } from "../../services/audit-log.service";
import { sendSuccess } from "../../utils/api-response";
import { NotFoundError } from "../../errors/NotFoundError";

export const adminPageController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const pages = await prisma.contentPage.findMany({
        orderBy: { slug: "asc" },
      });
      sendSuccess(res, pages);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const page = await prisma.contentPage.findUnique({
        where: { slug: req.params.slug },
      });
      if (!page) throw new NotFoundError("Page not found");
      sendSuccess(res, page);
    } catch (err) {
      next(err);
    }
  },

  async upsert(req: Request, res: Response, next: NextFunction) {
    try {
      const page = await prisma.contentPage.upsert({
        where: { slug: req.params.slug },
        update: req.body,
        create: { slug: req.params.slug, ...req.body },
      });
      await auditLogService.log({
        action: "PAGE_UPSERTED",
        entityType: "ContentPage",
        entityId: page.id,
        details: { slug: req.params.slug },
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, page);
    } catch (err) {
      next(err);
    }
  },
};
