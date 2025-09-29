import { Request, Response } from "express";
import { TaskModel } from "../models/task.model.js";
import { UserModel } from "../models/user.model.js";
import mongoose from "mongoose";

// skapa task
export async function createTask(req: Request, res: Response) {
  const { title, description, status, assignedTo } = req.body;
  if (!title) return res.status(400).json({ message: "Title required" });

  let assigned = null;
  if (assignedTo) {
    if (!mongoose.Types.ObjectId.isValid(assignedTo)) return res.status(400).json({ message: "Invalid assignedTo id" });
    const user = await UserModel.findById(assignedTo);
    if (!user) return res.status(400).json({ message: "assignedTo user not found" });
    assigned = assignedTo;
  }

  const task = await TaskModel.create({ title, description, status: status || "to-do", assignedTo: assigned });
  res.status(201).json(task);
}

// lista tasks 
export async function listTasks(req: Request, res: Response) {
  const tasks = await TaskModel.find().populate({
    path: "assignedTo",
    select: "name email"
  });
  res.json(tasks);
}

// hämta en task med id
export async function getTask(req: Request, res: Response) {
  const task = await TaskModel.findById(req.params.id).populate({
    path: "assignedTo",
    select: "name email"
  });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

// uppdatera task med id
export async function updateTask(req: Request, res: Response) {
  const { title, description, status, assignedTo } = req.body;
  const task = await TaskModel.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) { 
    const allowed = ["to-do", "in progress", "blocked", "done"];
    if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });
    task.status = status;
    task.finishedAt = (status === "done") ? new Date() : null;
  }
  if (assignedTo !== undefined) {
    if (assignedTo === null) {
      task.assignedTo = null;
    } else {
      if (!mongoose.Types.ObjectId.isValid(assignedTo)) return res.status(400).json({ message: "Invalid assignedTo id" });
      const user = await UserModel.findById(assignedTo);
      if (!user) return res.status(400).json({ message: "assignedTo user not found" });
      task.assignedTo = assignedTo;
    }
  }

  await task.save();
  res.json(task);
}

// ta bort task med id
export async function deleteTask(req: Request, res: Response) {
  const task = await TaskModel.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(204).send();
}
