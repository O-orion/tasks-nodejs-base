import Task from "../models/Task";
import database from '../database/tarefas.json';
import fs from 'fs/promises';
import path from 'path';
import MessageError from "../errors/MessageError";

export default class TaskService {

    private tasks!: Task[];
    private pathToFile: string = path.join(__dirname, "..", "database", "tarefas.json");

    constructor() {
        this.loadTasks();
    }

    private async loadTasks() {

        try {

            this.tasks = await this.readLivros();

        } catch (error) {
            this.tasks = [];
            console.error('Error loading tasks:', error);
        }

    }

    getAllTasks():  Task[] {
        return this.tasks;
    }

    async getById(id: string): Promise<Task>   {

        if(!id || id.trim() === "") {
            throw new MessageError("ID inválido", 400);
        }

        const task: Task | undefined = this.tasks.find((task) => task.id === id)
        console.log(task)

        if(task === undefined) {
            throw new MessageError("Task não foi encontrada!", 400)
        }

        return task

    }

    async createTask(task: Task):  Promise<Task> {

        try {

            const tasksJson: Task[] = await this.readLivros();

            task.id = (tasksJson.length + 1).toString();
            tasksJson.push(task);

            this.writeLivros(tasksJson);

            return task;

        } catch (error) {
            throw new Error('Error creating task: ' + error);
        }

    }

    async updateTask(id: string, task: Partial<Task>) {

        if(!id || id.trim() == "") {
            throw new MessageError("ID inavalido", 400)
        }

        const tasksFile = await this.readLivros();
        const taskUpdate = tasksFile.findIndex((task) => task.id == id);
        console.log(taskUpdate)

        if(taskUpdate == -1) {
            throw new MessageError("Task não foi encontrada!", 404)
        }

        tasksFile[taskUpdate] = {
            ...tasksFile[taskUpdate],
            ...task
        };

        this.tasks[taskUpdate] = {
            ...this.tasks[taskUpdate],
            ...task
        };

        await this.writeLivros(tasksFile)
        return tasksFile[taskUpdate];

    }

    async deleteTask(id: string): Promise<void> {

        const taskIndex = this.tasks.findIndex((task) => task.id == id);
        console.log(taskIndex)
        if(taskIndex === -1) {
            throw new MessageError("Task não foi encontrada", 404);
        }

        const tasksFile = await this.readLivros();

        tasksFile.splice(taskIndex, 1)
        this.tasks.splice(taskIndex, 1);

        await this.writeLivros(tasksFile)

    }

    private async readLivros(): Promise<Task[]> {
        const data = await fs.readFile(this.pathToFile, 'utf-8');
        return JSON.parse(data) as Task[];
    }

    private async writeLivros(taks: Task[]): Promise<void> {
        await fs.writeFile(this.pathToFile, JSON.stringify(taks, null, 2), 'utf-8');
    }

}
