import { Router } from "express";
import { signupCaptain, signinCaptain, logoutCaptain, getMyProfile, getProfileById } from "../controllers/captain.controllers.js";
import { protectCaptain } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/signup").post(signupCaptain);
router.route("/signin").post(signinCaptain);
router.route("/getMe").get(protectCaptain, getMyProfile);
router.route("/logout").post(protectCaptain, logoutCaptain);

export default router;