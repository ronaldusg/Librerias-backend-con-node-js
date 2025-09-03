import { Router } from "express";
import {
  getTareas,
  getTareaById,
  createTarea,
  updateTarea,
  deleteTarea,
} from "../controllers/tareasController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateTarea } from "../middlewares/validateMiddleware.js";

const router = Router();

// Rutas CRUD
router.get("/", authMiddleware, getTareas);
router.get("/:id", authMiddleware, getTareaById);
router.post("/", authMiddleware, validateTarea, createTarea);
router.put("/:id", authMiddleware, validateTarea, updateTarea);
router.delete("/:id", authMiddleware, deleteTarea);

export default router;