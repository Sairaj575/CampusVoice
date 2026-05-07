import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectDb } from "./config/db.mjs";
import { authRouter } from "./routes/authRoutes.mjs";
import { complaintRouter } from "./routes/complaintRoutes.mjs";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://127.0.0.1:5173"
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRouter);
app.use("/api/complaints", complaintRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Server error." });
});

await connectDb();

app.listen(port, () => {
  console.log(`Backend running on http://127.0.0.1:${port}`);
});
