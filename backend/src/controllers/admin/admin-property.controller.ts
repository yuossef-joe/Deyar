import { Request, Response, NextFunction } from "express";
import { PropertyStatus, PropertyType, Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma";
import { propertyService } from "../../services/property.service";
import { auditLogService } from "../../services/audit-log.service";
import { cacheService } from "../../services/cache.service";
import { sendSuccess } from "../../utils/api-response";
import { NotFoundError } from "../../errors/NotFoundError";

const validPropertyStatuses = new Set<string>(Object.values(PropertyStatus));
const validPropertyTypes = new Set<string>(Object.values(PropertyType));

export const adminPropertyController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;
      const skip = (page - 1) * limit;
      const status =
        typeof req.query.status === "string" &&
        validPropertyStatuses.has(req.query.status)
          ? (req.query.status as PropertyStatus)
          : undefined;
      const type =
        typeof req.query.type === "string" &&
        validPropertyTypes.has(req.query.type)
          ? (req.query.type as PropertyType)
          : undefined;
      const developerId =
        typeof req.query.developerId === "string"
          ? req.query.developerId
          : undefined;
      const where: Prisma.PropertyWhereInput = {
        ...(status && { status }),
        ...(type && { type }),
        ...(developerId && { developerId }),
      };

      const [data, total] = await prisma.$transaction([
        prisma.property.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: "desc" },
          include: {
            developer: { select: { id: true, name: true } },
            location: { select: { city: true, district: true } },
            _count: { select: { units: true } },
          },
        }),
        prisma.property.count({ where }),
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
      const property = await prisma.property.findUnique({
        where: { id: req.params.id },
        include: {
          developer: true,
          location: true,
          images: { orderBy: { order: "asc" } },
          units: true,
        },
      });
      if (!property) throw new NotFoundError("Property not found");
      sendSuccess(res, property);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.create(req.body);
      await auditLogService.log({
        action: "PROPERTY_CREATED",
        entityType: "Property",
        entityId: property.id,
        details: { title: property.title },
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, property, 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.update(req.params.id, req.body);
      await auditLogService.log({
        action: "PROPERTY_UPDATED",
        entityType: "Property",
        entityId: req.params.id,
        details: req.body,
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, property);
    } catch (err) {
      next(err);
    }
  },

  async archive(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.archive(req.params.id);
      await cacheService.delPattern("search:*");
      await auditLogService.log({
        action: "PROPERTY_ARCHIVED",
        entityType: "Property",
        entityId: req.params.id,
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, property);
    } catch (err) {
      next(err);
    }
  },

  // Unit management
  async listUnits(req: Request, res: Response, next: NextFunction) {
    try {
      const units = await prisma.unit.findMany({
        where: { propertyId: req.params.id },
        orderBy: { price: "asc" },
      });
      sendSuccess(res, units);
    } catch (err) {
      next(err);
    }
  },

  async createUnit(req: Request, res: Response, next: NextFunction) {
    try {
      const unit = await prisma.unit.create({
        data: { ...req.body, propertyId: req.params.id },
      });
      await auditLogService.log({
        action: "UNIT_CREATED",
        entityType: "Unit",
        entityId: unit.id,
        details: { propertyId: req.params.id },
        ipAddress: req.ip,
        userId: req.user!.userId,
      });
      sendSuccess(res, unit, 201);
    } catch (err) {
      next(err);
    }
  },

  async updateUnit(req: Request, res: Response, next: NextFunction) {
    try {
      const unit = await prisma.unit.update({
        where: { id: req.params.unitId },
        data: req.body,
      });
      sendSuccess(res, unit);
    } catch (err) {
      next(err);
    }
  },

  async deleteUnit(req: Request, res: Response, next: NextFunction) {
    try {
      await prisma.unit.delete({ where: { id: req.params.unitId } });
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },

  // Image management (Phase 5: replace with S3 upload)
  async uploadImages(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO (Phase 5): pipe through imageService.processAndUpload()
      sendSuccess(res, { message: "Image upload — Phase 5 pending" });
    } catch (err) {
      next(err);
    }
  },

  async deleteImage(req: Request, res: Response, next: NextFunction) {
    try {
      await prisma.propertyImage.delete({ where: { id: req.params.imageId } });
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },

  async reorderImages(req: Request, res: Response, next: NextFunction) {
    try {
      const { imageIds } = req.body as { imageIds: string[] };
      await prisma.$transaction(
        imageIds.map((id, order) =>
          prisma.propertyImage.update({ where: { id }, data: { order } }),
        ),
      );
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },
};
