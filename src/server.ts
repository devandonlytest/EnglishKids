import "dotenv/config";
import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use("/api/health", healthRouter);

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`EduForKids English API listening on port ${port}`);
});
