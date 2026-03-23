import { Router } from "express";
import { adminPageController } from "../../controllers/admin/admin-page.controller";
import { validate } from "../../middleware/validate";
import { updatePageSchema } from "../../schemas/page.schema";

const router = Router();

router.get("/", adminPageController.list);
router.get("/:slug", adminPageController.getOne);
router.put("/:slug", validate(updatePageSchema), adminPageController.upsert);

export default router;
