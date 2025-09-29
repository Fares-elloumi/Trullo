import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import { connectDB } from "./utils/db.js";
import userRoutes from "./routes/user.routes.js";
import taskRoutes from "./routes/task.routes.js";

dotenv.config();
const app = express();

app.use(express.json());

// routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({ message: "Unique constraint violated", details: err.keyValue });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

// start server
const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error("Failed to start server", err);
  process.exit(1);
});
