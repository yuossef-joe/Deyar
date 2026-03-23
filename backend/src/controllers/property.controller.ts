import { Request, Response, NextFunction } from "express";
import { propertyService } from "../services/property.service";
import { sendSuccess } from "../utils/api-response";

export const propertyController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await propertyService.listPublic(req.query as never);
      sendSuccess(res, result.data, 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.getBySlug(req.params.slug);
      sendSuccess(res, property);
    } catch (err) {
      next(err);
    }
  },
};
