import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";

interface AuditLogParams {
  action: string;
  entityType: string;
  entityId: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userId?: string;
}

export const auditLogService = {
  async log({
    action,
    entityType,
    entityId,
    details,
    ipAddress,
    userId,
  }: AuditLogParams) {
    return prisma.auditLog.create({
      data: {
        action,
        entityType,
        entityId,
        details: (details ?? {}) as Prisma.InputJsonValue,
        ipAddress,
        userId,
      },
    });
  },
};
