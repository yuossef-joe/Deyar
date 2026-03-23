import { Router } from "express";
import { adminAnalyticsController } from "../../controllers/admin/admin-analytics.controller";

const router = Router();

router.get("/summary", adminAnalyticsController.summary);
router.get("/booking-trends", adminAnalyticsController.bookingTrends);
router.get("/popular-properties", adminAnalyticsController.popularProperties);
router.get("/user-growth", adminAnalyticsController.userGrowth);

export default router;
