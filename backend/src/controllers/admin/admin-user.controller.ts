import { Request, Response, NextFunction } from "express";
import { UserRole, UserStatus, Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma";
import { auditLogService } from "../../services/audit-log.service";
import { sendSuccess } from "../../utils/api-response";
import { NotFoundError } from "../../errors/NotFoundError";
import { ValidationError } from "../../errors/ValidationError";

const validUserRoles = new Set<string>(Object.values(UserRole));
const validUserStatuses = new Set<string>(Object.values(UserStatus));

export const adminUserController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;
      const search = req.query.search as string | undefined;
      const statusRaw = req.query.status as string | undefined;
      const roleRaw = req.query.role as string | undefined;
      const status =
        statusRaw && validUserStatuses.has(statusRaw)
          ? (statusRaw as UserStatus)
          : undefined;
      const role =
        roleRaw && validUserRoles.has(roleRaw)
          ? (roleRaw as UserRole)
          : undefined;

      const skip = (page - 1) * limit;
      const where: Prisma.UserWhereInput = {
        ...(status && { status }),
        ...(role && { role }),
        ...(search && {
          OR: [
            { firstName: { contains: search, mode: "insensitive" as const } },
            { lastName: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
          ],
        }),
      };

      const [data, total] = await prisma.$transaction([
        prisma.user.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            role: true,
            status: true,
            isEmailVerified: true,
            createdAt: true,
          },
        }),
        prisma.user.count({ where }),
      ]);

      sendSuccess(res, data, 200, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.params.id },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          role: true,
          status: true,
          isEmailVerified: true,
          createdAt: true,
          updatedAt: true,
          _count: { select: { bookings: true, favorites: true } },
        },
      });
      if (!user) throw new NotFoundError("User not found");
      sendSuccess(res, user);
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { status } = req.body;
      const ALLOWED_STATUSES = ["ACTIVE", "SUSPENDED", "DELETED"];
      if (!ALLOWED_STATUSES.includes(status))
        throw new ValidationError("Invalid status");

      const user = await prisma.user.findUnique({
        where: { id: req.params.id },
      });
      if (!user) throw new NotFoundError("User not found");

      const updated = await prisma.user.update({
        where: { id: req.params.id },
        data: { status },
      });

      await auditLogService.log({
        action: `USER_STATUS_${status}`,
        entityType: "User",
        entityId: req.params.id,
        details: { previousStatus: user.status, newStatus: status },
        ipAddress: req.ip,
        userId: req.user!.userId,
      });

      sendSuccess(res, updated);
    } catch (err) {
      next(err);
    }
  },
};
