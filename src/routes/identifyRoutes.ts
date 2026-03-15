import express from "express";
import identifyController from "../controllers/identifyController.js";

const router = express.Router();

// POST /identify
router.post("/", identifyController);

export default router;
