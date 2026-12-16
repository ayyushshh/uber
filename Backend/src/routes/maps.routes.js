import { Router } from "express";
import { protectUser } from "../middlewares/auth.middleware.js";
import { getCoordinates } from "../controllers/maps.controllers.js";

const router = Router();

router.route("/get-coordinates").get(protectUser, getCoordinates);

export default router;