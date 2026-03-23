import { Router } from "express";
import { adminBookingController } from "../../controllers/admin/admin-booking.controller";
import { validate } from "../../middleware/validate";
import { updateBookingStatusSchema } from "../../schemas/booking.schema";

const router = Router();

router.get("/", adminBookingController.list);
router.patch(
  "/:id/status",
  validate(updateBookingStatusSchema),
  adminBookingController.updateStatus,
);

export default router;
