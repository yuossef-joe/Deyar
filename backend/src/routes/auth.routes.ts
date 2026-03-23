import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middleware/validate";
import { authenticate } from "../middleware/authenticate";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  changePasswordSchema,
} from "../schemas/auth.schema";
import {
  loginRateLimit,
  registerRateLimit,
  forgotPasswordRateLimit,
} from "../middleware/rate-limit";

const router = Router();

router.post(
  "/register",
  registerRateLimit,
  validate(registerSchema),
  authController.register,
);
router.post(
  "/login",
  loginRateLimit,
  validate(loginSchema),
  authController.login,
);
router.post("/logout", authenticate, authController.logout);
router.post("/refresh", authController.refresh);
router.post(
  "/verify-email",
  validate(verifyEmailSchema),
  authController.verifyEmail,
);
router.post(
  "/forgot-password",
  forgotPasswordRateLimit,
  validate(forgotPasswordSchema),
  authController.forgotPassword,
);
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword,
);

export default router;
