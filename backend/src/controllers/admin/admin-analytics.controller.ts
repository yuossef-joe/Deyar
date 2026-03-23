import { Request, Response, NextFunction } from "express";
import { prisma } from "../../config/prisma";
import { sendSuccess } from "../../utils/api-response";

export const adminAnalyticsController = {
  async summary(_req: Request, res: Response, next: NextFunction) {
    try {
      const [totalUsers, totalProperties, totalBookings, activeBookings] =
        await prisma.$transaction([
          prisma.user.count({ where: { status: { not: "DELETED" } } }),
          prisma.property.count({ where: { status: "PUBLISHED" } }),
          prisma.booking.count(),
          prisma.booking.count({
            where: { status: { in: ["PENDING", "CONFIRMED"] } },
          }),
        ]);

      sendSuccess(res, {
        totalUsers,
        totalProperties,
        totalBookings,
        activeBookings,
      });
    } catch (err) {
      next(err);
    }
  },

  async bookingTrends(req: Request, res: Response, next: NextFunction) {
    try {
      const days = Number(req.query.days) || 30;
      const since = new Date();
      since.setDate(since.getDate() - days);

      const bookings = await prisma.booking.groupBy({
        by: ["createdAt"],
        where: { createdAt: { gte: since } },
        _count: { id: true },
        orderBy: { createdAt: "asc" },
      });

      sendSuccess(res, bookings);
    } catch (err) {
      next(err);
    }
  },

  async popularProperties(_req: Request, res: Response, next: NextFunction) {
    try {
      const popular = await prisma.property.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { bookings: { _count: "desc" } },
        take: 10,
        select: {
          id: true,
          title: true,
          titleAr: true,
          slug: true,
          _count: { select: { bookings: true } },
        },
      });
      sendSuccess(res, popular);
    } catch (err) {
      next(err);
    }
  },

  async userGrowth(req: Request, res: Response, next: NextFunction) {
    try {
      const days = Number(req.query.days) || 30;
      const since = new Date();
      since.setDate(since.getDate() - days);

      const users = await prisma.user.groupBy({
        by: ["createdAt"],
        where: { createdAt: { gte: since }, role: "CUSTOMER" },
        _count: { id: true },
        orderBy: { createdAt: "asc" },
      });

      sendSuccess(res, users);
    } catch (err) {
      next(err);
    }
  },
};
