import { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";
import { sendSuccess } from "../utils/api-response";
import { env } from "../config/env";

const REFRESH_COOKIE = "refreshToken";
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/v1/auth/refresh",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await authService.register(req.body);
      sendSuccess(res, { id: user.id, email: user.email }, 201);
    } catch (err) {
      next(err);
    }
  },

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { accessToken, refreshToken } = await authService.login(req.body);
      res.cookie(REFRESH_COOKIE, refreshToken, COOKIE_OPTIONS);
      sendSuccess(res, { accessToken });
    } catch (err) {
      next(err);
    }
  },

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      if (req.user) await authService.logout(req.user.userId);
      res.clearCookie(REFRESH_COOKIE, { path: "/api/v1/auth/refresh" });
      sendSuccess(res, null);
    } catch (err) {
      next(err);
    }
  },

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.cookies?.[REFRESH_COOKIE];
      if (!token) {
        res
          .status(401)
          .json({
            success: false,
            error: { code: "UNAUTHORIZED", message: "No refresh token" },
          });
        return;
      }
      const { accessToken, refreshToken } =
        await authService.refreshTokens(token);
      res.cookie(REFRESH_COOKIE, refreshToken, COOKIE_OPTIONS);
      sendSuccess(res, { accessToken });
    } catch (err) {
      next(err);
    }
  },

  async verifyEmail(req: Request, res: Response, next: NextFunction) {
    try {
      await authService.verifyEmail(req.body.token);
      sendSuccess(res, { message: "Email verified successfully" });
    } catch (err) {
      next(err);
    }
  },

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      await authService.forgotPassword(req.body.email);
      sendSuccess(res, {
        message: "If the email exists, a reset link has been sent",
      });
    } catch (err) {
      next(err);
    }
  },

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      await authService.resetPassword(req.body);
      sendSuccess(res, { message: "Password reset successfully" });
    } catch (err) {
      next(err);
    }
  },
};
