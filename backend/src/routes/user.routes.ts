import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../middleware/authenticate";
import { validate } from "../middleware/validate";
import { updateProfileSchema } from "../schemas/user.schema";
import { changePasswordSchema } from "../schemas/auth.schema";

const router = Router();

router.use(authenticate);

router.get("/", userController.getProfile);
router.put("/", validate(updateProfileSchema), userController.updateProfile);
router.put(
  "/password",
  validate(changePasswordSchema),
  userController.changePassword,
);
router.delete("/", userController.deleteAccount);

export default router;
