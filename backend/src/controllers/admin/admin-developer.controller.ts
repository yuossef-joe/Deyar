import { Request, Response, NextFunction } from "express";
import { prisma } from "../../config/prisma";
import { cacheService } from "../../services/cache.service";
import { auditLogService } from "../../services/audit-log.service";
import { sendSuccess } from "../../utils/api-response";
import { NotFoundError } from "../../errors/NotFoundError";

export const adminDeveloperController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const developers = await prisma.developer.findMany({
        include: { _count: { select: { properties: true } } },
        orderBy: { name: "asc" },
      });
      sendSuccess(res, developers);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const developer = await prisma.developer.findUnique({
        where: { id: req.params.id },
        include: {
          properties: {
            where: { status: "PUBLISHED" },
            include: { images: { take: 1, orderBy: { order: "asc" } } },
          },
        },
      });
      if (!developer) throw new NotFoundError("Developer not found");
      sendSuccess(res, developer);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const developer = await prisma.developer.create({ data: req.body });
      await cacheService.del("developers:all");
      await auditLogService.log({
        action: "DEVELOPER_CREATED",
        entityType: "Developer",
        entityId: developer.id,
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, developer, 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const developer = await prisma.developer.update({
        where: { id: req.params.id },
        data: req.body,
      });
      await cacheService.del("developers:all");
      await auditLogService.log({
        action: "DEVELOPER_UPDATED",
        entityType: "Developer",
        entityId: req.params.id,
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, developer);
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await prisma.developer.delete({ where: { id: req.params.id } });
      await cacheService.del("developers:all");
      await auditLogService.log({
        action: "DEVELOPER_DELETED",
        entityType: "Developer",
        entityId: req.params.id,
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },
};
