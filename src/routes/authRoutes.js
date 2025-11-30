import express from "express";
import { AuthController } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register); // <-- Route Register
router.put("/profile/:id", AuthController.updateProfile);

export default router;