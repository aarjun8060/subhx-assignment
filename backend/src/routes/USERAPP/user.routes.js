import { Router } from "express";
import {
  getUser,
  login,
  logout,
  refresh,
  register,
} from "../../controllers/userapp/v1/auth.Controller.js";
import { authenticateToken } from "../../middlewares/auth.middlewares.js";

const router = Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").post(logout);
router.route("/me").get(authenticateToken, getUser);
router.route("/refresh").post(refresh);

export default router;
