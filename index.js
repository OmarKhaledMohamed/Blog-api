import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message:
      err.type === "entity.parse.failed"
        ? "Invalid JSON format"
        : err.message || "Internal Server Error",
  });
});
export default app;
