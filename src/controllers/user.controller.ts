import { Request, Response } from "express";
import { UserModel } from "../models/user.model.js";
import { TaskModel } from "../models/task.model.js";
import bcrypt from "bcrypt";

// skapa user
export async function createUser(req: Request, res: Response) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" });
  if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 chars" });

  const hashed = await bcrypt.hash(password, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
  const user = await UserModel.create({ name, email, password: hashed });

  const { password: _, ...userWithoutPass } = user.toObject();
  res.status(201).json(userWithoutPass);
}

// lista users (utan lösenord)
export async function listUsers(req: Request, res: Response) {
  const users = await UserModel.find().select("-password");
  res.json(users);
}

// hämta en user + tasks med id
export async function getUser(req: Request, res: Response) {
  const user = await UserModel.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });

  const tasks = await TaskModel.find({ assignedTo: user._id })
    .populate({ path: "assignedTo", select: "name email" })
    .select("title status");

  res.json({ ...user.toObject(), tasks });
}

// uppdatera user med id
export async function updateUser(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const user = await UserModel.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (name) user.name = name;
  if (email) user.email = email;
  if (password) {
    if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 chars" });
    user.password = await bcrypt.hash(password, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
  }

  await user.save();
  const { password: _, ...userWithoutPass } = user.toObject();
  res.json(userWithoutPass);
}

// ta bort user med id
export async function deleteUser(req: Request, res: Response) {
  const user = await UserModel.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(204).send();
}
