import { Router } from "express";
import { adminUserController } from "../../controllers/admin/admin-user.controller";

const router = Router();

router.get("/", adminUserController.list);
router.get("/:id", adminUserController.getOne);
router.patch("/:id/status", adminUserController.updateStatus);

export default router;
