import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { dbConnection } from "./database/dbConnection.js";
import { errorMiddleware } from "./error/error.js";
import reservationRouter from "./routes/reservationRoute.js";

dotenv.config({ path: "./config/config.env" });

const app = express();

// 🔹 DB connection
dbConnection();

// 🔹 CORS CONFIG (FIXED)
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 🔹 BODY PARSERS (REQUIRED)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔹 ROUTES
app.use("/reservation", reservationRouter);

// 🔹 ERROR HANDLER (LAST)
app.use(errorMiddleware);

export default app;
