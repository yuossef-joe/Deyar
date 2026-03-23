import { prisma } from "../config/prisma";
import { NotFoundError } from "../errors/NotFoundError";
import { emailService } from "./email.service";

export const notificationService = {
  async createBookingNotification(
    userId: string,
    type: "BOOKING_CREATED" | "BOOKING_CONFIRMED" | "BOOKING_CANCELLED",
    bookingRef: string,
    propertyTitle: string,
  ) {
    const messages: Record<
      string,
      { title: string; titleAr: string; message: string; messageAr: string }
    > = {
      BOOKING_CREATED: {
        title: "Booking Submitted",
        titleAr: "تم تقديم الحجز",
        message: `Your booking ${bookingRef} for ${propertyTitle} has been submitted.`,
        messageAr: `تم تقديم حجزك ${bookingRef} لـ ${propertyTitle}.`,
      },
      BOOKING_CONFIRMED: {
        title: "Booking Confirmed",
        titleAr: "تم تأكيد الحجز",
        message: `Your booking ${bookingRef} has been confirmed.`,
        messageAr: `تم تأكيد حجزك ${bookingRef}.`,
      },
      BOOKING_CANCELLED: {
        title: "Booking Cancelled",
        titleAr: "تم إلغاء الحجز",
        message: `Your booking ${bookingRef} has been cancelled.`,
        messageAr: `تم إلغاء حجزك ${bookingRef}.`,
      },
    };

    const msg = messages[type];
    return prisma.notification.create({
      data: { userId, type, ...msg },
    });
  },

  async list(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await prisma.$transaction([
      prisma.notification.findMany({
        where: { userId },
        skip,
        take: limit,
        orderBy: [{ isRead: "asc" }, { createdAt: "desc" }],
      }),
      prisma.notification.count({ where: { userId } }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },

  async markRead(id: string, userId: string) {
    const notification = await prisma.notification.findFirst({
      where: { id, userId },
    });
    if (!notification) throw new NotFoundError("Notification not found");
    return prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  },

  async markAllRead(userId: string) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  },
};
