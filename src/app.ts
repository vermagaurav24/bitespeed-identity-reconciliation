import express from "express";
import cors from "cors";
import identifyRoutes from "./routes/identifyRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/identify", identifyRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("BiteSpeed Identity Reconciliation API Running");
});

export default app;