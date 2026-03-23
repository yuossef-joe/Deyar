import { Request, Response, NextFunction } from "express";
import { BookingStatus, Prisma } from "@prisma/client";
import { bookingService } from "../../services/booking.service";
import { notificationService } from "../../services/notification.service";
import { auditLogService } from "../../services/audit-log.service";
import { prisma } from "../../config/prisma";
import { sendSuccess } from "../../utils/api-response";

const validBookingStatuses = new Set<string>(Object.values(BookingStatus));

export const adminBookingController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;
      const skip = (page - 1) * limit;
      const status =
        typeof req.query.status === "string" &&
        validBookingStatuses.has(req.query.status)
          ? (req.query.status as BookingStatus)
          : undefined;
      const where: Prisma.BookingWhereInput = { ...(status && { status }) };

      const [data, total] = await prisma.$transaction([
        prisma.booking.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
            property: { select: { id: true, title: true, slug: true } },
            unit: {
              select: {
                id: true,
                unitIdentifier: true,
                type: true,
                price: true,
              },
            },
          },
        }),
        prisma.booking.count({ where }),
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

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.updateStatus(
        req.params.id,
        req.body,
      );

      await auditLogService.log({
        action: `BOOKING_${req.body.status}`,
        entityType: "Booking",
        entityId: req.params.id,
        details: {
          adminNotes: req.body.adminNotes,
          cancellationReason: req.body.cancellationReason,
        },
        ipAddress: req.ip,
        userId: req.user!.userId,
      });

      const notifType =
        req.body.status === "CONFIRMED"
          ? "BOOKING_CONFIRMED"
          : req.body.status === "CANCELLED"
            ? "BOOKING_CANCELLED"
            : null;
      if (notifType) {
        await notificationService
          .createBookingNotification(
            booking.userId,
            notifType,
            booking.referenceNumber,
            "",
          )
          .catch(() => {}); // non-fatal
      }

      sendSuccess(res, booking);
    } catch (err) {
      next(err);
    }
  },
};
