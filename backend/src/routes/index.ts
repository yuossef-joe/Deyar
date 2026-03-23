import { Router, Request, Response, NextFunction } from "express";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { cacheService } from "../services/cache.service";
import { sendSuccess } from "../utils/api-response";
import { NotFoundError } from "../errors/NotFoundError";
import { Prisma } from "@prisma/client";
import crypto from "crypto";

const router = Router();

// ─── Health Check ──────────────────────────────────────────────────────────
router.get(
  "/health",
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      await redis.ping();
      sendSuccess(res, {
        status: "ok",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: "connected",
        redis: "connected",
      });
    } catch (err) {
      next(err);
    }
  },
);

// ─── Locations ─────────────────────────────────────────────────────────────
router.get(
  "/locations",
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await cacheService.wrap("locations:all", 3600, () =>
        prisma.location.findMany({ orderBy: { city: "asc" } }),
      );
      sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  },
);

// ─── Developers ────────────────────────────────────────────────────────────
router.get(
  "/developers",
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await cacheService.wrap("developers:all", 3600, () =>
        prisma.developer.findMany({
          include: { _count: { select: { properties: true } } },
          orderBy: { name: "asc" },
        }),
      );
      sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/developers/:id",
  async (req: Request, res: Response, next: NextFunction) => {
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
);

// ─── Content Pages ─────────────────────────────────────────────────────────
router.get(
  "/pages/:slug",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = await prisma.contentPage.findFirst({
        where: { slug: req.params.slug, isPublished: true },
      });
      if (!page) throw new NotFoundError("Page not found");
      sendSuccess(res, page);
    } catch (err) {
      next(err);
    }
  },
);

// ─── Full-Text Search ───────────────────────────────────────────────────────
router.get(
  "/search",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const q = (req.query.q as string) ?? "";
      const page = Number(req.query.page) || 1;
      const limit = Math.min(Number(req.query.limit) || 12, 50);
      const offset = (page - 1) * limit;

      const cacheKey = `search:${crypto.createHash("md5").update(JSON.stringify(req.query)).digest("hex")}`;
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        sendSuccess(
          res,
          (cached as { data: unknown; meta: unknown }).data,
          200,
          (
            cached as {
              data: unknown;
              meta: {
                page: number;
                limit: number;
                total: number;
                totalPages: number;
              };
            }
          ).meta,
        );
        return;
      }

      let propertyIds: string[] = [];
      let total = 0;

      if (q.trim()) {
        // Get total count of matching results
        const countResult = await prisma.$queryRaw<
          { count: bigint }[]
        >(Prisma.sql`
          SELECT COUNT(*)::bigint AS count
          FROM "Property" p
          LEFT JOIN "Location" l ON l.id = p."locationId"
          WHERE p.status = 'PUBLISHED'
            AND (
              to_tsvector('simple', coalesce(p.title, '') || ' ' || coalesce(p."titleAr", '') || ' ' ||
                coalesce(p.description, '') || ' ' || coalesce(p."descriptionAr", '') || ' ' ||
                coalesce(l.city, '') || ' ' || coalesce(l."cityAr", '') || ' ' ||
                coalesce(l.district, '') || ' ' || coalesce(l."districtAr", ''))
              @@ plainto_tsquery('simple', ${q})
            )
        `);
        total = Number(countResult[0]?.count ?? 0);

        // Get paginated IDs
        const results = await prisma.$queryRaw<{ id: string }[]>(Prisma.sql`
          SELECT p.id
          FROM "Property" p
          LEFT JOIN "Location" l ON l.id = p."locationId"
          WHERE p.status = 'PUBLISHED'
            AND (
              to_tsvector('simple', coalesce(p.title, '') || ' ' || coalesce(p."titleAr", '') || ' ' ||
                coalesce(p.description, '') || ' ' || coalesce(p."descriptionAr", '') || ' ' ||
                coalesce(l.city, '') || ' ' || coalesce(l."cityAr", '') || ' ' ||
                coalesce(l.district, '') || ' ' || coalesce(l."districtAr", ''))
              @@ plainto_tsquery('simple', ${q})
            )
          LIMIT ${limit} OFFSET ${offset}
        `);
        propertyIds = results.map((r) => r.id);
      }

      const where = q.trim()
        ? { id: { in: propertyIds }, status: "PUBLISHED" as const }
        : { status: "PUBLISHED" as const };

      if (!q.trim()) {
        // For non-search listing, get total from Prisma
        const [data, countTotal] = await prisma.$transaction([
          prisma.property.findMany({
            where,
            take: limit,
            skip: offset,
            include: {
              developer: {
                select: { id: true, name: true, nameAr: true, logoUrl: true },
              },
              location: {
                select: {
                  city: true,
                  cityAr: true,
                  district: true,
                  districtAr: true,
                },
              },
              images: { take: 1, orderBy: { order: "asc" } },
            },
          }),
          prisma.property.count({ where }),
        ]);
        total = countTotal;
        const meta = {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        };
        await cacheService.set(cacheKey, { data, meta }, 180);
        sendSuccess(res, data, 200, meta);
        return;
      }

      // Full-text search: IDs already paginated from raw query
      const data = await prisma.property.findMany({
        where,
        include: {
          developer: {
            select: { id: true, name: true, nameAr: true, logoUrl: true },
          },
          location: {
            select: {
              city: true,
              cityAr: true,
              district: true,
              districtAr: true,
            },
          },
          images: { take: 1, orderBy: { order: "asc" } },
        },
      });

      const meta = { page, limit, total, totalPages: Math.ceil(total / limit) };
      await cacheService.set(cacheKey, { data, meta }, 180);
      sendSuccess(res, data, 200, meta);
    } catch (err) {
      next(err);
    }
  },
);

export default router;
