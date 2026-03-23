import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { env } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { globalRateLimit } from "./middleware/rate-limit";

import indexRouter from "./routes/index";
import authRouter from "./routes/auth.routes";
import propertyRouter from "./routes/property.routes";
import bookingRouter from "./routes/booking.routes";
import favoriteRouter from "./routes/favorite.routes";
import notificationRouter from "./routes/notification.routes";
import userRouter from "./routes/user.routes";

// Admin routes
import adminUserRouter from "./routes/admin/admin-user.routes";
import adminPropertyRouter from "./routes/admin/admin-property.routes";
import adminBookingRouter from "./routes/admin/admin-booking.routes";
import adminDeveloperRouter from "./routes/admin/admin-developer.routes";
import adminPageRouter from "./routes/admin/admin-page.routes";
import adminAnalyticsRouter from "./routes/admin/admin-analytics.routes";

import { authenticate } from "./middleware/authenticate";
import { authorize } from "./middleware/authorize";

const app = express();

// ─── Security & Parsing ────────────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGINS.split(",").map((o) => o.trim()),
    credentials: true,
  }),
);
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(globalRateLimit);

// ─── Public Routes ─────────────────────────────────────────────────────────
app.use("/api/v1", indexRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/properties", propertyRouter);

// ─── Customer Routes (auth required) ───────────────────────────────────────
app.use("/api/v1/me", userRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use("/api/v1/favorites", favoriteRouter);
app.use("/api/v1/notifications", notificationRouter);

// ─── Admin Routes ───────────────────────────────────────────────────────────
app.use(
  "/api/v1/admin/users",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminUserRouter,
);
app.use(
  "/api/v1/admin/properties",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminPropertyRouter,
);
app.use(
  "/api/v1/admin/bookings",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminBookingRouter,
);
app.use(
  "/api/v1/admin/developers",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminDeveloperRouter,
);
app.use(
  "/api/v1/admin/pages",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminPageRouter,
);
app.use(
  "/api/v1/admin/analytics",
  authenticate,
  authorize("ADMIN", "SUPER_ADMIN"),
  adminAnalyticsRouter,
);

// ─── Global Error Handler ──────────────────────────────────────────────────
app.use(errorHandler);

export default app;
