import { Router } from "express";
import { propertyController } from "../controllers/property.controller";
import { validate } from "../middleware/validate";
import { propertyQuerySchema } from "../schemas/property.schema";

const router = Router();

router.get(
  "/",
  validate(propertyQuerySchema, "query"),
  propertyController.list,
);
router.get("/:slug", propertyController.getBySlug);

export default router;
