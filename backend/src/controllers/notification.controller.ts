import { Request, Response, NextFunction } from "express";
import { notificationService } from "../services/notification.service";
import { sendSuccess } from "../utils/api-response";

export const notificationController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;
      const result = await notificationService.list(
        req.user!.userId,
        page,
        limit,
      );
      sendSuccess(res, result.data, 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async markRead(req: Request, res: Response, next: NextFunction) {
    try {
      const notification = await notificationService.markRead(
        req.params.id,
        req.user!.userId,
      );
      sendSuccess(res, notification);
    } catch (err) {
      next(err);
    }
  },

  async markAllRead(req: Request, res: Response, next: NextFunction) {
    try {
      await notificationService.markAllRead(req.user!.userId);
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },
};
