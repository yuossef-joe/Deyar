import { Request, Response, NextFunction } from "express";
import { bookingService } from "../services/booking.service";
import { notificationService } from "../services/notification.service";
import { sendSuccess } from "../utils/api-response";

export const bookingController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.create(req.user!.userId, req.body);
      await notificationService
        .createBookingNotification(
          req.user!.userId,
          "BOOKING_CREATED",
          booking.referenceNumber,
          (booking.property as { title: string }).title,
        )
        .catch(() => {}); // non-fatal
      sendSuccess(res, booking, 201);
    } catch (err) {
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await bookingService.listByUser(
        req.user!.userId,
        req.query as never,
      );
      sendSuccess(res, result.data, 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.getOne(
        req.params.id,
        req.user!.userId,
      );
      sendSuccess(res, booking);
    } catch (err) {
      next(err);
    }
  },

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.cancel(
        req.params.id,
        req.user!.userId,
      );
      sendSuccess(res, booking);
    } catch (err) {
      next(err);
    }
  },
};
