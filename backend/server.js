import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import authRoutes from "./routes/auth.js";
import candidateRoutes from "./routes/candidates.js";
import jobRoutes from "./routes/jobs.js";
import clientRoutes from "./routes/clients.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/clients", clientRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});