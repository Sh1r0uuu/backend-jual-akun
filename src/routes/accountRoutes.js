import express from "express";
import { AccountController } from "../controllers/accountController.js";

const router = express.Router();

router.get("/", AccountController.getAll);
router.get("/:id", AccountController.getById);

// HAPUS upload.single('image'), kembalikan jadi polos
router.post("/", AccountController.create);
router.put("/:id", AccountController.update);

router.delete("/:id", AccountController.remove);

export default router;