import { connectDB } from "../utils/db.js";
import { UserModel } from "../models/user.model.js";
import { TaskModel } from "../models/task.model.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

async function seed() {
  await connectDB();

  await UserModel.deleteMany({});
  await TaskModel.deleteMany({});

  const salt = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

  const Fares = new UserModel({
    name: "Fares",
    email: "Fares@fares.com",
    password: await bcrypt.hash("Password1", salt)
  });
  const Elloumi = new UserModel({
    name: "Elloumi",
    email: "Elloumi@elloumi.com",
    password: await bcrypt.hash("Password2", salt)
  });

  await Fares.save();
  await Elloumi.save();

  await TaskModel.insertMany([
    { title: "Task 1", status: "to-do", assignedTo: Fares._id },
    { title: "Task 2", status: "in progress", assignedTo: Elloumi._id },
    { title: "Task 3", status: "to-do", assignedTo: Elloumi._id},
    { title: "Task 4", status: "done", assignedTo: Fares._id, finishedAt: new Date() }
  ]);

  console.log("Seed complete");
  await mongoose.disconnect();
  //   process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed", err);
  process.exit(1);
});
