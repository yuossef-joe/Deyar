import { Router } from "express";
import { bookingController } from "../controllers/booking.controller";
import { authenticate } from "../middleware/authenticate";
import { validate } from "../middleware/validate";
import {
  createBookingSchema,
  bookingQuerySchema,
} from "../schemas/booking.schema";

const router = Router();

router.use(authenticate);

router.get("/", validate(bookingQuerySchema, "query"), bookingController.list);
router.post("/", validate(createBookingSchema), bookingController.create);
router.get("/:id", bookingController.getOne);
router.delete("/:id", bookingController.cancel);

export default router;
