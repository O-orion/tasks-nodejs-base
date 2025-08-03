import { Request, Response } from "express";
import TaskService from "../services/TaskService";
import Task from "../models/Task";
import { validateCreateTask, validateUpdateTask } from "../validations/validations";

export default class TaskController {

    private taskService: TaskService;

    constructor() {
        this.taskService = new TaskService();
    }

    async getAllTask(req: Request, res: Response) {
        const tasks = await this.taskService.getAllTasks();
        res.status(200).json(tasks);
    }

    async getTaskById(req: Request, res: Response) {
        const { id } = req.params;

        try {
            const task = await this.taskService.getById(id);
            res.status(200).json({
                status: "success",
                task: task
            })

        } catch (error: any) {

            console.log("Error: " + error.message)
            const errorStatus = error.statusCode || 500

            res.status(errorStatus).json({
                "status": "Error",
                "message": error.message
            })
        }

    }

    async createTask(req: Request, res: Response) {
        const { title, description, priority } = req.body;

        const task: Task = {
            id: '1',
            title,
            description,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null,
            updatedAt: null,
            priority: priority
        }

        try {

            validateCreateTask(task);

            const createdTask =  await this.taskService.createTask(task);
            res.status(201).json({
                message: "Task Created Successfully",
                task: createdTask
            })
        } catch (error: any) {
            res.status(500).json({
                message: "Error creating task",
                error: error.message
            })
        }
    }

    async updateTask(req: Request, res: Response) {
        const id = req.params.id;
        const { title, description, priority, createdAt, completedAt } = req.body;

        const taskk: Task = {
            id: id,
            title,
            description,
            completed: false,
            createdAt: createdAt,
            completedAt:completedAt,
            updatedAt: new Date().toISOString(),
            priority: priority
        }

        try {
            validateUpdateTask(taskk)
            const task = await this.taskService.updateTask(id, taskk)
            res.status(200).json({
                status: "success",
                task: task
            })
        } catch (error:any) {
            res.status(500).json({
                message: "Error updating task",
                error: error.message
            })
        }

    }


    async deleteTask(req: Request, res: Response) {
        const { id } = req.params;

        if (!id || id.trim() == "") {
            res.status(400).json({ status: "error", message: "Informe um ID válido!" })
            return;
        }

        try {
            await this.taskService.deleteTask(id);
            res.status(200).json({
                status: "success",
                message: "Exlcuido com sucesso!"
            })
        } catch (error:any) {
            const statusCode = error.statusCode || 500;
            console.log(error.message)

            res.status(statusCode).json({
                status: "error",
                message: "Erro deleting task"
            })

        }

    }

}
