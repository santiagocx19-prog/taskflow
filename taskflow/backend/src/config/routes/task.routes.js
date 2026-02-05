import { Router } from "express";
import {
  getTasks,
  createTask,
  toggleTask,
  deleteTask
} from "../controllers/task.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

// Todas las rutas de tareas requieren autenticación
router.use(authMiddleware);

// Obtener todas las tareas del usuario
router.get("/", getTasks);

// Crear nueva tarea
router.post("/", createTask);

// Marcar / desmarcar tarea como completada
router.put("/:id", toggleTask);

// Eliminar tarea
router.delete("/:id", deleteTask);

export default router;