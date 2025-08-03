import MessageError from "../errors/MessageError";
import Task, { Priority } from "../models/Task";

function validateTitle(title: string | undefined): asserts title is string {
  if (!title || typeof title !== "string" || title.trim().length < 4) {
    throw new MessageError("O título deve ter no mínimo 4 caracteres", 400);
  }
}

function validatePriority(priority: Priority | undefined): asserts priority is Priority {
  if (!priority || !Object.values(Priority).includes(priority)) {
    throw new MessageError(`Prioridade deve ser um dos valores: ${Object.values(Priority).join(", ")}`, 400);
  }
}

function validateDescription(description: string | undefined): asserts description is string {
  if (!description || typeof description !== "string" || description.trim() === "") {
    throw new MessageError("A descrição é obrigatória e deve ser uma string não vazia", 400);
  }
}

function validateCompleted(completed: boolean | undefined): asserts completed is boolean | undefined {
  if (completed !== undefined && typeof completed !== "boolean") {
    throw new MessageError("Completed deve ser um booleano", 400);
  }
}

export function validateCreateTask(task: Task) {
  validateTitle(task.title);
  validatePriority(task.priority);
  validateDescription(task.description);
  validateCompleted(task.completed);
}

export function validateUpdateTask(taskData: Partial<Task>) {
  if (taskData.title !== undefined) {
    validateTitle(taskData.title);
  }
  if (taskData.priority !== undefined) {
    validatePriority(taskData.priority);
  }
  if (taskData.description !== undefined) {
    validateDescription(taskData.description);
  }
  if (taskData.completed !== undefined) {
    validateCompleted(taskData.completed);
  }
  if (Object.keys(taskData).length === 0) {
    throw new MessageError("Nenhum dado válido fornecido para atualização", 400);
  }
}
