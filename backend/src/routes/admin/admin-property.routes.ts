import { Router } from "express";
import { adminPropertyController } from "../../controllers/admin/admin-property.controller";
import { validate } from "../../middleware/validate";
import {
  createPropertySchema,
  updatePropertySchema,
  createUnitSchema,
  updateUnitSchema,
} from "../../schemas/property.schema";
import multer from "multer";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.get("/", adminPropertyController.list);
router.post(
  "/",
  validate(createPropertySchema),
  adminPropertyController.create,
);
router.get("/:id", adminPropertyController.getOne);
router.put(
  "/:id",
  validate(updatePropertySchema),
  adminPropertyController.update,
);
router.delete("/:id", adminPropertyController.archive);

// Image management
router.post(
  "/:id/images",
  upload.array("images", 20),
  adminPropertyController.uploadImages,
);
router.delete("/:id/images/:imageId", adminPropertyController.deleteImage);
router.put("/:id/images/reorder", adminPropertyController.reorderImages);

// Unit management
router.get("/:id/units", adminPropertyController.listUnits);
router.post(
  "/:id/units",
  validate(createUnitSchema),
  adminPropertyController.createUnit,
);
router.put(
  "/:id/units/:unitId",
  validate(updateUnitSchema),
  adminPropertyController.updateUnit,
);
router.delete("/:id/units/:unitId", adminPropertyController.deleteUnit);

export default router;
