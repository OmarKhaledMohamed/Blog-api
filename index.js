import dotenv from "dotenv";
import postRoutes from "./routes/post.routes.js";
dotenv.config();
import express from "express";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js";

const app = express();
connectDB();
app.use(express.json());
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

export default app;
