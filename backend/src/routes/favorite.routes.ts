import { Router } from "express";
import { favoriteController } from "../controllers/favorite.controller";
import { authenticate } from "../middleware/authenticate";

const router = Router();

router.use(authenticate);

router.get("/", favoriteController.list);
router.post("/", favoriteController.add);
router.delete("/:propertyId", favoriteController.remove);

export default router;
