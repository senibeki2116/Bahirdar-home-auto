import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import listingRoutes from "./routes/listingRoutes";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use("/api/listings", listingRoutes);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to TANA API!",
  });
});

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`TANA server running on port ${PORT}`);
  });
};

startServer();
