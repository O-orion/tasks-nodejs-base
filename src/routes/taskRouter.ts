import { Router, Response, Request } from "express";
import TaskController from "../controllers/TaskController";

const router=  Router();
const taskController = new TaskController();

router.get("/tasks", (req: Request, res: Response) => taskController.getAllTask(req, res));
router.get("/tasks/:id", (req: Request, res: Response) => taskController.getTaskById(req, res));
router.put("/tasks/:id", (req: Request, res: Response) => taskController.updateTask(req, res));
router.post("/tasks", (req: Request, res: Response) => taskController.createTask(req, res));
router.delete("/tasks/:id", (req: Request, res: Response) => taskController.deleteTask(req, res));

export default router;
