import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { env } from "../config/env";
import { NotFoundError } from "../errors/NotFoundError";
import { ConflictError } from "../errors/ConflictError";
import { UnauthorizedError } from "../errors/UnauthorizedError";
import { ValidationError } from "../errors/ValidationError";
import type {
  RegisterInput,
  LoginInput,
  ResetPasswordInput,
} from "../schemas/auth.schema";
import { emailService } from "./email.service";

const REFRESH_PREFIX = "refresh:";
const EMAIL_VERIFY_PREFIX = "emailverify:";
const PASSWORD_RESET_PREFIX = "pwdreset:";

export const authService = {
  async register(data: RegisterInput) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) throw new ConflictError("Email already registered");

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        passwordHash,
      },
    });

    const verifyToken = crypto.randomBytes(32).toString("hex");
    await redis.set(
      `${EMAIL_VERIFY_PREFIX}${verifyToken}`,
      user.id,
      "EX",
      24 * 60 * 60,
    );
    await emailService.sendVerificationEmail(user.email, verifyToken);

    return user;
  },

  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) throw new UnauthorizedError("Invalid credentials");

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) throw new UnauthorizedError("Invalid credentials");

    if (user.status === "SUSPENDED")
      throw new UnauthorizedError("Account suspended");
    if (user.status === "DELETED")
      throw new UnauthorizedError("Account not found");

    return this.generateTokens(user.id, user.role);
  },

  async verifyEmail(token: string) {
    const userId = await redis.get(`${EMAIL_VERIFY_PREFIX}${token}`);
    if (!userId)
      throw new ValidationError("Invalid or expired verification token");

    await prisma.user.update({
      where: { id: userId },
      data: { isEmailVerified: true },
    });

    await redis.del(`${EMAIL_VERIFY_PREFIX}${token}`);
  },

  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    // Always respond success to prevent email enumeration
    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString("hex");
    const hash = crypto.createHash("sha256").update(resetToken).digest("hex");
    await redis.set(`${PASSWORD_RESET_PREFIX}${hash}`, user.id, "EX", 60 * 60);
    await emailService.sendPasswordResetEmail(email, resetToken);
  },

  async resetPassword(data: ResetPasswordInput) {
    const hash = crypto.createHash("sha256").update(data.token).digest("hex");
    const userId = await redis.get(`${PASSWORD_RESET_PREFIX}${hash}`);
    if (!userId) throw new ValidationError("Invalid or expired reset token");

    const passwordHash = await bcrypt.hash(data.password, 12);
    await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
    await redis.del(`${PASSWORD_RESET_PREFIX}${hash}`);
  },

  async refreshTokens(refreshToken: string) {
    let payload: { userId: string; role: string };
    try {
      payload = jwt.verify(
        refreshToken,
        env.JWT_REFRESH_SECRET,
      ) as typeof payload;
    } catch {
      throw new UnauthorizedError("Invalid refresh token");
    }

    const hash = crypto.createHash("sha256").update(refreshToken).digest("hex");
    const stored = await redis.get(`${REFRESH_PREFIX}${payload.userId}`);
    if (!stored || stored !== hash)
      throw new UnauthorizedError("Refresh token revoked");

    return this.generateTokens(payload.userId, payload.role);
  },

  async logout(userId: string) {
    await redis.del(`${REFRESH_PREFIX}${userId}`);
  },

  async generateTokens(userId: string, role: string) {
    const accessToken = jwt.sign({ userId, role }, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRY,
    } as jwt.SignOptions);
    const refreshToken = jwt.sign({ userId, role }, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRY,
    } as jwt.SignOptions);
    const hash = crypto.createHash("sha256").update(refreshToken).digest("hex");
    await redis.set(`${REFRESH_PREFIX}${userId}`, hash, "EX", 7 * 24 * 60 * 60);

    return { accessToken, refreshToken };
  },
};
