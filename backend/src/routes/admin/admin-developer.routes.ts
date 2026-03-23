import { Router } from "express";
import { adminDeveloperController } from "../../controllers/admin/admin-developer.controller";
import { validate } from "../../middleware/validate";
import {
  createDeveloperSchema,
  updateDeveloperSchema,
} from "../../schemas/developer.schema";

const router = Router();

router.get("/", adminDeveloperController.list);
router.post(
  "/",
  validate(createDeveloperSchema),
  adminDeveloperController.create,
);
router.get("/:id", adminDeveloperController.getOne);
router.put(
  "/:id",
  validate(updateDeveloperSchema),
  adminDeveloperController.update,
);
router.delete("/:id", adminDeveloperController.delete);

export default router;
