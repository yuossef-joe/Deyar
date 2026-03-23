import { Request, Response, NextFunction } from "express";
import { favoriteService } from "../services/favorite.service";
import { sendSuccess } from "../utils/api-response";

export const favoriteController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const favorites = await favoriteService.list(req.user!.userId);
      sendSuccess(res, favorites);
    } catch (err) {
      next(err);
    }
  },

  async add(req: Request, res: Response, next: NextFunction) {
    try {
      const favorite = await favoriteService.add(
        req.user!.userId,
        req.body.propertyId,
      );
      sendSuccess(res, favorite, 201);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await favoriteService.remove(req.user!.userId, req.params.propertyId);
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },
};
