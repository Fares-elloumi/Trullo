import { Schema, model, InferSchemaType } from "mongoose";
import { User } from "./user.model.js";
import { Types } from "mongoose";

const taskSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: {
    type: String,
    enum: ["to-do", "in progress", "blocked", "done"],
    default: "to-do",
    required: true
  },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User", default: null },
  finishedAt: { type: Date, default: null, required: false }
}, {
  timestamps: { createdAt: true, updatedAt: true }
});

taskSchema.pre("save", function (next) {
  if (this.isModified("status")) {
    if (this.status === "done") {
      this.finishedAt = this.finishedAt ?? new Date();
    } else {
      this.finishedAt = null;
    }
  }
  next();
});

export type Task = Omit<InferSchemaType<typeof taskSchema>, "finishedAt" | "assignedTo"> & {
  finishedAt: Date | null;
  assignedTo: Types.ObjectId | null;
};

export const TaskModel = model<Task>("Task", taskSchema);
