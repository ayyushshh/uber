import { Router } from "express";
import { signupUser, signinUser, geMe, logOutValidator } from "../controllers/user.controllers.js";
import { protectUser } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/signup").post(signupUser);
router.route("/signin").post(signinUser);
router.route("/getMe").get(protectUser, geMe);
router.route("/logout").post(protectUser, logOutValidator);

export default router;